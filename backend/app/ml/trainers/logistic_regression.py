from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
import numpy as np
from .base_trainer import BaseTrainer

class LogisticRegressionTrainer(BaseTrainer):
    def build_model(self):
        C = float(self.params.get("C", 1.0))
        self.model = LogisticRegression(C=C, max_iter=1000, random_state=42)

    def train_model(self):
        self.model.fit(self.X_train, self.y_train)
        classes = set(np.unique(self.y_train))
        if len(classes) > 2:
            self.model = LogisticRegression(C=float(self.params.get("C", 1.0)), max_iter=1000, random_state=42, multi_class='ovr')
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