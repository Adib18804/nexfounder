import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import pickle
import os

class StartupScorer:
    def __init__(self):
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.is_trained = False
        self.model_path = "app/ml/startup_model.pkl"
        
        if os.path.exists(self.model_path):
            with open(self.model_path, "rb") as f:
                self.model = pickle.load(f)
                self.is_trained = True

    def train_demo(self):
        # industry, location (encoded), market_demand (1-10), competition (1-10), capital (USD)
        # 0: Tech, 1: Retail, 2: Food, 3: Health
        # 0: Urban, 1: Rural
        X = np.array([
            [0, 0, 9, 3, 50000],
            [1, 0, 5, 8, 20000],
            [2, 0, 8, 5, 30000],
            [3, 0, 9, 2, 100000],
            [0, 1, 4, 2, 10000],
            [1, 1, 3, 5, 5000],
        ])
        # y: 1 for success/feasible, 0 for risky
        y = np.array([1, 0, 1, 1, 0, 0])
        
        self.model.fit(X, y)
        self.is_trained = True
        with open(self.model_path, "wb") as f:
            pickle.dump(self.model, f)

    def predict(self, industry_idx, location_idx, market_demand, competition, capital):
        if not self.is_trained:
            self.train_demo()
            
        features = np.array([[industry_idx, location_idx, market_demand, competition, capital]])
        proba = self.model.predict_proba(features)[0][1] # Probability of success
        prediction = self.model.predict(features)[0]
        
        return {
            "feasibility_score": round(proba * 100, 2),
            "status": "High Potential" if proba > 0.7 else "Moderate Risk" if proba > 0.4 else "High Risk",
            "growth_prediction": "Aggressive" if proba > 0.8 else "Steady" if proba > 0.5 else "Slow"
        }

scorer = StartupScorer()
