import numpy as np
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import RobustScaler
import pickle
import joblib
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
csv_path = os.path.join(BASE_DIR, 'realistic_credit_risk_dataset.csv')

print(f"Loaded {len(df)} samples from {csv_path}")

print("\nDataset Info:")
print(df.info())
print("\nClass Distribution:")
print(df['Default'].value_counts())

X = df[['Age', 'Income', 'Loan_Amount', 'Credit_Score', 'Employment_Years', 'Education_Level', 'Housing_Status']]
y = df['Default']

scaler = RobustScaler()
X_scaled = scaler.fit_transform(X)

model = LogisticRegression(max_iter=1000, class_weight='balanced', random_state=42)
model.fit(X_scaled, y)

print("Model trained successfully")
print(f"Model accuracy: {model.score(X_scaled, y):.4f}")

joblib.dump(model, 'credit_risk_model.pkl')
joblib.dump(scaler, 'scaler.pkl')

print("Model and scaler saved successfully with joblib")
