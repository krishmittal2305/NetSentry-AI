"use client";

import React, { useState } from "react";
import {
  Activity,
  ShieldAlert,
  Sparkles,
  TrendingUp,
  UserCheck,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  ArrowDown,
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle, BodyLarge } from "@/components/ui/typography";
import { cn } from "@/utils/cn";

interface WorkflowStep {
  id: string;
  stepNumber: string;
  title: string;
  subtitle: string;
  outcome: string;
  icon: React.ComponentType<{ className?: string }>;
  badgeColor: string;
}

const WORKFLOW_STEPS: readonly WorkflowStep[] = [
  {
    id: "TRAFFIC",
    stepNumber: "01",
    title: "Network Traffic Ingestion",
    subtitle: "100,000+ packets/sec continuous eBPF & port mirroring capture",
    outcome: "Local-first deployment. Zero external data exfiltration.",
    icon: Activity,
    badgeColor: "bg-sky-500/20 text-sky-400 border-sky-500/40",
  },
  {
    id: "DETECTION",
    stepNumber: "02",
    title: "AI Threat Detection",
    subtitle: "XGBoost Core v2.4 sub-millisecond DPI classification",
    outcome: "2.8x faster detection than legacy IDS engines.",
    icon: ShieldAlert,
    badgeColor: "bg-red-500/20 text-red-400 border-red-500/40",
  },
  {
    id: "EXPLAINABILITY",
    stepNumber: "03",
    title: "SHAP Explainability",
    subtitle: "Exact TreeExplainer causal feature attribution & NLP synthesis",
    outcome: "Explainable AI decisions with zero black-box ambiguity.",
    icon: Sparkles,
    badgeColor: "bg-purple-500/20 text-purple-400 border-purple-500/40",
  },
  {
    id: "FORECASTING",
    stepNumber: "04",
    title: "Capacity Forecasting",
    subtitle: "Prophet-ARIMA hybrid 60-period traffic & anomaly projection",
    outcome: "Proactive DDoS capacity planning before saturation.",
    icon: TrendingUp,
    badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/40",
  },
  {
    id: "ANALYST",
    stepNumber: "05",
    title: "Security Analyst",
    subtitle: "Human-in-the-loop SOC control with automated evidence briefs",
    outcome: "68% reduction in manual analyst investigation workload.",
    icon: UserCheck,
    badgeColor: "bg-sky-500/20 text-sky-400 border-sky-500/40",
  },
  {
    id: "DECISION",
    stepNumber: "06",
    title: "Mitigation Decision",
    subtitle: "Automated BGP RTBH / ACL edge gateway firewall rule injection",
    outcome: "Enterprise-ready architecture with automated containment.",
    icon: CheckCircle2,
    badgeColor: "bg-emerald-500/20 text-emerald-400 border-emerald-500/40",
  },
  {
    id: "PROTECTION",
    stepNumber: "07",
    title: "Enterprise Protection",
    subtitle: "Stabilized 16-zone mesh with zero downtime & 99.7% interception",
    outcome: "Continuous enterprise resilience and zero alert fatigue.",
    icon: ShieldCheck,
    badgeColor: "bg-emerald-500/30 text-emerald-300 border-emerald-500/60 shadow-glow-cyan",
  },
];

/**
 * Animated Outcome Process Flow illustrating how NetSentry AI transforms
 * raw network traffic into verified enterprise protection.
 */
export function WorkflowPipelineFlow() {
  const [selectedStepId, setSelectedStepId] = useState<string>("PROTECTION");

  const activeStep =
    WORKFLOW_STEPS.find((s) => s.id === selectedStepId) || WORKFLOW_STEPS[6];

  return (
    <div className="space-y-8">
      {/* 7-Step Process Pipeline Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
        {WORKFLOW_STEPS.map((step, idx) => {
          const isSelected = step.id === selectedStepId;
          const Icon = step.icon;
          const isLast = idx === WORKFLOW_STEPS.length - 1;

          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setSelectedStepId(step.id)}
              className={cn(
                "group relative text-left p-4 rounded-widget border transition-all duration-200 flex flex-col justify-between cursor-pointer",
                isSelected
                  ? "bg-slate-900/90 border-sky-400 shadow-glow-cyan ring-1 ring-sky-400"
                  : "bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60"
              )}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-xs font-mono font-bold text-slate-400">
                    STEP {step.stepNumber}
                  </span>
                  <span
                    className={cn(
                      "px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase border",
                      step.badgeColor
                    )}
                  >
                    {step.id}
                  </span>
                </div>

                <div className="flex items-center gap-2 mb-1.5">
                  <Icon
                    className={cn(
                      "w-4 h-4 shrink-0 transition-transform group-hover:scale-110",
                      isSelected ? "text-sky-400" : "text-slate-400"
                    )}
                  />
                  <CardTitle className="text-sm leading-tight group-hover:text-white transition-colors">
                    {step.title}
                  </CardTitle>
                </div>

                <p className="text-[11px] font-mono text-slate-400 line-clamp-2 leading-relaxed">
                  {step.subtitle}
                </p>
              </div>

              <div className="mt-4 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono">
                <span
                  className={
                    isSelected
                      ? "text-sky-400 font-bold"
                      : "text-slate-500 group-hover:text-slate-300"
                  }
                >
                  {isSelected ? "ACTIVE OUTCOME" : "INSPECT →"}
                </span>

                {!isLast && (
                  <span className="text-slate-600 font-bold">↓</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Step Outcome Highlight Drawer */}
      <GlassCard
        variant="default"
        borderStyle="specular"
        className="p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-button bg-sky-500/15 border border-sky-500/40 flex items-center justify-center text-sky-400 shrink-0 shadow-glow-cyan">
            <activeStep.icon className="w-7 h-7" />
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-sky-400 font-bold uppercase tracking-wider">
                ENTERPRISE WORKFLOW OUTCOME • STEP {activeStep.stepNumber}
              </span>
            </div>
            <CardTitle className="text-lg sm:text-xl text-white">
              {activeStep.title}: {activeStep.subtitle}
            </CardTitle>
            <BodyLarge className="text-emerald-400 font-semibold">
              ✓ {activeStep.outcome}
            </BodyLarge>
          </div>
        </div>

        <div className="shrink-0 flex flex-col items-end gap-1 text-xs font-mono text-slate-400">
          <span>LOCAL-FIRST WORKFLOW</span>
          <span className="text-white font-bold">ZERO EXFILTRATION RISK</span>
        </div>
      </GlassCard>
    </div>
  );
}
