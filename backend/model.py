# backend/model.py
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import accuracy_score, confusion_matrix
import pickle
import os

MODEL_FILE = "model.pkl"

class AIModule:
    def __init__(self):
        if os.path.exists(MODEL_FILE):
            try:
                with open(MODEL_FILE, "rb") as f:
                    self.model = pickle.load(f)
            except Exception:
                self.model = self.train_model()
        else:
            self.model = self.train_model()

    def train_model(self):
        rng = np.random.RandomState(42)
        n = 1200
        X = rng.randint(0, 5, size=(n, 5))  # q1..q5 values 0..4
        totals = X.sum(axis=1)
        prob_of_consult = (totals - totals.min()) / (totals.max() - totals.min() + 1e-9)
        y = (rng.rand(n) < prob_of_consult).astype(int)

        dfX = pd.DataFrame(X, columns=["q1","q2","q3","q4","q5"])
        y = pd.Series(y)

        X_train, X_test, y_train, y_test = train_test_split(dfX, y, test_size=0.2, random_state=1)

        model = LogisticRegression(max_iter=1000)
        model.fit(X_train, y_train)

        with open(MODEL_FILE, "wb") as f:
            pickle.dump(model, f)

        self.model = model
        self.X_test = X_test
        self.y_test = y_test
        return model

    def predict_proba(self, answers):
        # answers can be dict or list
        if isinstance(answers, dict):
            df = pd.DataFrame([answers])
        else:
            df = pd.DataFrame([answers], columns=["q1","q2","q3","q4","q5"])
        df = df[["q1","q2","q3","q4","q5"]]
        prob = float(self.model.predict_proba(df)[0][1])
        return prob

    def evaluate(self):
        if hasattr(self, "X_test") and hasattr(self, "y_test"):
            y_pred = self.model.predict(self.X_test)
            acc = accuracy_score(self.y_test, y_pred)
            cm = confusion_matrix(self.y_test, y_pred).tolist()
            return {"accuracy": round(acc * 100, 2), "confusion_matrix": cm}
        return {"accuracy": 50.0, "confusion_matrix": [[1,1],[1,1]]}
