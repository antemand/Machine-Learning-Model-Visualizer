from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
import numpy as np
from .base_trainer import BaseTrainer

class RandomForestTrainer(BaseTrainer):
    def build_model(self):
        n_estimators = int(self.params.get("n_estimators", 10))
        max_depth = int(self.params.get("max_depth", 3))
        self.model = RandomForestClassifier(n_estimators=n_estimators, max_depth=max_depth, random_state=42)

    def train_model(self):
        self.model.fit(self.X_train, self.y_train)
        return {"training_history": []}

    def compute_metrics(self):
        y_pred = self.model.predict(self.X_test)
        acc = accuracy_score(self.y_test, y_pred)
        try:
            prec = precision_score(self.y_test, y_pred, average='weighted', zero_division=0)
            rec = recall_score(self.y_test, y_pred, average='weighted', zero_division=0)
            f1 = f1_score(self.y_test, y_pred, average='weighted', zero_division=0)
        except:
            prec = rec = f1 = 0.0
        return {"accuracy": float(acc), "precision": float(prec), "recall": float(rec), "f1": float(f1)}