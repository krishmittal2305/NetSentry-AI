"use client";

import React from "react";
import { ErrorBoundary } from "@/components/global/error-boundary";
import { GlassCard } from "@/components/ui/glass-card";

export default function DocumentationPage() {
  return (
    <ErrorBoundary>
      <div className="w-full pb-24">
        {/* Header padding to account for fixed navbar */}
        <div className="pt-32 px-6 max-w-4xl mx-auto w-full">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white mb-6">
            Technical <span className="text-sky-400">Documentation</span>
          </h1>
          <p className="text-lg text-slate-400 mb-12">
            Integration guides, API references, and system architectures for NetSentry AI.
          </p>

          <GlassCard variant="default" className="p-8 md:p-12 mb-8">
            <h2 className="text-2xl font-display font-bold text-white mb-4">1. System Workflow</h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              NetSentry AI operates on a sub-millisecond data pipeline designed to ingest, process, and classify network packets in real-time.
              The pipeline begins with `tshark` or PCAP files being ingested into our Python preprocessing engine, which normalizes 78 distinct features based on the CICIDS2017 taxonomy.
            </p>
            <h3 className="text-xl font-display font-semibold text-white mb-3">Backend Stack</h3>
            <ul className="list-disc pl-5 text-slate-300 space-y-2 mb-6 font-mono text-sm">
              <li>FastAPI (ASGI REST Framework)</li>
              <li>XGBoost v2.4 (Core Inference Engine)</li>
              <li>SHAP (TreeExplainer for Causal Attribution)</li>
              <li>Prophet (Time-Series Forecasting)</li>
            </ul>
            <h3 className="text-xl font-display font-semibold text-white mb-3">Frontend Stack</h3>
            <ul className="list-disc pl-5 text-slate-300 space-y-2 font-mono text-sm">
              <li>Next.js 15 (App Router)</li>
              <li>React 19 & Tailwind CSS</li>
              <li>React Three Fiber (WebGL Topology)</li>
              <li>Zustand & React Query</li>
            </ul>
          </GlassCard>

          <GlassCard variant="default" className="p-8 md:p-12 mb-8 border-emerald-500/20">
            <h2 className="text-2xl font-display font-bold text-white mb-4">2. REST API Endpoints</h2>
            <div className="space-y-4">
              <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-1 bg-sky-500/20 text-sky-400 text-xs font-mono rounded">GET</span>
                  <code className="text-slate-200 font-mono text-sm">/api/v1/health</code>
                </div>
                <p className="text-slate-400 text-sm">Returns the current operational status of the inference engine, active mode (SIMULATION/PRODUCTION), and model version.</p>
              </div>
              <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-mono rounded">POST</span>
                  <code className="text-slate-200 font-mono text-sm">/api/v1/predict</code>
                </div>
                <p className="text-slate-400 text-sm">Accepts a normalized flow vector of 78 features and returns an XGBoost classification along with SHAP waterfall values.</p>
              </div>
              <div className="p-4 bg-slate-900/50 rounded-lg border border-slate-800">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-2 py-1 bg-sky-500/20 text-sky-400 text-xs font-mono rounded">GET</span>
                  <code className="text-slate-200 font-mono text-sm">/api/v1/forecast</code>
                </div>
                <p className="text-slate-400 text-sm">Retrieves the 60-period Prophet ARIMA projection array containing yhat, yhat_lower, and yhat_upper values.</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard variant="default" className="p-8 md:p-12">
            <h2 className="text-2xl font-display font-bold text-white mb-4">3. Local Deployment</h2>
            <p className="text-slate-300 leading-relaxed mb-4">
              To deploy NetSentry AI in a local environment for testing or modification, you must start both the backend FastAPI server and the Next.js frontend separately.
            </p>
            <div className="bg-slate-950 p-4 rounded-lg font-mono text-sm text-slate-300 border border-slate-800">
              <span className="text-slate-500"># 1. Start Backend</span><br />
              cd netsentry-ai<br />
              source venv/bin/activate<br />
              uvicorn netsentry.api.main:app --reload<br /><br />
              
              <span className="text-slate-500"># 2. Start Frontend</span><br />
              cd frontend<br />
              npm run dev
            </div>
          </GlassCard>
        </div>
      </div>
    </ErrorBoundary>
  );
}
