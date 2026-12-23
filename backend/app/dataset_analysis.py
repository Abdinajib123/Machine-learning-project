from __future__ import annotations

import json
from pathlib import Path
from typing import Any

import pandas as pd

BASE_DIR = Path(__file__).resolve().parent.parent
DEFAULT_CSV = BASE_DIR / "data" / "credit_risk_dataset.csv"

LOAN_INTENT_LABELS = {
    "EDUCATION": "Education",
    "MEDICAL": "Medical",
    "VENTURE": "Venture",
    "PERSONAL": "Personal",
    "DEBTCONSOLIDATION": "Debt consolidation",
    "HOMEIMPROVEMENT": "Home improvement",
}

HOME_LABELS = {
    "RENT": "Rent",
    "MORTGAGE": "Mortgage",
    "OWN": "Own",
    "OTHER": "Other",
}


def dataset_csv_path() -> Path:
    return DEFAULT_CSV


def outlier_removal_counts(deduped: pd.DataFrame) -> dict[str, int]:
    """Counts per Colab EDA rule (rows may overlap; union is total removed)."""
    age = int((deduped["person_age"] > 100).sum())
    emp = int((deduped["person_emp_length"] > 60).sum())
    inconsistent = int((deduped["person_emp_length"] >= deduped["person_age"]).sum())
    union = (
        (deduped["person_age"] > 100)
        | (deduped["person_emp_length"] > 60)
        | (deduped["person_emp_length"] >= deduped["person_age"])
    )
    return {
        "ageOver100": age,
        "employmentOver60": emp,
        "employmentGteAge": inconsistent,
        "totalRemoved": int(union.sum()),
    }


def clean_training_frame(df: pd.DataFrame) -> pd.DataFrame:
    """Match notebook EDA: drop duplicates, then domain outlier rules (7 rows)."""
    out = df.drop_duplicates().copy()
    invalid = (
        (out["person_age"] > 100)
        | (out["person_emp_length"] > 60)
        | (out["person_emp_length"] >= out["person_age"])
    )
    return out.loc[~invalid].copy()


def _share_rows(counts: pd.Series, total: int) -> list[dict[str, Any]]:
    items: list[dict[str, Any]] = []
    for name, count in counts.items():
        share = round(100.0 * float(count) / total, 2) if total else 0.0
        items.append({"name": str(name), "value": share, "count": int(count)})
    return items


def _band_age(age: float) -> str:
    if age < 30:
        return "20s"
    if age < 40:
        return "30s"
    if age < 50:
        return "40s"
    if age < 60:
        return "50s"
    return "60+"


def _band_income(income: float) -> str:
    if income < 40_000:
        return "<40k"
    if income < 70_000:
        return "40–70k"
    if income < 100_000:
        return "70–100k"
    return "100k+"


def _band_amount(amount: float) -> str:
    if amount < 10_000:
        return "<10k"
    if amount < 15_000:
        return "10–15k"
    if amount < 20_000:
        return "15–20k"
    return "20k+"


def compute_dataset_analysis(csv_path: Path | None = None) -> dict[str, Any]:
    path = csv_path or dataset_csv_path()
    if not path.is_file():
        raise FileNotFoundError(
            f"Training CSV not found at {path}. "
            "Place credit_risk_dataset.csv in backend/data/."
        )

    raw = pd.read_csv(path)
    deduped = raw.drop_duplicates()
    outliers = outlier_removal_counts(deduped)
    cleaned = clean_training_frame(raw)
    total = len(cleaned)
    original = len(raw)
    duplicate_rows_removed = original - len(deduped)

    status = cleaned["loan_status"].map({0: "Non-default", 1: "Default"})
    purpose = cleaned["loan_intent"].map(
        lambda v: LOAN_INTENT_LABELS.get(str(v).upper(), str(v))
    )
    home = cleaned["person_home_ownership"].map(
        lambda v: HOME_LABELS.get(str(v).upper(), str(v))
    )

    missing_cleaned = {
        "person_emp_length": int(cleaned["person_emp_length"].isna().sum()),
        "loan_int_rate": int(cleaned["loan_int_rate"].isna().sum()),
    }
    missing_raw = {
        "person_emp_length": int(raw["person_emp_length"].isna().sum()),
        "loan_int_rate": int(raw["loan_int_rate"].isna().sum()),
    }

    return {
        "sourceFile": path.name,
        "generatedFrom": "credit_risk_dataset.csv",
        "summary": {
            "originalRecords": original,
            "cleanedRecords": total,
            "rowsRemoved": original - total,
            "duplicateRowsRemoved": duplicate_rows_removed,
            "originalFeatures": len(raw.columns),
            "target": "loan_status",
        },
        "outlierRemoval": outliers,
        "cleaningNote": (
            "Drop duplicate rows, then remove rows with age > 100, "
            "employment length > 60, or employment length ≥ age. "
            "Income and loan amount extremes are kept."
        ),
        "classBalance": _share_rows(status.value_counts().sort_index(), total),
        "loanPurpose": _share_rows(purpose.value_counts().sort_values(ascending=False), total),
        "loanGrade": _share_rows(
            cleaned["loan_grade"].value_counts().sort_index(),
            total,
        ),
        "ageBands": _share_rows(
            cleaned["person_age"].map(_band_age).value_counts().reindex(
                ["20s", "30s", "40s", "50s", "60+"], fill_value=0
            ),
            total,
        ),
        "incomeBands": _share_rows(
            cleaned["person_income"].map(_band_income).value_counts().reindex(
                ["<40k", "40–70k", "70–100k", "100k+"], fill_value=0
            ),
            total,
        ),
        "loanAmountBands": _share_rows(
            cleaned["loan_amnt"].map(_band_amount).value_counts().reindex(
                ["<10k", "10–15k", "15–20k", "20k+"], fill_value=0
            ),
            total,
        ),
        "homeOwnership": _share_rows(home.value_counts(), total),
        "missingValues": {
            "onCleanedRows": missing_cleaned,
            "onOriginalRows": missing_raw,
            "imputationNote": (
                "Training uses median imputation for person_emp_length and "
                "loan_int_rate before model fitting."
            ),
        },
    }


def write_analysis_json(
    output_path: Path,
    csv_path: Path | None = None,
) -> dict[str, Any]:
    payload = compute_dataset_analysis(csv_path)
    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    return payload