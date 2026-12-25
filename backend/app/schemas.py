
from pydantic import BaseModel, Field
from typing import Literal


class ApplicantRequest(BaseModel):
    person_age: int = Field(gt=0, le=100)

    person_income: float = Field(gt=0)

    person_home_ownership: Literal[
        "RENT", "MORTGAGE", "OWN", "OTHER"
    ]

    person_emp_length: float | None = Field(default=None, ge=0)

    loan_intent: Literal[
        "EDUCATION",
        "MEDICAL",
        "VENTURE",
        "PERSONAL",
        "DEBTCONSOLIDATION",
        "HOMEIMPROVEMENT"
    ]

    loan_grade: Literal["A", "B", "C", "D", "E", "F", "G"] | None = None

    loan_amnt: float = Field(gt=0)

    loan_int_rate: float | None = Field(default=None, ge=0)

    cb_person_default_on_file: Literal["N", "Y"]

    cb_person_cred_hist_length: int = Field(ge=0)

    loan_percent_income: float = Field(ge=0)


class PredictionResponse(BaseModel):
    prediction: int
    prediction_label: str
    default_probability: float
    non_default_probability: float
    risk_category: str
    loan_grade: Literal["A", "B", "C", "D", "E", "F", "G"]
