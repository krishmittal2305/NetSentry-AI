"use client";

import React from "react";
import Link from "next/link";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { GlassCard } from "@/components/ui/glass-card";
import {
  Database,
  Layers,
  Zap,
  Cpu,
  ArrowRight,
} from "lucide-react";

const PIPELINE_STEPS = [
  {
    step: "01",
    title: "Packet Ingestion",
    desc: "Zero-copy eBPF kernel hooks capture raw network traffic at 10Gbps without user-space overhead.",
    icon: <Database className="w-5 h-5" />,
    color: "text-sky-400",
    borderHover: "hover:border-sky-500/40",
    badge: "< 0.02ms",
  },
  {
    step: "02",
    title: "Feature Engineering",
    desc: "78 normalized flow features extracted in real-time matching the CICIDS2017 enterprise taxonomy.",
    icon: <Layers className="w-5 h-5" />,
    color: "text-blue-400",
    borderHover: "hover:border-blue-500/40",
    badge: "78 features",
  },
  {
    step: "03",
    title: "XGBoost Classification",
    desc: "Local-first gradient-boosted trees classify threats across 15 attack categories in sub-millisecond time.",
    icon: <Zap className="w-5 h-5" />,
    color: "text-emerald-400",
    borderHover: "hover:border-emerald-500/40",
    badge: "0.12ms",
  },
  {
    step: "04",
    title: "SHAP Explainability",
    desc: "Every alert includes exact Shapley values showing which features caused the classification decision.",
    icon: <Cpu className="w-5 h-5" />,
    color: "text-purple-400",
    borderHover: "hover:border-purple-500/40",
    badge: "Causal AI",
  },
];

export function ArchitecturePreviewSection() {
  return (
    <SectionWrapper
      id="how-it-works"
      background="transparent"
      className="py-24 md:py-32"
    >
      <div className="max-w-6xl mx-auto px-6 space-y-14">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/25 text-xs font-medium text-sky-400">
            How It Works
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-white leading-tight">
            From packet to verdict in{" "}
            <span className="text-gradient">under one millisecond</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400 leading-relaxed">
            A four-stage intelligence pipeline that detects, classifies, explains,
            and predicts — entirely on-premise, with zero cloud dependencies.
          </p>
        </div>

        {/* Pipeline Cards with connecting line */}
        <div className="relative">
          {/* Connecting line (desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px">
            <div className="network-divider" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {PIPELINE_STEPS.map((item) => (
              <GlassCard
                key={item.step}
                variant="default"
                className={`p-6 flex flex-col gap-5 border border-slate-800/60 ${item.borderHover} transition-all duration-300 group`}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                    {item.icon}
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-slate-900/80 border border-slate-800 font-mono text-[10px] text-slate-500 font-medium uppercase">
                    {item.badge}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-mono ${item.color} font-semibold`}>
                      Stage {item.step}
                    </span>
                  </div>
                  <h3 className="text-lg font-display font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Deep dive CTA */}
        <div className="flex justify-center pt-4">
          <Link
            href="/platform"
            className="group inline-flex items-center gap-2.5 px-6 py-3 rounded-full border border-slate-700 text-slate-300 font-medium text-sm transition-all hover:border-sky-500/50 hover:text-white hover:bg-slate-900/50"
          >
            <span>Explore the full architecture</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </SectionWrapper>
  );
}
