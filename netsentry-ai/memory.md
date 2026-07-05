# Memory

## Project Summary
NetSentry AI is a Real-Time Network Threat & Performance Intelligence Platform designed for Security Operations Centers (SOC). It ingests network flow data to detect malicious traffic, explains predictions using SHAP, and forecasts future network volumes to proactively alert on anomalies. The entire system is built to run locally without cloud dependencies.

## Completed Work
- Repo structure initialized
- Project tracking (memory and plan) initialized
- Phase 3: Dataset Acquisition & Exploratory Data Analysis (Notebooks created for NSL-KDD & CICIDS2017)
- Phase 4: Data Preprocessing & Feature Engineering (Data mapped to 5 classes, scaled, and one-hot encoded; output saved to parquet)

## Pending Work
- Phase 5: Baseline Classification Model Training
- Phase 6: Advanced Model Tuning & Explainability (SHAP)
- Phase 7: Time-Series Forecasting Model Training
- Phase 8: Backend API Implementation (FastAPI)
- Phase 9: Architecture & System Design Documentation
- Phase 10: Frontend Dashboard Implementation (Streamlit)
- Phase 11: Real-Time Network Flow Simulator Implementation
- Phase 12: End-to-End System Integration & Testing
- Phase 13: UI Polish & Enhancements
- Phase 14: Final Documentation & Project Handoff

## Key Decisions
- **Stack:** FastAPI (backend) + Streamlit (frontend).
- **Infrastructure:** No Docker, no cloud required. Everything runs locally.
- **Datasets:** CICIDS2017, NSL-KDD, and UNSW-NB15 will be utilized.
- **ML Classification:** XGBoost / LightGBM.
- **ML Forecasting:** LSTM / Prophet.

## Bugs Found & Fixed
| Date | Bug | Root Cause | Fix |
|---|---|---|---|
| | | | |

## Dataset Choices
*TBD until Phase 3 confirms exact files.*

## Model Choices
*TBD until Phase 5/6.*

## Architecture Decisions
*Note: A full system_design.md will be created in Phase 9.*

## Future Improvements
- (Empty)
