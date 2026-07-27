# 🛡️ NetSentry AI

**Enterprise Explainable AI for Network Intrusion Detection**

NetSentry AI is a full-stack ML-powered platform that detects network intrusions in sub-milliseconds, explains predictions causally using SHAP, and forecasts traffic trends — all orchestrated through a stunning, interactive, 60-FPS Next.js enterprise control center.

[![Next.js 15](https://img.shields.io/badge/Next.js-15-black?logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Python 3.10+](https://img.shields.io/badge/Python-3.10+-3776AB?logo=python&logoColor=white)](https://python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.109+-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![XGBoost](https://img.shields.io/badge/XGBoost-2.4+-337AB7)](https://xgboost.readthedocs.io/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?logo=three.js)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)

---

## 🎯 Architecture Overview

NetSentry AI bridges the gap between raw packet telemetry and human-in-the-loop SOC analyst decisions.

| Capability | Engineering Architecture |
|---|---|
| **Threat Detection** | XGBoost v2.4 classifier trained on the CICIDS2017 taxonomy (DDoS, PortScan, Botnet, Web Attacks). Sub-millisecond DPI. |
| **Explainability** | SHAP TreeExplainer rendering exact causal feature attribution and NLP threat summaries. Zero black-box ambiguity. |
| **Traffic Forecasting** | Prophet-ARIMA hybrid time-series model predicting ingress flow counts with upper/lower bounds. |
| **Attack Simulator** | Live adversarial stress testing engine injecting synthetic DDoS and C2 beacons into the mesh. |
| **Inference Backend** | High-throughput FastAPI REST API with endpoints for batch prediction, metrics, and caching. |
| **Enterprise Frontend** | Next.js 15 App Router, React 19, Tailwind CSS, Zustand, React Query, Three.js / R3F, Plotly. |

---

## 🚀 Quick Start (Local Deployment)

### 1. Clone & Configure
```bash
git clone https://github.com/YOUR_USERNAME/netsentry-ai.git
cd netsentry-ai

# Create the environment configuration
cp .env.example .env
```

### 2. Frontend Development (Next.js 15)
The enterprise control center is housed in the `frontend/` directory.

```bash
cd frontend

# Install Node.js dependencies
npm install

# Start the Next.js development server
npm run dev
# Dashboard running at http://localhost:3000
```

### 3. Backend Inference Server (Python / FastAPI)
The Python backend handles the XGBoost inference and SHAP generation.

```bash
# Return to the root directory
cd ..

# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate  # macOS/Linux
# venv\Scripts\activate   # Windows

# Install Python dependencies
pip install -r requirements.txt

# Start the FastAPI server
uvicorn netsentry.api.main:app --host 127.0.0.1 --port 8000 --reload
# API documentation available at http://127.0.0.1:8000/docs
```

> **Note:** If the backend is unavailable, the Next.js frontend is designed to automatically fail over to `SIMULATION_MODE`, utilizing deterministic offline datasets so the dashboard never breaks during demonstrations.

---

## 📁 Project Structure

```
NetSentry AI/
├── .env.example               # Environment variables template
├── requirements.txt           # Python backend dependencies
├── frontend/                  # Next.js 15 Enterprise Control Center
│   ├── src/app/               # App Router & Layouts
│   ├── src/api/               # React Query Hooks & Axios Client
│   ├── src/components/        # Atomic UI & Narrative Sections
│   │   ├── background/        # Three.js 60FPS Render Engines
│   │   ├── global/            # Error Boundaries & Health Badges
│   │   ├── layout/            # Navigation & Footer
│   │   ├── narrative/         # The 11 Keynote Sections
│   │   └── ui/                # Tailwind / Radix Primitives
│   └── src/stores/            # Zustand State Management
├── netsentry/                 # Python Backend Package
│   ├── api/                   # FastAPI Endpoints
│   ├── models/                # XGBoost, SHAP, Prophet logic
│   └── preprocessing/         # CICIDS2017 Data pipelines
├── data/                      # Dataset ingestion scripts
└── models/                    # Serialized .pkl/.joblib artifacts
```

---

## 🧪 Production Readiness & Optimizations

NetSentry AI has undergone a rigorous performance and architectural audit:
- **Code Splitting:** Heavy sections (Three.js WebGL canvases, Plotly instances) use `next/dynamic` for optimal SSR.
- **Intersection Observers:** `requestAnimationFrame` loops completely pause when off-screen to preserve battery life and CPU.
- **Accessibility:** Global focus-visible rings, ARIA labels, and semantic HTML ensure enterprise compliance.
- **Resilience:** Features global React Error Boundaries and custom API retry logic with exponential backoff.

---

## 🔧 API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/api/v1/health` | GET | Connection state, mode, and uptime. |
| `/api/v1/predict` | POST | Single-flow XGBoost classification + SHAP attribution. |
| `/api/v1/predict/batch` | POST | High-throughput batch inference pipeline. |
| `/api/v1/predict/recent` | GET | Retrieve live threat feed events. |
| `/api/v1/forecast` | GET | 60-period Prophet capacity forecast. |

---

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details. Built for Enterprise Security Operations Centers.
