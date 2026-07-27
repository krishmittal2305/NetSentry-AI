"use client";

import React from "react";
import { ErrorBoundary } from "@/components/global/error-boundary";
import { GlassCard } from "@/components/ui/glass-card";
import { Shield, Zap, Eye, Network } from "lucide-react";

export default function AboutPage() {
  return (
    <ErrorBoundary>
      <div className="w-full pb-24">
        {/* Header padding to account for fixed navbar */}
        <div className="pt-32 px-6 max-w-4xl mx-auto w-full">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-white mb-6">
            About <span className="text-emerald-400">NetSentry AI</span>
          </h1>
          <p className="text-lg text-slate-400 mb-12">
            Pioneering the future of Explainable AI in enterprise network security.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <GlassCard variant="default" className="p-8">
              <Shield className="w-8 h-8 text-sky-400 mb-4" />
              <h3 className="text-xl font-display font-bold text-white mb-2">The Vision</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                We believe that artificial intelligence should not be a black box, especially when it comes to enterprise security. NetSentry AI was built to combine the extreme performance of XGBoost with the radical transparency of SHAP causal attribution.
              </p>
            </GlassCard>
            
            <GlassCard variant="default" className="p-8">
              <Zap className="w-8 h-8 text-emerald-400 mb-4" />
              <h3 className="text-xl font-display font-bold text-white mb-2">The Innovation</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                By fusing deterministic packet inspection rules with non-linear machine learning, NetSentry AI achieves a 99.8% precision rate on the CICIDS2017 taxonomy, effectively eliminating alert fatigue in modern Security Operations Centers.
              </p>
            </GlassCard>
            
            <GlassCard variant="default" className="p-8">
              <Eye className="w-8 h-8 text-purple-400 mb-4" />
              <h3 className="text-xl font-display font-bold text-white mb-2">Explainability First</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Analysts need to know *why* a flow was flagged. We integrated SHAP (SHapley Additive exPlanations) directly into the telemetry pipeline, ensuring every single alert is backed by mathematical feature attribution and human-readable summaries.
              </p>
            </GlassCard>

            <GlassCard variant="default" className="p-8">
              <Network className="w-8 h-8 text-rose-400 mb-4" />
              <h3 className="text-xl font-display font-bold text-white mb-2">Enterprise Ready</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Designed for high-throughput environments. With dynamic WebGL topology mapping, Next.js 15 SSR optimization, and FastAPI batch-inference routing, NetSentry handles scale gracefully.
              </p>
            </GlassCard>
          </div>

          <GlassCard variant="default" className="p-8 md:p-12">
            <h2 className="text-2xl font-display font-bold text-white mb-4">Future Roadmap</h2>
            <ul className="space-y-4">
              <li className="flex gap-4">
                <div className="w-2 h-2 mt-2 rounded-full bg-emerald-400 shrink-0 shadow-glow-cyan" />
                <div>
                  <h4 className="text-white font-mono font-semibold">Q1 - WebSockets Integration</h4>
                  <p className="text-slate-400 text-sm">Replacing React Query polling with native Socket.io for instantaneous &lt;50ms threat feed rendering.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-2 h-2 mt-2 rounded-full bg-slate-700 shrink-0" />
                <div>
                  <h4 className="text-white font-mono font-semibold text-slate-300">Q2 - Distributed Inference</h4>
                  <p className="text-slate-500 text-sm">Scaling the FastAPI XGBoost backend across Kubernetes clusters for 10Gbps line-rate processing.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-2 h-2 mt-2 rounded-full bg-slate-700 shrink-0" />
                <div>
                  <h4 className="text-white font-mono font-semibold text-slate-300">Q3 - Custom Rule Engine</h4>
                  <p className="text-slate-500 text-sm">Allowing SOC analysts to inject custom YARA and Snort rules alongside the ML pipeline.</p>
                </div>
              </li>
            </ul>
          </GlassCard>
        </div>
      </div>
    </ErrorBoundary>
  );
}
