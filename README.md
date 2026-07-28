<p align="center">
  <img src="frontend/public/favicon.ico" alt="NetSentry AI" width="64" />
</p>

<h1 align="center">NetSentry AI</h1>

<p align="center">
  <strong>Explainable AI-Powered Network Intrusion Detection System</strong>
</p>

<p align="center">
  <em>Detect. Explain. Predict.</em>
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#getting-started">Getting Started</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#license">License</a>
</p>

---

## Overview

NetSentry AI is an enterprise-grade network intrusion detection system that combines **sub-millisecond XGBoost classification**, **SHAP causal explainability**, and **Prophet time-series forecasting** into a unified, local-first security platform.

Unlike traditional black-box IDS solutions, every alert includes a mathematical causal breakdown — showing exactly *which* network features triggered the classification and *why*.

## Features

- **Real-Time Threat Detection** — XGBoost v2.4 classifies network flows across 15 CICIDS2017 attack categories in 0.12ms
- **Explainable AI** — SHAP TreeExplainer provides exact Shapley value attribution for every alert
- **Traffic Forecasting** — Prophet-ARIMA hybrid model predicts traffic 60 periods ahead with 95% confidence bands
- **Interactive Topology** — WebGL network mesh with 16-zone visualization and live packet animation
- **Attack Simulation** — Built-in DDoS, Brute-Force, and PortScan simulation engine
- **Dynamic Theme** — Route-aware background that shifts color based on the active section
- **Multi-Page Architecture** — Enterprise-grade Next.js 15 App Router with smooth page transitions

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 15, React 19, TypeScript, Tailwind CSS |
| **3D & Viz** | React Three Fiber, Three.js, Plotly.js, D3.js |
| **Animation** | Framer Motion, anime.js |
| **State** | Zustand, React Query |
| **Backend** | FastAPI, Python 3.11+ |
| **ML** | XGBoost v2.4, SHAP, Prophet |
| **Dataset** | CICIDS2017 (Canadian Institute for Cybersecurity) |

## Getting Started

### Prerequisites

- Node.js 18+
- Python 3.11+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/krishmittal2305/NetSentry-AI.git
cd NetSentry-AI

# Install frontend dependencies
cd frontend
npm install

# Start development server
npm run dev
```

### Backend (Optional)

```bash
# From project root
pip install -r requirements.txt
uvicorn netsentry.api.main:app --reload
```

> **Note:** The frontend includes a simulation engine that generates realistic CICIDS2017 telemetry when the backend is offline. You can explore all features without starting the backend.

## Architecture

```
NetSentry-AI/
├── frontend/                 # Next.js 15 App Router
│   ├── src/
│   │   ├── app/              # Route pages
│   │   │   ├── page.tsx      # Home
│   │   │   ├── platform/     # Architecture deep-dive
│   │   │   ├── soc-demo/     # Interactive SOC control center
│   │   │   ├── analytics/    # AI diagnostics & SHAP
│   │   │   ├── documentation/# API reference & guides
│   │   │   └── about/        # Vision & roadmap
│   │   ├── components/
│   │   │   ├── background/   # Dynamic grid & canvas engine
│   │   │   ├── layout/       # Navbar & footer
│   │   │   ├── narrative/    # Section components (01-11)
│   │   │   ├── ui/           # Design system primitives
│   │   │   └── global/       # Error boundary, loading states
│   │   ├── api/              # React Query hooks
│   │   ├── stores/           # Zustand state management
│   │   ├── tokens/           # Design tokens
│   │   └── mock/             # Simulation data generators
│   └── tailwind.config.ts
├── netsentry/                # Python backend
│   ├── api/                  # FastAPI routes
│   ├── models/               # XGBoost, SHAP, Prophet
│   └── preprocessing/        # Feature engineering
└── README.md
```

### Page Routes

| Route | Description |
|-------|-------------|
| `/` | Home — Hero, problem statement, architecture preview, CTA |
| `/platform` | Technical deep-dive into all 6 pipeline subsystems |
| `/soc-demo` | Interactive attack simulator, topology mesh, live threat feed |
| `/analytics` | SHAP explainability studio, Prophet forecasting, model diagnostics |
| `/documentation` | API reference, deployment guide, system architecture |
| `/about` | Vision, design philosophy, product roadmap |

## Key Design Decisions

- **Local-First**: All inference runs on-premise. No network headers leave the SOC perimeter.
- **Explainability**: Every alert includes SHAP causal attribution — no black-box ambiguity.
- **Performance**: Sub-millisecond classification with zero cloud dependencies.
- **Dynamic Theme**: Background grid shifts color per route (cyan → red → purple → emerald).

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE) for details.

---

<p align="center">
  Built with ❤️ for enterprise Security Operations Centers
</p>
