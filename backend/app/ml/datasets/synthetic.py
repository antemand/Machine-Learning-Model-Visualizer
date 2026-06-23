import numpy as np
from sklearn.datasets import make_moons as sk_moons, make_circles as sk_circles, make_blobs as sk_blobs, make_classification

def make_moons(n_samples=200, noise=0.15):
    X, y = sk_moons(n_samples=n_samples, noise=noise, random_state=42)
    return X, y

def make_circles(n_samples=200, noise=0.05, factor=0.5):
    X, y = sk_circles(n_samples=n_samples, noise=noise, factor=factor, random_state=42)
    return X, y

def make_blobs(n_samples=200, n_features=2, centers=3):
    X, y = sk_blobs(n_samples=n_samples, n_features=n_features, centers=centers, random_state=42)
    return X, y

def make_regression(n_samples=200, noise=0.1):
    X = np.linspace(-3, 3, n_samples).reshape(-1, 1)
    y = np.sin(X).ravel() + np.random.normal(0, noise, n_samples)
    return X, y

def generate_synthetic(dataset_type: str, n_samples: int = 200, noise: float = 0.1):
    if dataset_type == "moons":
        X, y = make_moons(n_samples, noise)
    elif dataset_type == "circles":
        X, y = make_circles(n_samples, noise)
    elif dataset_type == "blobs":
        X, y = make_blobs(n_samples)
    else:
        X, y = make_moons(n_samples, noise)
    return {"X": X.tolist(), "y": y.tolist(), "type": dataset_type}