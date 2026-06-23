import json
import os

CONTENT_DIR = os.path.join(os.path.dirname(__file__))

class ContentLoader:
    _cache = {}

    @classmethod
    def load(cls, model_id: str):
        if model_id in cls._cache:
            return cls._cache[model_id]
        filename = f"{model_id}.json"
        filepath = os.path.join(CONTENT_DIR, filename)
        if not os.path.exists(filepath):
            return None
        with open(filepath, "r", encoding="utf-8") as f:
            content = json.load(f)
        cls._cache[model_id] = content
        return content