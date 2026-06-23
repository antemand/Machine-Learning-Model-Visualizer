from sklearn.tree import DecisionTreeClassifier, DecisionTreeRegressor
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score, mean_squared_error, r2_score
import numpy as np
from .base_trainer import BaseTrainer

class DecisionTreeTrainer(BaseTrainer):
    def build_model(self):
        max_depth = int(self.params.get("max_depth", 3))
        min_samples_split = int(self.params.get("min_samples_split", 2))
        if self.params.get("task") == "regression":
            self.model = DecisionTreeRegressor(max_depth=max_depth, min_samples_split=min_samples_split, random_state=42)
        else:
            self.model = DecisionTreeClassifier(max_depth=max_depth, min_samples_split=min_samples_split, random_state=42)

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