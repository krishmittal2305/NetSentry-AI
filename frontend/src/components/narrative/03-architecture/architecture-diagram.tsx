"use client";

import React from "react";
import {
  Radio,
  Server,
  Filter,
  Cpu,
  HelpCircle,
  TrendingUp,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { type ArchitectureNode } from "@/types";

export const ARCHITECTURE_NODES: ArchitectureNode[] = [
  {
    id: "SIMULATOR",
    label: "01. Flow Simulator",
    subtitle: "Scapy Synthetic Generator",
    category: "INGRESS",
    purpose:
      "Generates continuous synthetic network telemetry simulating both benign HTTPS/DNS traffic and CICIDS2017 multi-vector attack profiles.",
    technology: "Scapy / Python AsyncIO Generator",
    responsibilities: [
      "Simulates 8 CICIDS2017 attack families",
      "Outputs raw PCAP headers & statistical flow metrics",
      "Supports live streaming and batch replay modes",
    ],
    dataFlowIn: "Raw Network Interfaces (eth0 / lo)",
    dataFlowOut: "JSON Stream -> http://127.0.0.1:8000/predict/batch",
    latencyMs: 0.05,
  },
  {
    id: "FASTAPI_INGRESS",
    label: "02. FastAPI Ingress",
    subtitle: "ASGI Asynchronous Gateway",
    category: "FASTAPI",
    purpose:
      "Stateless high-concurrency ingestion gateway that validates incoming PCAP flow payloads and manages in-memory model lifespans.",
    technology: "Python FastAPI / Uvicorn / Pydantic v2",
    responsibilities: [
      "Pydantic strict schema validation",
      "Asynchronous request batching (10,000 TPS capacity)",
      "Lifespan context manager for zero-copy model loading",
    ],
    dataFlowIn: "HTTP POST /predict/batch (JSON Array)",
    dataFlowOut: "Validated Pydantic DTO -> Preprocessor Pipeline",
    latencyMs: 0.12,
  },
  {
    id: "PREPROCESSING",
    label: "03. Data Preprocessing",
    subtitle: "scikit-learn Transformer",
    category: "PREPROCESSOR",
    purpose:
      "Cleans raw packet features, replaces NaN/Infinity vectors, clips outlier variance, and applies inverse frequency sample weighting.",
    technology: "scikit-learn Pipeline / NumPy / Joblib",
    responsibilities: [
      "InfReplacer & FeatureClipper custom transformers",
      "Zero-variance & high-correlation column pruning (|r| > 0.95)",
      "Class-weight inverse frequency balancing",
    ],
    dataFlowIn: "78 Raw CICIDS2017 Features",
    dataFlowOut: "42 Normalized Float32 Feature Vectors",
    latencyMs: 0.18,
  },
  {
    id: "XGBOOST_ML",
    label: "04. ML Classification Engine",
    subtitle: "XGBoost / LightGBM Multi-Class",
    category: "ML_ENGINE",
    purpose:
      "Executes real-time multi-class classification across Benign and 7 attack categories with >99% empirical Macro-F1 accuracy.",
    technology: "XGBoost Classifier / LightGBM / Joblib Parquet",
    responsibilities: [
      "Sub-millisecond multi-class inference",
      "Severity scoring (CRITICAL, HIGH, MEDIUM, LOW)",
      "Confidence interval estimation",
    ],
    dataFlowIn: "42 Normalized Float32 Feature Vectors",
    dataFlowOut: "Predicted Attack Class + Probability Vector",
    latencyMs: 0.45,
  },
  {
    id: "SHAP_EXPLAINER",
    label: "05. SHAP Explainability",
    subtitle: "TreeExplainer Causal Studio",
    category: "SHAP",
    purpose:
      "Computes exact game-theoretic Shapley additive explanations in polynomial time to prove why any packet stream was flagged.",
    technology: "SHAP TreeExplainer (shap.TreeExplainer)",
    responsibilities: [
      "Exact Shapley value computation (phi_i)",
      "Top positive (attack) & negative (benign) feature attribution",
      "Automated natural language text synthesis for SOC analysts",
    ],
    dataFlowIn: "XGBoost Tree Weights + Sample Feature Vector",
    dataFlowOut: "SHAP Waterfall Vector (Base Value -> Output Probability)",
    latencyMs: 0.62,
  },
  {
    id: "PROPHET_FORECAST",
    label: "06. Prophet Forecasting",
    subtitle: "60-Period Capacity Horizon",
    category: "FORECAST",
    purpose:
      "Projects network flow volume 60 time periods (5 hours) into the future to predict bandwidth saturation before impact.",
    technology: "Facebook Prophet / Time-Series Binning",
    responsibilities: [
      "5-minute temporal bin aggregation",
      "Additive seasonality & trend projection (yhat)",
      "95% confidence interval estimation (yhat_lower to yhat_upper)",
    ],
    dataFlowIn: "Historical Ingress Flow Time Series (ds, y)",
    dataFlowOut: "60-Period Future Horizon + Saturation Alerts",
    latencyMs: 0.85,
  },
  {
    id: "SOC_DASHBOARD",
    label: "07. Enterprise SOC Dashboard",
    subtitle: "Next.js 15 Keynote Presentation",
    category: "SOC_DASHBOARD",
    purpose:
      "Presents real-time telemetry, SHAP explainability waterfall charts, 3D topology graphs, and interactive attack simulations.",
    technology: "Next.js 15 / React 19 / Three.js / D3.js / Plotly",
    responsibilities: [
      "60 FPS GPU-accelerated visualization rendering",
      "Interactive SOC command & DDoS attack simulation",
      "Empirical confusion matrix & Macro-F1 reporting",
    ],
    dataFlowIn: "Rest / JSON Events + Live Stream Telemetry",
    dataFlowOut: "Enterprise Security Action & Firewall Command",
    latencyMs: 0.1,
  },
];

const NODE_ICONS: Record<string, React.ReactNode> = {
  SIMULATOR: <Radio className="w-5 h-5 text-sky-400" />,
  FASTAPI_INGRESS: <Server className="w-5 h-5 text-blue-400" />,
  PREPROCESSING: <Filter className="w-5 h-5 text-cyan-400" />,
  XGBOOST_ML: <Cpu className="w-5 h-5 text-purple-400" />,
  SHAP_EXPLAINER: <HelpCircle className="w-5 h-5 text-pink-400" />,
  PROPHET_FORECAST: <TrendingUp className="w-5 h-5 text-emerald-400" />,
  SOC_DASHBOARD: <LayoutDashboard className="w-5 h-5 text-sky-300" />,
};

export interface ArchitectureDiagramProps {
  selectedNodeId: string;
  onSelectNode: (id: string) => void;
}

/**
 * Interactive React System Architecture diagram rendering the 7-stage NetSentry AI pipeline
 * with continuous SVG packet flow conduits, node breathing, hover ripple, and click-to-select.
 */
export function ArchitectureDiagram({
  selectedNodeId,
  onSelectNode,
}: ArchitectureDiagramProps) {
  return (
    <div className="relative w-full py-6">
      {/* Horizontal Flow Container */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-4 lg:gap-2">
        {ARCHITECTURE_NODES.map((node, index) => {
          const isSelected = selectedNodeId === node.id;
          const isLast = index === ARCHITECTURE_NODES.length - 1;

          return (
            <React.Fragment key={node.id}>
              {/* Interactive Node Card */}
              <button
                type="button"
                onClick={() => onSelectNode(node.id)}
                className={cn(
                  "group relative flex flex-col items-center text-center p-4 rounded-panel border transition-all duration-300 w-full lg:w-44 select-none focus:outline-none",
                  isSelected
                    ? "bg-slate-800/85 border-sky-400 shadow-glow-cyan -translate-y-1.5"
                    : "bg-slate-900/50 border-slate-800 hover:border-sky-400/50 hover:bg-slate-800/60 hover:-translate-y-1"
                )}
              >
                {/* Subtle top specular border */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/30 to-transparent pointer-events-none"
                />

                {/* Node Icon with breathing aura */}
                <div
                  className={cn(
                    "relative flex items-center justify-center w-11 h-11 rounded-full border mb-3 transition-transform duration-300 group-hover:scale-110",
                    isSelected
                      ? "bg-sky-500/20 border-sky-400 shadow-[0_0_15px_rgba(79,172,254,0.4)]"
                      : "bg-slate-800/80 border-slate-700"
                  )}
                >
                  {NODE_ICONS[node.id] || <Cpu className="w-5 h-5" />}
                  {isSelected && (
                    <span className="absolute inset-0 rounded-full border border-sky-400 animate-ping opacity-30" />
                  )}
                </div>

                {/* Node Typography */}
                <div className="text-xs font-mono font-bold text-white tracking-tight">
                  {node.label}
                </div>
                <div className="text-[11px] font-mono text-slate-400 mt-0.5 line-clamp-1">
                  {node.subtitle}
                </div>

                {/* Latency Pill */}
                <div className="mt-3 px-2 py-0.5 rounded-full bg-slate-950/80 border border-slate-800 text-[10px] font-mono text-sky-400">
                  ~{node.latencyMs} ms
                </div>
              </button>

              {/* Animated Connection Arrow & Packet Bead between nodes */}
              {!isLast && (
                <div className="flex items-center justify-center py-1 lg:py-0">
                  <div className="relative flex items-center justify-center w-6 lg:w-10">
                    {/* SVG conduit with traveling luminous bead */}
                    <div className="w-full h-0.5 bg-gradient-to-r from-sky-500/20 via-sky-400/40 to-sky-500/20 relative overflow-hidden">
                      <div className="absolute inset-y-0 w-3 bg-sky-400 shadow-[0_0_8px_#4facfe] animate-[shimmer_1.4s_infinite_linear]" />
                    </div>
                    <ArrowRight className="w-4 h-4 text-sky-400 shrink-0 ml-0.5 hidden lg:block" />
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
