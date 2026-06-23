from sklearn.linear_model import LinearRegression, Ridge, Lasso
from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score
import numpy as np
from .base_trainer import BaseTrainer

class LinearRegressionTrainer(BaseTrainer):
    def build_model(self):
        reg_type = self.params.get("regression_type", "linear")
        if reg_type == "ridge":
            self.model = Ridge(alpha=self.params.get("alpha", 1.0))
        elif reg_type == "lasso":
            self.model = Lasso(alpha=self.params.get("alpha", 1.0))
        else:
            self.model = LinearRegression()

    def train_model(self):
        self.model.fit(self.X_train, self.y_train)
        return {"training_history": []}

    def compute_metrics(self):
        y_pred = self.model.predict(self.X_test)
        mse = mean_squared_error(self.y_test, y_pred)
        rmse = np.sqrt(mse)
        mae = mean_absolute_error(self.y_test, y_pred)
        r2 = r2_score(self.y_test, y_pred)
        return {"mse": float(mse), "rmse": float(rmse), "mae": float(mae), "r2": float(r2)}