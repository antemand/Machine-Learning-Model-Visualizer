from abc import ABC, abstractmethod
import numpy as np
from sklearn.model_selection import train_test_split

class BaseTrainer(ABC):
    def __init__(self, params: dict):
        self.params = params
        self.model = None
        self.X_train = None
        self.X_test = None
        self.y_train = None
        self.y_test = None

    def split_data(self, X, y):
        test_size = self.params.get("test_size", 0.2)
        self.X_train, self.X_test, self.y_train, self.y_test = train_test_split(
            X, y, test_size=test_size, random_state=42, stratify=y if len(np.unique(y)) <= 10 else None
        )

    @abstractmethod
    def build_model(self):
        pass

    @abstractmethod
    def train_model(self):
        pass

    @abstractmethod
    def compute_metrics(self):
        pass

    def train(self, X, y):
        self.split_data(X, y)
        self.build_model()
        result = self.train_model()
        metrics = self.compute_metrics()
        return {
            "metrics": metrics,
            "predictions": self.model.predict(self.X_test).tolist(),
            "training_history": result.get("training_history", []),
            "model_params": self.params,
        }