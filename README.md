# 💳 Loan Risk Analyzer

An AI-powered web application that predicts whether a loan applicant is likely to default using a trained **Logistic Regression** machine learning model. The application provides an easy-to-use interface where users enter applicant information and receive an instant risk assessment along with approval status.

---

## 📌 Overview

Loan Risk Analyzer helps financial institutions estimate the likelihood of loan default based on applicant information such as income, credit score, employment history, education level, and housing status.

The project consists of:

* **Frontend:** React + Vite + Tailwind CSS
* **Backend:** FastAPI
* **Machine Learning:** Logistic Regression (scikit-learn)

---

## ✨ Features

* Predicts loan default risk in real time
* Displays approval status and risk level
* Calculates default probability
* FastAPI REST API for predictions
* Responsive React user interface
* Input validation
* Model preprocessing using RobustScaler
* Modern financial dashboard design

---

## 🛠 Tech Stack

### Frontend

* React
* Vite
* Tailwind CSS
* Axios
* Framer Motion
* Lucide React

### Backend

* FastAPI
* Python
* scikit-learn
* NumPy
* Uvicorn

### Machine Learning

* Logistic Regression
* RobustScaler
* Pickle (.pkl)

---

## 📁 Project Structure

```text
Loan-Risk-Analyzer
│
├── backend
│   ├── main.py
│   ├── credit_risk_model.pkl
│   ├── scaler.pkl
│   └── requirements.txt
│
├── frontend
│   ├── src
│   ├── package.json
│   ├── vite.config.js
│   └── ...
│
└── README.md
```

---

## 📊 Input Parameters

| Feature          | Description                            |
| ---------------- | -------------------------------------- |
| Age              | Applicant's age                        |
| Annual Income    | Annual income (USD)                    |
| Loan Amount      | Requested loan amount                  |
| Credit Score     | Credit score (300–850)                 |
| Employment Years | Years of employment                    |
| Education Level  | High School, Bachelor's, Master's, PhD |
| Housing Status   | Rent, Mortgage, Own                    |

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/Vinayagasundaram/Loan-Risk-Analyzer.git

cd Loan-Risk-Analyzer
```

---

### Backend Setup

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

# Linux / macOS
source venv/bin/activate

pip install -r requirements.txt

python main.py
```

Backend runs on:

```text
http://localhost:8000
```

---

### Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

---

## 🔗 API Endpoint

### POST `/predict`

Example Request

```json
{
  "age": 35,
  "income": 75000,
  "loan_amount": 25000,
  "credit_score": 720,
  "employment_years": 8,
  "education_level": 1,
  "housing_status": 2
}
```

Example Response

```json
{
  "prediction": 0,
  "probability": 0.15,
  "risk_level": "Low Risk",
  "status": "Approved"
}
```

---

## 🚀 Future Improvements

* Support multiple machine learning models
* User authentication
* Prediction history
* Admin dashboard
* Model retraining pipeline
* Cloud deployment
* Explainable AI (SHAP/LIME)
* Loan analytics dashboard

---

## 📷 Screenshots

Add screenshots of:

* Home Page
* Prediction Form
* Risk Prediction Result
* Responsive Mobile View
