from sklearn.neural_network import MLPClassifier
from sklearn.metrics import accuracy_score, precision_score, recall_score, f1_score
from .base_trainer import BaseTrainer

class NeuralNetworkTrainer(BaseTrainer):
    def build_model(self):
        hidden_layers = int(self.params.get("hidden_layers", 2))
        learning_rate = float(self.params.get("learning_rate", 0.01))
        epochs = int(self.params.get("epochs", 50))
        hidden_layer_sizes = tuple([10] * hidden_layers)
        self.model = MLPClassifier(
            hidden_layer_sizes=hidden_layer_sizes,
            learning_rate_init=learning_rate,
            max_iter=epochs,
            random_state=42,
            early_stopping=False,
        )

    def train_model(self):
        self.model.fit(self.X_train, self.y_train)
        history = []
        if hasattr(self.model, 'loss_curve_'):
            for i, loss in enumerate(self.model.loss_curve_):
                history.append({"epoch": i + 1, "loss": float(loss)})
        return {"training_history": history}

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