from sklearn.neighbors import KNeighborsClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
from .base_trainer import BaseTrainer

class KNNTrainer(BaseTrainer):
    def build_model(self):
        n_neighbors = int(self.params.get("n_neighbors", 5))
        self.model = KNeighborsClassifier(n_neighbors=n_neighbors)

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