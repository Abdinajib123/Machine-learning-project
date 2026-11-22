"""Manual backend verification script (run from backend/ with venv active)."""

import json
import warnings

from fastapi.testclient import TestClient

from app.main import app
from app.predictor import _load_model_package, predict_credit_risk, preprocess_applicant

SAMPLE = {
    "person_age": 28,
    "person_income": 60000,
    "person_home_ownership": "RENT",
    "person_emp_length": 5,
    "loan_intent": "EDUCATION",
    "loan_grade": "B",
    "loan_amnt": 10000,
    "loan_int_rate": 10.5,
    "cb_person_default_on_file": "N",
    "cb_person_cred_hist_length": 6,
    "loan_percent_income": 0.17,
}


def main() -> None:
    with warnings.catch_warnings():
        warnings.simplefilter("ignore", category=UserWarning)
        pkg = _load_model_package()
    model = pkg["model"]
    fc = pkg["feature_columns"]
    assert len(fc) == 19
    assert "loan_status" not in fc

    proc = preprocess_applicant(SAMPLE)
    assert list(proc.columns) == fc
    assert proc.shape == (1, 19)

    direct_pred = int(model.predict(proc)[0])
    direct_proba = model.predict_proba(proc)[0]
    api = predict_credit_risk(SAMPLE)
    assert api["prediction"] == direct_pred
    assert abs(api["default_probability"] - round(float(direct_proba[1]) * 100, 2)) < 0.01

    client = TestClient(app)
    assert client.get("/").json()["status"] == "success"
    health = client.get("/health").json()
    assert health["model_ready"] is True
    assert health["feature_count"] == 19
    assert client.post("/predict", json=SAMPLE).status_code == 200
    assert client.post("/predict", json={**SAMPLE, "loan_grade": "Z"}).status_code == 422

    print(json.dumps({"verification": "PASS", "sample_prediction": api}, indent=2))


if __name__ == "__main__":
    main()