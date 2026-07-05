from fastapi import APIRouter, HTTPException
from ..schemas.api_schemas import ForecastRequest, ForecastResponse
from ..services import ml_service

router = APIRouter(prefix="/forecast", tags=["Forecasting"])

@router.post("/", response_model=ForecastResponse)
async def generate_forecast(request: ForecastRequest):
    try:
        result = ml_service.forecast_traffic(request.steps)
        return ForecastResponse(**result)
    except RuntimeError as e:
        raise HTTPException(status_code=503, detail=str(e))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Forecasting failed: {str(e)}")
