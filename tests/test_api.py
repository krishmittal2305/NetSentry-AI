"""
test_api.py — Tests for the FastAPI endpoints.

Uses httpx.AsyncClient with the ASGI app directly (no server needed).
"""

import pytest
from httpx import ASGITransport, AsyncClient

from netsentry.api.main import app


@pytest.fixture
def anyio_backend():
    return "asyncio"


@pytest.fixture
async def client():
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        yield ac


@pytest.mark.anyio
async def test_root(client: AsyncClient):
    resp = await client.get("/")
    assert resp.status_code == 200
    data = resp.json()
    assert data["name"] == "NetSentry AI"


@pytest.mark.anyio
async def test_health(client: AsyncClient):
    resp = await client.get("/health")
    assert resp.status_code == 200
    data = resp.json()
    assert "status" in data
    assert "version" in data
    assert "uptime_seconds" in data


@pytest.mark.anyio
async def test_metrics(client: AsyncClient):
    resp = await client.get("/metrics")
    assert resp.status_code == 200
    data = resp.json()
    assert "accuracy" in data
    assert "macro_f1" in data


@pytest.mark.anyio
async def test_predict_without_model(client: AsyncClient):
    """Prediction should return 503 when no model is loaded."""
    resp = await client.post("/predict", json={
        "features": {"dummy": 1.0},
    })
    # Should be 503 (model not loaded) or 422 (validation error)
    assert resp.status_code in (503, 422)


@pytest.mark.anyio
async def test_recent_predictions(client: AsyncClient):
    resp = await client.get("/predict/recent")
    assert resp.status_code == 200
    data = resp.json()
    assert "threats" in data
    assert "total" in data
