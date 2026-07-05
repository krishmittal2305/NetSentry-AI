from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional

class PredictRequest(BaseModel):
    # A generic dictionary to accept any flow features without hardcoding all 122
    features: Dict[str, Any] = Field(..., description="Dictionary of network flow features")

class PredictResponse(BaseModel):
    attack_class: str = Field(..., description="Predicted attack family")
    confidence: float = Field(..., description="Prediction confidence (0.0 to 1.0)")
    is_anomaly: bool = Field(..., description="True if attack_class is not Normal")
    shap_explanation: Optional[Dict[str, float]] = Field(None, description="Top contributing features")

class ForecastRequest(BaseModel):
    steps: int = Field(12, ge=1, le=168, description="Number of hours to forecast into the future")

class ForecastResponse(BaseModel):
    timestamps: List[str]
    predicted_volume: List[float]

class Alert(BaseModel):
    id: str
    timestamp: str
    source_ip: str
    attack_type: str
    severity: str

class DatasetStats(BaseModel):
    total_flows: int
    attack_distribution: Dict[str, float]
