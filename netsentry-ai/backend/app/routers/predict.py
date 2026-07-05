from fastapi import APIRouter, HTTPException
from ..schemas.api_schemas import PredictRequest, PredictResponse
from ..services import ml_service

router = APIRouter(prefix="/predict", tags=["Inference"])

@router.post("/", response_model=PredictResponse)
async def predict_network_flow(request: PredictRequest):
    try:
        result = ml_service.predict_flow(request.features)
        return PredictResponse(**result)
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Prediction failed: {str(e)}")
