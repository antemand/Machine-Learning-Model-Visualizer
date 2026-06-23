from fastapi import APIRouter, HTTPException
from app.schemas.models import TrainingRequest, ExplanationRequest, GenerateDatasetRequest
from app.ml.trainers.trainer_factory import TrainerFactory
from app.ml.datasets.dataset_loader import DatasetLoader
from app.ml.visualizers.plot_generator import PlotGenerator
from app.ml.content.content_loader import ContentLoader

router = APIRouter()

@router.get("/health")
async def health():
    return {"status": "ok"}

@router.get("/models")
async def get_models():
    from app.ml.trainers.trainer_factory import TrainerFactory
    return TrainerFactory.get_available_models()

@router.get("/datasets")
async def get_datasets():
    loader = DatasetLoader()
    return loader.get_available_datasets()

@router.post("/train")
async def train_model(req: TrainingRequest):
    try:
        loader = DatasetLoader()
        X, y = loader.load(req.dataset, req.model)
        trainer = TrainerFactory.create(req.model, req.parameters)
        result = trainer.train(X, y)
        plots = PlotGenerator.generate(result, req.model, X, y)
        return {
            "metrics": result["metrics"],
            "plots": plots,
            "predictions": result.get("predictions", []),
            "trainingHistory": result.get("training_history", []),
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@router.post("/explain")
async def get_explanation(req: ExplanationRequest):
    content = ContentLoader.load(req.model)
    if content is None:
        raise HTTPException(status_code=404, detail="Content not found")
    return content

@router.post("/generate-dataset")
async def generate_dataset(req: GenerateDatasetRequest):
    from app.ml.datasets.synthetic import generate_synthetic
    data = generate_synthetic(req.type, req.nSamples, req.noise)
    return data