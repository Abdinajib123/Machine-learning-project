import sys
import types

import joblib
import pandas as pd
import numpy as np
import sklearn._loss as sklearn_loss

from pathlib import Path
from typing import Any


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


def predict_credit_risk(applicant_data: dict) -> dict:
    package = _load_model_package()
    model = package["model"]
    processed_data = preprocess_applicant(applicant_data)

    prediction = int(model.predict(processed_data)[0])
    probabilities = model.predict_proba(processed_data)[0]

    default_probability = float(probabilities[_default_class_index])
    non_default_probability = float(probabilities[_non_default_class_index])

    prediction_label = "Default" if prediction == 1 else "Non-Default"

    # Demo risk thresholds — not calibrated production cutoffs
    if default_probability < 0.20:
        risk_category = "Low Risk"
    elif default_probability < 0.50:
        risk_category = "Medium Risk"
    else:
        risk_category = "High Risk"

    return {
        "prediction": prediction,
        "prediction_label": prediction_label,
        "default_probability": round(default_probability * 100, 2),
        "non_default_probability": round(non_default_probability * 100, 2),
        "risk_category": risk_category,
    }