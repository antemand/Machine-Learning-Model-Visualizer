import numpy as np
from sklearn import datasets
from .synthetic import make_moons, make_circles, make_blobs, make_regression

class DatasetLoader:
    def __init__(self):
        self._datasets = self._build_registry()

    def _build_registry(self):
        return {
            "iris": {"loader": lambda: datasets.load_iris(return_X_y=True), "task": "classification", "name": "Iris", "n_samples": 150, "n_features": 4, "description": "3 classes of iris flowers"},
            "wine": {"loader": lambda: datasets.load_wine(return_X_y=True), "task": "classification", "name": "Wine", "n_samples": 178, "n_features": 13, "description": "3 classes of wine cultivars"},
            "breast-cancer": {"loader": lambda: datasets.load_breast_cancer(return_X_y=True), "task": "classification", "name": "Breast Cancer", "n_samples": 569, "n_features": 30, "description": "Malignant vs benign tumors"},
            "digits": {"loader": lambda: datasets.load_digits(return_X_y=True), "task": "classification", "name": "Digits", "n_samples": 1797, "n_features": 64, "description": "Handwritten digits"},
            "moons": {"loader": lambda: make_moons(), "task": "classification", "name": "Moons", "n_samples": 200, "n_features": 2, "description": "Two interleaving half circles"},
            "circles": {"loader": lambda: make_circles(), "task": "classification", "name": "Circles", "n_samples": 200, "n_features": 2, "description": "Concentric circles"},
            "blobs": {"loader": lambda: make_blobs(), "task": "classification", "name": "Blobs", "n_samples": 200, "n_features": 2, "description": "Gaussian blobs"},
            "diabetes": {"loader": lambda: datasets.load_diabetes(return_X_y=True), "task": "regression", "name": "Diabetes", "n_samples": 442, "n_features": 10, "description": "Diabetes progression"},
            "regression": {"loader": lambda: make_regression(), "task": "regression", "name": "Synthetic Regression", "n_samples": 200, "n_features": 1, "description": "Generated sine wave with noise"},
        }

    def get_available_datasets(self):
        return [{"id": k, "name": v["name"], "task": v["task"], "nSamples": v["n_samples"], "nFeatures": v["n_features"], "description": v["description"]} for k, v in self._datasets.items()]

    def load(self, dataset_id: str, model_id: str = None):
        info = self._datasets.get(dataset_id)
        if not info:
            raise ValueError(f"Dataset '{dataset_id}' not found")
        X, y = info["loader"]()
        if model_id and info["task"] == "regression" and model_id in ["logistic-regression", "decision-tree", "knn", "svm", "random-forest", "neural-network"]:
            y = (y > y.mean()).astype(int)
        # For visualization, use first 2 features if dataset has more
        if X.shape[1] > 2:
            from sklearn.decomposition import PCA
            pca = PCA(n_components=2)
            X = pca.fit_transform(X)
        return X, y