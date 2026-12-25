
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from app.schemas import ApplicantRequest, PredictionResponse
from app.dataset_analysis import compute_dataset_analysis, dataset_csv_path
from app.predictor import (
    ModelNotReadyError,
    get_feature_columns,
    is_model_available,
    model_artifact_path,
    predict_credit_risk,
)


app = FastAPI(
    title="Credit Risk Prediction API",
    description=(
        "Machine Learning API for Credit Risk Assessment. "
        "Risk categories use presentation thresholds (10% / 30%) and are not "
        "calibrated production default rates."
    ),
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:1000",
        "http://127.0.0.1:1000",
        "http://164.68.97.146:1000",
        "https://creditrisk.deeroinstitute.com",
        "http://creditrisk.deeroinstitute.com",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "message": "Credit Risk Prediction API is running",
        "status": "success",
    }


@app.get("/health")
def health_check():
    feature_columns = get_feature_columns()
    model_ready = is_model_available() and feature_columns is not None

    return {
        "status": "healthy" if model_ready else "degraded",
        "model_ready": model_ready,
        "model_path": str(model_artifact_path()),
        "feature_count": len(feature_columns) if feature_columns else None,
    }


@app.get("/dataset/analysis")
def dataset_analysis():
    try:
        return compute_dataset_analysis()
    except FileNotFoundError as error:
        raise HTTPException(status_code=404, detail=str(error)) from error
    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error)) from error


@app.get("/dataset/available")
def dataset_available():
    path = dataset_csv_path()
    return {"available": path.is_file(), "path": str(path)}


@app.post("/predict", response_model=PredictionResponse)
def predict(applicant: ApplicantRequest):
    try:
        return predict_credit_risk(applicant.model_dump())
    except ModelNotReadyError as error:
        raise HTTPException(status_code=503, detail=str(error)) from error
    except Exception as error:
        raise HTTPException(status_code=500, detail=str(error)) from error