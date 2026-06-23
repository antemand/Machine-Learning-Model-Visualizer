from pydantic import BaseModel
from typing import Dict, Any, Optional

class TrainingRequest(BaseModel):
    model: str
    dataset: str
    parameters: Dict[str, Any]

class ExplanationRequest(BaseModel):
    model: str

class GenerateDatasetRequest(BaseModel):
    type: str = "moons"
    nSamples: int = 200
    noise: float = 0.1