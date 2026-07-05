import pytest
from fastapi.testclient import TestClient
from backend.app.main import app

@pytest.fixture(scope="module")
def client():
    # Using TestClient as a context manager triggers the lifespan events (startup/shutdown)
    with TestClient(app) as c:
        yield c

def test_read_root(client):
    response = client.get("/")
    assert response.status_code == 200
    assert response.json() == {"message": "NetSentry AI Backend is running"}

def test_predict_valid(client):
    payload = {
        "features": {
            "duration": 0.0,
            "protocol_type": "tcp",
            "service": "http",
            "flag": "SF",
            "src_bytes": 146.0,
            "dst_bytes": 105.0
        }
    }
    response = client.post("/predict/", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "attack_class" in data
    assert "confidence" in data
    assert "is_anomaly" in data

def test_predict_invalid(client):
    # Missing 'features' field
    payload = {"wrong_key": {}}
    response = client.post("/predict/", json=payload)
    assert response.status_code == 422 # Unprocessable Entity (Validation Error)

def test_forecast_valid(client):
    payload = {"steps": 12}
    response = client.post("/forecast/", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert "timestamps" in data
    assert "predicted_volume" in data
    assert len(data["timestamps"]) == 12

def test_forecast_invalid(client):
    # steps too large (>168)
    payload = {"steps": 200}
    response = client.post("/forecast/", json=payload)
    assert response.status_code == 422

def test_alerts(client):
    response = client.get("/alerts")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    if len(data) > 0:
        assert "severity" in data[0]

def test_dataset_stats(client):
    response = client.get("/dataset-stats")
    assert response.status_code == 200
    assert "total_flows" in response.json()
