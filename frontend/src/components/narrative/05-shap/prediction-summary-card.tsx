"use client";

import React from "react";
import { ShieldAlert, Cpu, CheckCircle } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle } from "@/components/ui/typography";
import { ThreatBadge } from "@/components/ui/threat-badge";
import { type ShapExplanationProfile } from "@/mock/shap-mock";

export interface PredictionSummaryCardProps {
  profile: ShapExplanationProfile;
  selectedId: string;
  onSelectProfile: (id: string) => void;
}

const AVAILABLE_PROFILES = [
  { id: "ALRT-8902", label: "DDoS Attack Vector (ALRT-8902)" },
  { id: "ALRT-8901", label: "PortScan Reconnaissance (ALRT-8901)" },
  { id: "ALRT-8900", label: "Ares Botnet C2 Beacon (ALRT-8900)" },
];

/**
 * Prediction Summary Card rendering the XGBoost confidence ring, probability gauge,
 * threat class badge, and interactive profile selector.
 */
export function PredictionSummaryCard({
  profile,
  selectedId,
  onSelectProfile,
}: PredictionSummaryCardProps) {
  const isCritical = profile.confidence > 95;

  return (
    <GlassCard
      variant="elevated"
      borderStyle={isCritical ? "threat-red" : "cyan"}
      className="p-6 md:p-8"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono text-sky-400 uppercase tracking-widest">
            <Cpu className="w-4 h-4" />
            <span>EXPLAINABLE AI STUDIO — SHAP TREE EXPLAINER</span>
          </div>
          <CardTitle className="text-2xl sm:text-3xl mt-1">
            Why XGBoost Classified {profile.threatId} as{" "}
            <span className="text-white font-extrabold">{profile.family}</span>
          </CardTitle>
          <div className="text-xs font-mono text-slate-400 mt-1">
            Exact game-theoretic Shapley additive feature attribution (phi_i)
          </div>
        </div>

        {/* Profile Tabs Selector */}
        <div className="flex flex-wrap items-center gap-2">
          {AVAILABLE_PROFILES.map((prof) => {
            const active = prof.id === selectedId;
            return (
              <button
                key={prof.id}
                type="button"
                onClick={() => onSelectProfile(prof.id)}
                className={`px-3 py-1.5 rounded-button text-xs font-mono transition-all ${
                  active
                    ? "bg-sky-500 text-white font-bold shadow-glow-cyan border border-sky-400"
                    : "bg-slate-900/60 text-slate-400 border border-slate-800 hover:text-slate-200"
                }`}
              >
                {prof.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Confidence Ring & Probability Gauge HUD */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6">
        {/* Confidence Ring KPI */}
        <div className="p-4 rounded-widget bg-slate-900/60 border border-slate-800 flex items-center gap-4">
          <div className="relative flex items-center justify-center w-16 h-16 shrink-0">
            {/* SVG Progress Ring */}
            <svg className="w-16 h-16 -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke="rgba(79, 172, 254, 0.15)"
                strokeWidth="6"
                fill="none"
              />
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke={isCritical ? "#ef4444" : "#4facfe"}
                strokeWidth="6"
                strokeDasharray="163"
                strokeDashoffset={`${
                  163 - (163 * profile.confidence) / 100
                }`}
                fill="none"
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <span className="absolute text-xs font-mono font-bold text-white">
              {profile.confidence}%
            </span>
          </div>

          <div>
            <div className="text-[11px] font-mono text-slate-400 uppercase">
              MODEL CONFIDENCE
            </div>
            <div className="text-xl font-display font-bold text-white">
              HIGH CERTAINTY
            </div>
            <div className="text-[10px] font-mono text-emerald-400 mt-0.5">
              Empirical F1 99.4%
            </div>
          </div>
        </div>

        {/* Base vs Output Probability Gauge */}
        <div className="p-4 rounded-widget bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 uppercase">
            <span>BASE → PREDICTED</span>
            <ShieldAlert className="w-4 h-4 text-sky-400" />
          </div>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-slate-400 text-lg font-mono">
              {profile.baseProbability}%
            </span>
            <span className="text-slate-600 font-mono">→</span>
            <span className="text-2xl sm:text-3xl font-display font-bold text-red-400">
              {profile.outputProbability}%
            </span>
          </div>
          <div className="text-[10px] font-mono text-slate-500 mt-1">
            +{(profile.outputProbability - profile.baseProbability).toFixed(1)}%
            SHAP additive uplift
          </div>
        </div>

        {/* Threat Class & Verification Status */}
        <div className="p-4 rounded-widget bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono text-slate-400 uppercase">
              CLASSIFIED TAXONOMY
            </span>
            <CheckCircle className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-2">
            <ThreatBadge family={profile.family} size="lg" />
          </div>
          <div className="text-[10px] font-mono text-slate-400 mt-1">
            CICIDS2017 Multi-Vector Profile
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
