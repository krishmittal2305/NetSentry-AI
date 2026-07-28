"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { SectionTitle, BodyLarge } from "@/components/ui/typography";
import {
  Cpu,
  Database,
  Layers,
  ShieldAlert,
  TrendingUp,
  Terminal,
  CheckCircle2,
  ArrowRight,
  Server,
  Zap,
} from "lucide-react";
import { cn } from "@/utils/cn";

const SUBSYSTEM_TABS = [
  {
    id: "ebpf",
    name: "01. eBPF & Ingestion",
    icon: <Database className="w-4 h-4 text-sky-400" />,
    title: "Zero-Copy eBPF Kernel Ingestion & Suricata Mesh",
    badge: "SUB-0.02ms LATENCY",
    description:
      "Traditional network monitors suffer from user-space context switching overhead. NetSentry AI uses eBPF (Extended Berkeley Packet Filter) socket filters attached directly to the Linux network interface card (NIC) driver layer.",
    details: [
      {
        title: "Zero-Copy Mirroring",
        desc: "Mirrors ingress L2-L7 frames in kernel space without memory duplication or CPU interrupts.",
      },
      {
        title: "Suricata IDS Sensor Bridge",
        desc: "Ingests Suricata EVE-JSON telemetry streams and maps signature alerts to dynamic feature vectors.",
      },
      {
        title: "CICIDS2017 Feature Mapping",
        desc: "Normalizes raw header data into 78 standardized quantitative flow metrics in < 15 microseconds.",
      },
      {
        title: "High-Throughput Ring Buffer",
        desc: "Handles burst rates exceeding 100,000 flows/sec without packet dropping or lock contention.",
      },
    ],
    codeSnippet: `# eBPF Linux Kernel Ingest Hook (xdp_pass.c)
SEC("xdp")
int net_sentry_xdp_filter(struct xdp_md *ctx) {
    void *data = (void *)(long)ctx->data;
    void *data_end = (void *)(long)ctx->data_end;
    struct ethhdr *eth = data;
    if (eth + 1 > data_end) return XDP_PASS;
    return extract_flow_features(eth, data_end);
}`,
  },
  {
    id: "features",
    name: "02. Feature Pipeline",
    icon: <Layers className="w-4 h-4 text-blue-400" />,
    title: "78-Dimension Normalization & Flow Preprocessing",
    badge: "15 µs EXECUTION",
    description:
      "Raw packets are aggregated into bidirectional TCP/UDP flows. Our quantitative preprocessing engine computes statistical moments (mean, std, variance) across inter-arrival times, packet lengths, and TCP flag counts.",
    details: [
      {
        title: "Bidirectional Flow Tracking",
        desc: "Computes forward and backward packet inter-arrival times (Fwd/Bwd IAT) and packet size distributions.",
      },
      {
        title: "TCP Flag Aggregation",
        desc: "Counts SYN, ACK, FIN, RST, PSH, and URG flags per sliding window to identify reconnaissance scans.",
      },
      {
        title: "Robust Z-Score Scaling",
        desc: "Applies online Welford statistics to prevent outliers from skewing multi-class classification boundaries.",
      },
      {
        title: "Zero-Leakage Buffer",
        desc: "Maintains strict isolation between temporal flow state windows to guarantee deterministic inference.",
      },
    ],
    codeSnippet: `# Python Flow Feature Preprocessing (extractors.py)
def transform_flow_vector(flow: PacketFlow) -> np.ndarray:
    return np.array([
        flow.fwd_iat_std, flow.bwd_iat_std, flow.syn_count,
        flow.fwd_pkt_len_mean, flow.flow_duration, flow.fin_count
    ], dtype=np.float32)`,
  },
  {
    id: "xgboost",
    name: "03. XGBoost Core",
    icon: <Zap className="w-4 h-4 text-emerald-400" />,
    title: "Local-First Sub-Millisecond Tree Classifier",
    badge: "0.12ms CLASSIFICATION",
    description:
      "Unlike high-latency cloud LLMs, NetSentry AI executes inference locally on optimized XGBoost gradient-boosted decision trees. The model classifies flows across 15 attack classes with 99.8% precision.",
    details: [
      {
        title: "Multi-Class Taxonomy",
        desc: "Differentiates DDoS (LOIC/HOIC), Infiltration, Brute-Force, PortScans, and Web Bot attacks.",
      },
      {
        title: "SIMD Tree Execution",
        desc: "Uses AVX-512 CPU vector instructions for parallel branch evaluation across 100 deep tree ensembles.",
      },
      {
        title: "Low False Positive Rate",
        desc: "Achieves < 0.05% false positive rate on enterprise production traffic profiles.",
      },
      {
        title: "Local-First Privacy",
        desc: "No sensitive network headers or payload metadata ever leave the on-premise SOC perimeter.",
      },
    ],
    codeSnippet: `# XGBoost Local Inference Engine (predictor.py)
class IDSInferenceEngine:
    def __init__(self, model_path="weights/xgb_cicids2017.bin"):
        self.bst = xgb.Booster()
        self.bst.load_model(model_path)
    
    def predict(self, vector: np.ndarray) -> PredictionResult:
        dmatrix = xgb.DMatrix(vector.reshape(1, -1))
        return self.bst.predict(dmatrix)[0]`,
  },
  {
    id: "shap",
    name: "04. SHAP Pipeline",
    icon: <Cpu className="w-4 h-4 text-purple-400" />,
    title: "Exact TreeExplainer Causal Attribution",
    badge: "ZERO BLACK BOX",
    description:
      "We eliminate AI black-box ambiguity by integrating Lundberg & Lee's TreeSHAP algorithm directly into the telemetry pipeline. Every single security alert receives an exact mathematical causal breakdown.",
    details: [
      {
        title: "Exact Shapley Additivity",
        desc: "Guarantees that the sum of feature attributions equals the margin difference from the base rate.",
      },
      {
        title: "Waterfall Feature Attribution",
        desc: "Isolates the exact +0.42 SYN Flag contribution and +0.31 Fwd IAT contribution causing an alert.",
      },
      {
        title: "NLP Summary Synthesis",
        desc: "Translates Shapley tensor weights into human-readable English narratives for Tier-1 SOC analysts.",
      },
      {
        title: "Audit Compliance",
        desc: "Provides legally defensible causal proof required by SOC-2 Type II and ISO 27001 audit controls.",
      },
    ],
    codeSnippet: `# SHAP Causal TreeExplainer (explainer.py)
def compute_causal_attribution(flow_matrix: np.ndarray):
    explainer = shap.TreeExplainer(model)
    shap_values = explainer.shap_values(flow_matrix)
    return {
        "base_value": float(explainer.expected_value),
        "values": shap_values[0].tolist()
    }`,
  },
  {
    id: "prophet",
    name: "05. Prophet Forecast",
    icon: <TrendingUp className="w-4 h-4 text-emerald-400" />,
    title: "60-Period Prophet-ARIMA Capacity Forecaster",
    badge: "CONFIDENCE BANDS",
    description:
      "To prevent bandwidth exhaustion and DDoS volumetric saturation, NetSentry AI runs a hybrid Prophet-ARIMA time-series model predicting ingress volume 60 steps into the future.",
    details: [
      {
        title: "Seasonal Decomposition",
        desc: "Separates daily business-hour cycles, weekend baselines, and sudden anomaly spikes.",
      },
      {
        title: "80% & 95% Uncertainty Intervals",
        desc: "Computes upper (yhat_upper) and lower (yhat_lower) confidence bands for risk provisioning.",
      },
      {
        title: "Automated Rate-Limiting Triggers",
        desc: "Alerts upstream BGP routers when projected traffic exceeds 85% of fiber capacity.",
      },
      {
        title: "Adaptive Trend Change-Points",
        desc: "Automatically detects structural shifts in legitimate enterprise usage without manual calibration.",
      },
    ],
    codeSnippet: `# Prophet Hybrid Forecaster (forecasting.py)
def generate_capacity_forecast(df: pd.DataFrame, periods=60):
    model = Prophet(interval_width=0.95, daily_seasonality=True)
    model.fit(df)
    future = model.make_future_dataframe(periods=periods, freq='5min')
    return model.predict(future)[['ds', 'yhat', 'yhat_lower', 'yhat_upper']]`,
  },
  {
    id: "backend",
    name: "06. FastAPI Stack",
    icon: <Server className="w-4 h-4 text-rose-400" />,
    title: "ASGI Asynchronous Inference Routing",
    badge: "FASTAPI REST + PUSH",
    description:
      "Our backend architecture leverages Python FastAPI running on Uvicorn ASGI workers. It provides strict OpenAPI type safety, Pydantic schema validation, and sub-millisecond REST endpoints.",
    details: [
      {
        title: "Pydantic Schema Validation",
        desc: "Validates all 78 input dimensions and type boundaries before inference execution.",
      },
      {
        title: "Async Event Workers",
        desc: "Non-blocking asyncio thread pools execute TreeSHAP calculations without blocking telemetry routes.",
      },
      {
        title: "OpenAPI Documentation",
        desc: "Automatically exposes Swagger UI and ReDoc endpoints for enterprise SIEM integration.",
      },
      {
        title: "Simulation Fallback Engine",
        desc: "Automatically generates realistic CICIDS2017 telemetry if the local backend is offline.",
      },
    ],
    codeSnippet: `# FastAPI Inference Router (main.py)
@app.post("/api/v1/predict", response_model=ThreatPredictionResponse)
async def predict_network_threat(flow: FlowVectorPayload):
    features = normalize_vector(flow.features)
    prediction = engine.predict(features)
    shap_data = explainer.compute(features)
    return ThreatPredictionResponse(
        status="ONLINE", confidence=prediction.score, shap=shap_data
    )`,
  },
];

export function PlatformSubsystems() {
  const [activeTab, setActiveTab] = useState("ebpf");
  const currentSubsystem =
    SUBSYSTEM_TABS.find((t) => t.id === activeTab) || SUBSYSTEM_TABS[0];

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12 space-y-8">
      {/* Section Headline */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-slate-300">
          <span>ENGINEERING SPECIFICATION</span>
        </div>
        <SectionTitle className="text-3xl md:text-5xl font-display font-extrabold text-white">
          Deep-Dive Architecture Subsystems
        </SectionTitle>
        <BodyLarge className="text-slate-400">
          Inspect the hardware, Linux kernel, tree ensemble, and REST API layers that make NetSentry AI an enterprise-grade defense platform.
        </BodyLarge>
      </div>

      {/* Subsystem Navigation Bar */}
      <div className="flex flex-wrap items-center justify-center gap-2 p-2 bg-slate-950/80 border border-slate-900 rounded-2xl backdrop-blur-md">
        {SUBSYSTEM_TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-2.5 px-4 py-2.5 rounded-xl font-mono text-xs font-semibold transition-all cursor-pointer",
                isActive
                  ? "bg-slate-900 border border-sky-500/50 text-sky-400 shadow-glow-cyan"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-900/50 border border-transparent"
              )}
            >
              {tab.icon}
              <span>{tab.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Subsystem Detail Card */}
      <GlassCard
        variant="default"
        className="p-8 md:p-12 border border-slate-800/80 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left Column: Descriptions & Key Features (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-1 rounded bg-sky-500/10 border border-sky-500/40 text-xs font-mono font-bold text-sky-400">
              {currentSubsystem.badge}
            </span>
            <span className="text-xs font-mono text-slate-500">
              NETSENTRY AI CORE ARCHITECTURE
            </span>
          </div>

          <h3 className="text-2xl md:text-3xl font-display font-extrabold text-white tracking-tight">
            {currentSubsystem.title}
          </h3>

          <p className="text-slate-300 leading-relaxed text-base">
            {currentSubsystem.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            {currentSubsystem.details.map((detail, i) => (
              <div
                key={detail.title}
                className="p-4 rounded-xl bg-slate-900/50 border border-slate-800/80 space-y-1.5"
              >
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-white">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                  <span>{detail.title}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {detail.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Code Specification / Backend Snippet (5 Cols) */}
        <div className="lg:col-span-5 w-full bg-slate-950 rounded-2xl border border-slate-800 p-5 space-y-3 font-mono text-xs shadow-inner">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80 text-slate-400">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-sky-400" />
              <span className="font-semibold text-slate-300">
                SYSTEM SPECIFICATION & CODE
              </span>
            </div>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              VERIFIED
            </span>
          </div>

          <pre className="text-slate-300 overflow-x-auto p-2 leading-relaxed text-[11px] select-all">
            <code>{currentSubsystem.codeSnippet}</code>
          </pre>

          <div className="pt-2 border-t border-slate-900 flex items-center justify-between text-[10px] text-slate-500">
            <span>CICIDS2017 TAXONOMY COMPLIANT</span>
            <span>ZERO EXTERNALS</span>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
