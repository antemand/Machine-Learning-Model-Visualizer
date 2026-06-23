from .linear_regression import LinearRegressionTrainer
from .logistic_regression import LogisticRegressionTrainer
from .decision_tree import DecisionTreeTrainer
from .knn import KNNTrainer
from .svm import SVMTrainer
from .random_forest import RandomForestTrainer
from .neural_network import NeuralNetworkTrainer

MODEL_REGISTRY = {
    "linear-regression": {"class": LinearRegressionTrainer, "name": "Linear Regression", "task": "regression", "description": "Models linear relationships between variables"},
    "logistic-regression": {"class": LogisticRegressionTrainer, "name": "Logistic Regression", "task": "classification", "description": "Binary classification using sigmoid function"},
    "decision-tree": {"class": DecisionTreeTrainer, "name": "Decision Tree", "task": "classification", "description": "Tree-based decision making"},
    "knn": {"class": KNNTrainer, "name": "K-Nearest Neighbors", "task": "classification", "description": "Classification by majority vote of neighbors"},
    "svm": {"class": SVMTrainer, "name": "Support Vector Machine", "task": "classification", "description": "Finds optimal hyperplane for separation"},
    "random-forest": {"class": RandomForestTrainer, "name": "Random Forest", "task": "classification", "description": "Ensemble of decision trees"},
    "neural-network": {"class": NeuralNetworkTrainer, "name": "Neural Network (MLP)", "task": "classification", "description": "Multi-layer perceptron for complex patterns"},
}

class TrainerFactory:
    @staticmethod
    def get_available_models():
        return [{"id": k, "name": v["name"], "task": v["task"], "description": v["description"]} for k, v in MODEL_REGISTRY.items()]

    @staticmethod
    def create(model_id: str, params: dict):
        info = MODEL_REGISTRY.get(model_id)
        if not info:
            raise ValueError(f"Unknown model: {model_id}")
        return info["class"](params)