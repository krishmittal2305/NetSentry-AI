"use client";

import React from "react";
import { ErrorBoundary } from "@/components/global/error-boundary";
import { GlassCard } from "@/components/ui/glass-card";

const API_ENDPOINTS = [
  {
    method: "GET",
    path: "/api/v1/health",
    desc: "Returns operational status, active mode (SIMULATION/PRODUCTION), and model version.",
    methodColor: "bg-sky-500/15 text-sky-400",
  },
  {
    method: "POST",
    path: "/api/v1/predict",
    desc: "Accepts a 78-feature flow vector and returns XGBoost classification with SHAP waterfall values.",
    methodColor: "bg-emerald-500/15 text-emerald-400",
  },
  {
    method: "GET",
    path: "/api/v1/forecast",
    desc: "Retrieves 60-period Prophet ARIMA projection with yhat, yhat_lower, and yhat_upper values.",
    methodColor: "bg-sky-500/15 text-sky-400",
  },
  {
    method: "GET",
    path: "/api/v1/threats",
    desc: "Returns the latest batch of classified threat alerts with confidence scores and SHAP summaries.",
    methodColor: "bg-sky-500/15 text-sky-400",
  },
];

export default function DocumentationPage() {
  return (
    <ErrorBoundary>
      <div className="w-full pb-24">
        <div className="pt-16 pb-12 px-6 max-w-4xl mx-auto w-full text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/25 text-xs font-medium text-sky-400">
            Developer Resources
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight text-white leading-[1.1]">
            <span className="text-gradient">Documentation</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Integration guides, API references, and deployment instructions
            for NetSentry AI.
          </p>
        </div>

        <div className="network-divider max-w-xl mx-auto mb-12" />

        <div className="max-w-3xl mx-auto px-6 space-y-8">
          {/* System Overview */}
          <GlassCard variant="default" className="p-8 md:p-10 space-y-6">
            <h2 className="text-2xl font-display font-bold text-white">
              System Architecture
            </h2>
            <p className="text-slate-300 leading-relaxed">
              NetSentry AI operates on a sub-millisecond data pipeline designed to
              ingest, process, and classify network packets in real-time. The system
              combines eBPF kernel-level packet capture with XGBoost gradient-boosted
              classification and SHAP explainability.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
                  Backend
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-400">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                    FastAPI (ASGI REST)
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    XGBoost v2.4
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    SHAP TreeExplainer
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                    Prophet Forecasting
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-slate-200 uppercase tracking-wider">
                  Frontend
                </h3>
                <ul className="space-y-1.5 text-sm text-slate-400">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-white" />
                    Next.js 15 App Router
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                    React 19 & Tailwind CSS
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    React Three Fiber
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    Plotly.js & D3.js
                  </li>
                </ul>
              </div>
            </div>
          </GlassCard>

          {/* API Reference */}
          <GlassCard variant="default" className="p-8 md:p-10 space-y-6">
            <h2 className="text-2xl font-display font-bold text-white">
              REST API Reference
            </h2>
            <div className="space-y-4">
              {API_ENDPOINTS.map((ep) => (
                <div
                  key={ep.path}
                  className="p-4 bg-slate-950/50 rounded-xl border border-slate-800/50 space-y-2"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold ${ep.methodColor}`}
                    >
                      {ep.method}
                    </span>
                    <code className="text-sm text-slate-200 font-mono">
                      {ep.path}
                    </code>
                  </div>
                  <p className="text-sm text-slate-400">{ep.desc}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Deployment */}
          <GlassCard variant="default" className="p-8 md:p-10 space-y-6">
            <h2 className="text-2xl font-display font-bold text-white">
              Local Deployment
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Start both the FastAPI backend and Next.js frontend for local
              development and testing.
            </p>
            <div className="bg-slate-950 p-5 rounded-xl font-mono text-sm text-slate-300 border border-slate-800/50 space-y-1 leading-relaxed">
              <div className="text-slate-600"># Clone & install</div>
              <div>git clone https://github.com/krishmittal2305/NetSentry-AI.git</div>
              <div>cd NetSentry-AI</div>
              <div className="mt-3 text-slate-600"># Start backend</div>
              <div>pip install -r requirements.txt</div>
              <div>uvicorn netsentry.api.main:app --reload</div>
              <div className="mt-3 text-slate-600"># Start frontend</div>
              <div>cd frontend && npm install</div>
              <div>npm run dev</div>
            </div>
          </GlassCard>
        </div>
      </div>
    </ErrorBoundary>
  );
}
