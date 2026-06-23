import numpy as np
from sklearn.decomposition import PCA

class PlotGenerator:
    @staticmethod
    def generate(result, model_id: str, X, y):
        plots = []
        model = result.get("model")
        task_type = "classification" if len(np.unique(y)) <= 10 else "regression"

        # Decision boundary / regression line (only for 2D data)
        if X.shape[1] == 2:
            if task_type == "classification":
                plots.append(PlotGenerator._decision_boundary(model, X, y))
            else:
                plots.append(PlotGenerator._regression_line(model, X, y))

        # Scatter plot of data
        plots.append(PlotGenerator._scatter_plot(X, y))

        # Loss curve if available
        if result.get("training_history"):
            plots.append(PlotGenerator._loss_curve(result["training_history"]))

        return plots

    @staticmethod
    def _decision_boundary(model, X, y):
        x_min, x_max = X[:, 0].min() - 0.5, X[:, 0].max() + 0.5
        y_min, y_max = X[:, 1].min() - 0.5, X[:, 1].max() + 0.5
        xx, yy = np.meshgrid(np.linspace(x_min, x_max, 100), np.linspace(y_min, y_max, 100))
        try:
            Z = model.predict(np.c_[xx.ravel(), yy.ravel()])
            Z = Z.reshape(xx.shape)
        except:
            Z = np.zeros(xx.shape)

        return {
            "id": "decision-boundary",
            "type": "contour",
            "title": "Decision Boundary",
            "data": {
                "x": xx.tolist(),
                "y": yy.tolist(),
                "z": Z.tolist(),
                "points_x": X[:, 0].tolist(),
                "points_y": X[:, 1].tolist(),
                "point_labels": y.tolist(),
            }
        }

    @staticmethod
    def _regression_line(model, X, y):
        x_line = np.linspace(X[:, 0].min(), X[:, 0].max(), 100).reshape(-1, 1)
        try:
            y_line = model.predict(x_line).tolist()
        except:
            y_line = [0] * len(x_line)

        return {
            "id": "regression-line",
            "type": "scatter",
            "title": "Regression Fit",
            "data": {
                "scatter_x": X[:, 0].tolist(),
                "scatter_y": y.tolist(),
                "line_x": x_line.ravel().tolist(),
                "line_y": y_line,
                "type": "regression",
            }
        }

    @staticmethod
    def _scatter_plot(X, y):
        return {
            "id": "scatter",
            "type": "scatter",
            "title": "Data Distribution",
            "data": {
                "x": X[:, 0].tolist() if X.shape[1] >= 1 else [],
                "y": X[:, 1].tolist() if X.shape[1] >= 2 else [],
                "labels": y.tolist(),
                "type": "data",
            }
        }

    @staticmethod
    def _loss_curve(history):
        epochs = [h.get("epoch", i) for i, h in enumerate(history)]
        losses = [h.get("loss", 0) for h in history]
        return {
            "id": "loss-curve",
            "type": "line",
            "title": "Training Loss Curve",
            "data": {
                "x": epochs,
                "y": losses,
            }
        }