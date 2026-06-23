from fastapi.testclient import TestClient
import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(__file__), ".."))
from app.main import app

client = TestClient(app)

def test_health():
    response = client.get("/api/health")
    assert response.status_code == 200
    assert response.json() == {"status": "ok"}

def test_get_models():
    response = client.get("/api/models")
    assert response.status_code == 200
    assert isinstance(response.json(), list)
    assert len(response.json()) > 0

def test_get_datasets():
    response = client.get("/api/datasets")
    assert response.status_code == 200
    assert isinstance(response.json(), list)
    assert len(response.json()) > 0

def test_train_logistic_regression():
    response = client.post("/api/train", json={
        "model": "logistic-regression",
        "dataset": "moons",
        "parameters": {"C": 1.0}
    })
    assert response.status_code == 200
    data = response.json()
    assert "metrics" in data
    assert "plots" in data
    assert "accuracy" in data["metrics"]

def test_train_linear_regression():
    response = client.post("/api/train", json={
        "model": "linear-regression",
        "dataset": "regression",
        "parameters": {}
    })
    assert response.status_code == 200
    data = response.json()
    assert "metrics" in data
    assert "r2" in data["metrics"]

def test_train_neural_network():
    response = client.post("/api/train", json={
        "model": "neural-network",
        "dataset": "moons",
        "parameters": {"hidden_layers": 2, "learning_rate": 0.01, "epochs": 20}
    })
    assert response.status_code == 200
    data = response.json()
    assert "trainingHistory" in data