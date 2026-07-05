# 🛡️ NetSentry AI

**Real-Time Network Threat & Performance Intelligence Platform**

A full-stack ML-powered platform that detects network intrusions, explains predictions with SHAP, and forecasts traffic trends — all through a stunning interactive dashboard.

![Python](https://img.shields.io/badge/Python-3.10+-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-0.109+-009688?logo=fastapi&logoColor=white)
![Streamlit](https://img.shields.io/badge/Streamlit-1.30+-FF4B4B?logo=streamlit&logoColor=white)
![XGBoost](https://img.shields.io/badge/XGBoost-2.0+-337AB7)
![SHAP](https://img.shields.io/badge/SHAP-Explainability-purple)

---

## 🎯 What It Does

| Capability | Description |
|---|---|
| **Threat Detection** | XGBoost classifier trained on CICIDS2017 to identify DDoS, PortScan, DoS, Brute Force, Botnet, and Web Attacks |
| **Explainability** | SHAP-powered explanations for every prediction — top contributing features + natural language summaries |
| **Traffic Forecasting** | Prophet time-series model predicting flow counts with confidence intervals |
| **Live Simulation** | Scapy-based flow simulator generating realistic synthetic traffic for real-time demos |
| **REST API** | FastAPI backend with endpoints for prediction, batch inference, metrics, and forecasting |
| **Dashboard** | Streamlit app with live threat feed, forecast charts, model metrics, and SHAP drill-downs |

---

## 🚀 Quick Start (5 minutes)

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/netsentry-ai.git
cd netsentry-ai

# Create a virtual environment
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS/Linux

# Install dependencies
pip install -r requirements.txt
```

### 2. Download Dataset

```bash
# Download CICIDS2017 (~1.2 GB) — or NSL-KDD (~5 MB) for quick testing
python data/download_data.py --dataset nsl-kdd
python data/download_data.py --dataset cicids2017   # optional, larger
```

### 3. Train the Model

```bash
# Clean data → select features → train XGBoost → compute SHAP
python -m netsentry.preprocessing.cleaner
# Then run the training notebook or script (see notebooks/)
```

### 4. Start the API

```bash
uvicorn netsentry.api.main:app --host 127.0.0.1 --port 8000 --reload
# API docs at http://127.0.0.1:8000/docs
```

### 5. Start the Dashboard

```bash
streamlit run dashboard/app.py
# Dashboard at http://localhost:8501
```

### 6. Start the Simulator

```bash
# Stream synthetic flows to the API (separate terminal)
python -m netsentry.simulator.flow_generator --mode stream --batch-size 10 --interval 1
```

---

## 📁 Project Structure

```
NetSentry AI/
├── requirements.txt           # All dependencies
├── data/
│   ├── download_data.py       # Dataset fetcher
│   ├── raw/                   # Original CSVs (gitignored)
│   └── processed/             # Cleaned parquet files
├── netsentry/                 # Main Python package
│   ├── config.py              # Central configuration
│   ├── preprocessing/         # Data cleaning & feature selection
│   │   ├── cleaner.py
│   │   ├── feature_selector.py
│   │   └── pipeline.py
│   ├── models/                # ML models
│   │   ├── classifier.py      # XGBoost / LightGBM
│   │   ├── explainer.py       # SHAP wrapper
│   │   └── forecaster.py      # Prophet
│   ├── api/                   # FastAPI backend
│   │   ├── main.py
│   │   ├── schemas.py
│   │   └── routes/
│   └── simulator/             # Traffic simulation
│       └── flow_generator.py
├── dashboard/                 # Streamlit frontend
│   ├── app.py
│   ├── pages/
│   └── components/
├── models/                    # Serialized model artifacts
└── tests/                     # Test suite
```

---

## 🧪 Running Tests

```bash
pytest tests/ -v
```

---

## 📊 Datasets

| Dataset | Size | Purpose |
|---|---|---|
| **CICIDS2017** | ~2.8M flows | Primary training data — 15 attack types |
| **NSL-KDD** | ~150K records | Lightweight benchmark & fast prototyping |

---

## 🔧 API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/health` | GET | System health & component status |
| `/metrics` | GET | Model evaluation metrics |
| `/predict` | POST | Single-flow classification + SHAP |
| `/predict/batch` | POST | Batch classification |
| `/predict/recent` | GET | Recent threat events (feed) |
| `/forecast` | GET | Traffic forecast |
| `/forecast/refresh` | POST | Retrain forecaster on live data |

---

## 🛠️ Tech Stack

**Backend:** Python 3.10+ · FastAPI · Uvicorn  
**ML:** XGBoost · LightGBM · SHAP · Prophet  
**Data:** pandas · NumPy · scikit-learn · imbalanced-learn  
**Frontend:** Streamlit · Plotly  
**Networking:** Scapy  

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.
