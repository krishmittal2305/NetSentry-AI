"use client";

import React from "react";
import { ErrorBoundary } from "@/components/global/error-boundary";
import { GlassCard } from "@/components/ui/glass-card";
import { Shield, Zap, Eye, Network } from "lucide-react";

const VISION_CARDS = [
  {
    icon: <Shield className="w-6 h-6" />,
    color: "text-sky-400",
    title: "The Vision",
    desc: "AI in security should never be a black box. NetSentry combines the speed of XGBoost with the transparency of SHAP causal attribution — every alert is backed by mathematical proof.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    color: "text-emerald-400",
    title: "The Innovation",
    desc: "By fusing deterministic packet inspection with gradient-boosted machine learning, we achieve 99.8% precision on the CICIDS2017 taxonomy, eliminating alert fatigue.",
  },
  {
    icon: <Eye className="w-6 h-6" />,
    color: "text-purple-400",
    title: "Explainability First",
    desc: "Analysts need to know why a flow was flagged. SHAP values are computed for every alert, providing human-readable causal explanations alongside mathematical attribution.",
  },
  {
    icon: <Network className="w-6 h-6" />,
    color: "text-rose-400",
    title: "Enterprise Ready",
    desc: "Designed for high-throughput environments with WebGL topology mapping, SSR optimization, and FastAPI batch-inference routing that handles enterprise scale.",
  },
];

const ROADMAP = [
  {
    quarter: "Q1",
    title: "WebSocket Integration",
    desc: "Replace polling with Socket.io for sub-50ms real-time threat feed rendering.",
    active: true,
  },
  {
    quarter: "Q2",
    title: "Distributed Inference",
    desc: "Scale XGBoost backend across Kubernetes for 10Gbps line-rate processing.",
    active: false,
  },
  {
    quarter: "Q3",
    title: "Custom Rule Engine",
    desc: "Allow SOC analysts to inject YARA and Snort rules alongside the ML pipeline.",
    active: false,
  },
];

export default function AboutPage() {
  return (
    <ErrorBoundary>
      <div className="w-full pb-24">
        <div className="pt-16 pb-12 px-6 max-w-4xl mx-auto w-full text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-xs font-medium text-emerald-400">
            Our Mission
          </div>
          <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight text-white leading-[1.1]">
            About{" "}
            <span className="text-gradient-emerald">NetSentry AI</span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Pioneering the future of explainable AI in enterprise network
            security.
          </p>
        </div>

        <div className="network-divider max-w-xl mx-auto mb-12" />

        <div className="max-w-4xl mx-auto px-6 space-y-12">
          {/* Vision Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {VISION_CARDS.map((card) => (
              <GlassCard
                key={card.title}
                variant="default"
                className="p-7 space-y-4"
              >
                <div className={card.color}>{card.icon}</div>
                <h3 className="text-lg font-display font-semibold text-white">
                  {card.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {card.desc}
                </p>
              </GlassCard>
            ))}
          </div>

          {/* Roadmap */}
          <GlassCard variant="default" className="p-8 md:p-10 space-y-6">
            <h2 className="text-2xl font-display font-bold text-white">
              Roadmap
            </h2>
            <div className="space-y-5">
              {ROADMAP.map((item) => (
                <div key={item.quarter} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-2.5 h-2.5 rounded-full mt-1.5 ${
                        item.active ? "bg-emerald-400" : "bg-slate-700"
                      }`}
                    />
                    <div className="w-px flex-1 bg-slate-800 mt-2" />
                  </div>
                  <div className="pb-6">
                    <div className="flex items-center gap-3 mb-1">
                      <span
                        className={`text-xs font-mono font-bold ${
                          item.active ? "text-emerald-400" : "text-slate-500"
                        }`}
                      >
                        {item.quarter}
                      </span>
                      <h4
                        className={`font-semibold ${
                          item.active ? "text-white" : "text-slate-400"
                        }`}
                      >
                        {item.title}
                      </h4>
                    </div>
                    <p
                      className={`text-sm leading-relaxed ${
                        item.active ? "text-slate-400" : "text-slate-600"
                      }`}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </ErrorBoundary>
  );
}
