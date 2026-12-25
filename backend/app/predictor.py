import sys
import types

import joblib
import pandas as pd
import numpy as np
import sklearn._loss as sklearn_loss

from pathlib import Path
from typing import Any

from app.dataset_analysis import clean_training_frame, dataset_csv_path


def _apply_sklearn_unpickle_compat() -> None:
    """Allow joblib models trained on scikit-learn 1.6.x to load on newer builds."""
    if "_loss" in sys.modules:
        return
    legacy_loss = types.ModuleType("_loss")
    for name in dir(sklearn_loss):
        if name.endswith("Loss") and not name.startswith("_"):
            loss_cls = getattr(sklearn_loss, name)
            setattr(legacy_loss, name, loss_cls)
            setattr(legacy_loss, f"Cy{name}", loss_cls)
    sys.modules["_loss"] = legacy_loss


_apply_sklearn_unpickle_compat()

BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "models" / "credit_risk_model.joblib"

_model_package: dict[str, Any] | None = None
_default_class_index: int | None = None
_non_default_class_index: int | None = None
_grade_by_rate: dict[float, str] | None = None


class ModelNotReadyError(RuntimeError):
    """Raised when the model artifact is missing or cannot be loaded."""


def model_artifact_path() -> Path:
    return MODEL_PATH


def is_model_available() -> bool:
    return MODEL_PATH.is_file()


def _load_model_package() -> dict[str, Any]:
    global _model_package, _default_class_index, _non_default_class_index

    if _model_package is not None:
        return _model_package

    if not MODEL_PATH.is_file():
        raise ModelNotReadyError(
            f"Model artifact not found at {MODEL_PATH}. "
            "Place credit_risk_model.joblib in backend/models/."
        )

    package = joblib.load(MODEL_PATH)
    required_keys = {"model", "feature_columns", "imputation_values"}
    missing = required_keys - set(package.keys())
    if missing:
        raise ModelNotReadyError(
            f"Model artifact is missing keys: {sorted(missing)}"
        )

    _model_package = package
    classes = list(package["model"].classes_)
    if 0 not in classes or 1 not in classes:
        raise ModelNotReadyError(
            f"Expected binary classes [0, 1] in model.classes_, got {classes}"
        )
    _default_class_index = classes.index(1)
    _non_default_class_index = classes.index(0)

    return _model_package


def get_feature_columns() -> list[str] | None:
    if not is_model_available():
        return None
    try:
        return list(_load_model_package()["feature_columns"])
    except ModelNotReadyError:
        return None


def _load_grade_by_rate() -> dict[float, str]:
    """Most common cleaned-training grade for each interest rate."""
    global _grade_by_rate
    if _grade_by_rate is not None:
        return _grade_by_rate

    path = dataset_csv_path()
    if not path.is_file():
        raise ModelNotReadyError(
            f"Training data not found at {path}. "
            "Place credit_risk_dataset.csv in backend/data/."
        )

    cleaned = clean_training_frame(pd.read_csv(path))
    frame = cleaned.dropna(subset=["loan_grade", "loan_int_rate"]).copy()
    frame["loan_int_rate"] = frame["loan_int_rate"].round(2)

    chosen: dict[float, str] = {}
    for rate, group in frame.groupby("loan_int_rate"):
        counts = group["loan_grade"].value_counts()
        top = int(counts.iloc[0])
        tied = sorted(str(grade) for grade, count in counts.items() if int(count) == top)
        chosen[float(rate)] = tied[0]

    if not chosen:
        raise ModelNotReadyError(
            "Training data has no interest rates to assign a loan grade."
        )

    _grade_by_rate = chosen
    return _grade_by_rate


def assign_loan_grade(interest_rate: float) -> str:
    lookup = _load_grade_by_rate()
    rate = round(float(interest_rate), 2)
    if rate in lookup:
        return lookup[rate]
    nearest = min(lookup, key=lambda known: (abs(known - rate), known))
    return lookup[nearest]


def preprocess_applicant(applicant_data: dict) -> pd.DataFrame:
    package = _load_model_package()
    feature_columns = package["feature_columns"]
    imputation_values = package["imputation_values"]

    df = pd.DataFrame([applicant_data])

    df["person_emp_length"] = df["person_emp_length"].fillna(
        imputation_values["person_emp_length"]
    )

    df["loan_int_rate"] = df["loan_int_rate"].fillna(
        imputation_values["loan_int_rate"]
    )

    df["cb_person_default_on_file"] = df["cb_person_default_on_file"].map(
        {"N": 0, "Y": 1}
    )

    grade_mapping = {
        "A": 1,
        "B": 2,
        "C": 3,
        "D": 4,
        "E": 5,
        "F": 6,
        "G": 7,
    }
    df["loan_grade"] = df["loan_grade"].map(grade_mapping)

    df["person_income_log"] = np.log1p(df["person_income"])
    df["risk_interaction_index"] = (
        df["loan_percent_income"] * df["loan_int_rate"]
    )

    df = pd.get_dummies(
        df,
        columns=["person_home_ownership", "loan_intent"],
        dtype=int,
    )

    df = df.reindex(columns=feature_columns, fill_value=0)

    return df


# Presentation thresholds only. The model prediction itself is unchanged.
LOW_RISK_BELOW = 0.10
HIGH_RISK_FROM = 0.30


def risk_category_for(default_probability: float) -> str:
    if default_probability < LOW_RISK_BELOW:
        return "Low Risk"
    if default_probability < HIGH_RISK_FROM:
        return "Moderate Risk"
    return "High Risk"


def predict_credit_risk(applicant_data: dict) -> dict:
    package = _load_model_package()
    model = package["model"]

    income = float(applicant_data["person_income"])
    amount = float(applicant_data["loan_amnt"])
    if income <= 0 or amount <= 0:
        raise ValueError("Annual income and loan amount must be greater than zero.")

    rate = applicant_data.get("loan_int_rate")
    if rate is None:
        rate = package["imputation_values"]["loan_int_rate"]
    grade = assign_loan_grade(float(rate))

    # Training feature is the ratio, not a percentage.
    # Grade is assigned from the cleaned training rates.
    scored = {
        **applicant_data,
        "loan_percent_income": amount / income,
        "loan_grade": grade,
    }
    processed_data = preprocess_applicant(scored)

    prediction = int(model.predict(processed_data)[0])
    probabilities = model.predict_proba(processed_data)[0]

    default_probability = float(probabilities[_default_class_index])
    non_default_probability = float(probabilities[_non_default_class_index])

    prediction_label = "Default" if prediction == 1 else "Non-Default"

    default_percent = round(default_probability * 100, 2)
    non_default_percent = round(100 - default_percent, 2)

    return {
        "prediction": prediction,
        "prediction_label": prediction_label,
        "default_probability": default_percent,
        "non_default_probability": non_default_percent,
        "risk_category": risk_category_for(default_probability),
        "loan_grade": grade,
    }