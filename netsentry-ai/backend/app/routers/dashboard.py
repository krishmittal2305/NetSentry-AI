from fastapi import APIRouter
from typing import List
from ..schemas.api_schemas import Alert, DatasetStats
from datetime import datetime
import uuid

router = APIRouter(tags=["Dashboard"])

@router.get("/alerts", response_model=List[Alert])
async def get_recent_alerts():
    # Mock simulated alerts for dashboard
    return [
        Alert(id=str(uuid.uuid4()), timestamp=datetime.now().isoformat(), source_ip="192.168.1.105", attack_type="DoS", severity="High"),
        Alert(id=str(uuid.uuid4()), timestamp=datetime.now().isoformat(), source_ip="10.0.0.50", attack_type="Probe", severity="Medium")
    ]

@router.get("/dataset-stats", response_model=DatasetStats)
async def get_dataset_stats():
    return DatasetStats(
        total_flows=148517,
        attack_distribution={"Normal": 53.46, "DoS": 36.46, "Probe": 9.25, "R2L": 0.79, "U2R": 0.04}
    )

@router.get("/report")
async def generate_report():
    return {"report_url": "/downloads/report_2026-07-05.pdf", "status": "Generated successfully"}
