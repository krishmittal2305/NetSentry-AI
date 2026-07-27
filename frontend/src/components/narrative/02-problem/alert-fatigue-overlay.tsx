"use client";

import React from "react";
import { AlertTriangle, ShieldAlert, Cpu, Activity } from "lucide-react";
import { cn } from "@/utils/cn";
import { type ProblemStage } from "@/types";

const PROBLEM_STAGES: ProblemStage[] = [
  {
    id: 0,
    title: "1. Millions of Packets",
    subtitle: "High-velocity global ingress",
    packetCount: 2840000,
    anomalyRatio: 0.0,
    description:
      "Enterprise networks process millions of packets per second across transatlantic conduits and cloud edges.",
  },
  {
    id: 1,
    title: "2. Normal Traffic",
    subtitle: "Benign emerald streams",
    packetCount: 3120000,
    anomalyRatio: 0.02,
    description:
      "98% of traffic is benign HTTPS, DNS, and internal service communication flowing harmoniously.",
  },
  {
    id: 2,
    title: "3. Hidden Attacks",
    subtitle: "Invisible volumetric needles",
    packetCount: 3940000,
    anomalyRatio: 0.18,
    description:
      "Zero-day DDoS floods, slowloris DoS, and botnet infiltrations mimic valid packet structures to bypass basic rules.",
  },
  {
    id: 3,
    title: "4. Traditional IDS Struggles",
    subtitle: "Signature matching alert noise",
    packetCount: 4680000,
    anomalyRatio: 0.38,
    description:
      "Legacy regex and signature IDS engines flood the console with false positives, obscuring genuine intrusions.",
  },
  {
    id: 4,
    title: "5. SOC Overwhelmed",
    subtitle: "0 seconds to react",
    packetCount: 5820000,
    anomalyRatio: 0.62,
    description:
      "Human analysts face cognitive overload. Critical infrastructure is exposed without autonomous ML triage.",
  },
];

export interface AlertFatigueOverlayProps {
  stageIndex: number;
  onSelectStage: (idx: number) => void;
}

export function AlertFatigueOverlay({
  stageIndex,
  onSelectStage,
}: AlertFatigueOverlayProps) {
  const current = PROBLEM_STAGES[stageIndex] || PROBLEM_STAGES[0];
  const isCritical = stageIndex >= 3;

  return (
    <div className="flex flex-col justify-between h-full space-y-6">
      {/* Top Status Bar: Live Counters & Threat Density */}
      <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-widget bg-slate-900/60 border border-sky-400/20 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Activity
            className={cn(
              "w-5 h-5 transition-colors",
              isCritical ? "text-red-400 animate-pulse" : "text-emerald-400"
            )}
          />
          <div>
            <div className="text-[11px] font-mono uppercase text-slate-400">
              Live Ingress TPS
            </div>
            <div className="text-xl font-display font-bold text-white font-mono">
              {current.packetCount.toLocaleString()} <span className="text-xs text-slate-400">flows/s</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ShieldAlert
            className={cn(
              "w-5 h-5",
              isCritical ? "text-red-400" : "text-slate-500"
            )}
          />
          <div>
            <div className="text-[11px] font-mono uppercase text-slate-400">
              Threat Anomaly Ratio
            </div>
            <div
              className={cn(
                "text-xl font-display font-bold font-mono",
                isCritical ? "text-red-400" : "text-emerald-400"
              )}
            >
              {(current.anomalyRatio * 100).toFixed(0)}%
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Cpu className="w-5 h-5 text-sky-400" />
          <div>
            <div className="text-[11px] font-mono uppercase text-slate-400">
              SOC Human Triage Time
            </div>
            <div className="text-xl font-display font-bold text-white font-mono">
              {stageIndex === 4 ? "0s LEFT" : `${5 - stageIndex}s AVAIL`}
            </div>
          </div>
        </div>
      </div>

      {/* Flashing Legacy IDS Alert Overlays (Visible on stage 2, 3, 4) */}
      {stageIndex >= 2 && (
        <div className="relative space-y-2">
          <div
            className={cn(
              "flex items-center gap-3 px-4 py-2.5 rounded-widget border text-xs font-mono transition-all",
              stageIndex === 4
                ? "bg-red-500/20 border-red-500/60 text-red-200 shadow-glow-threat animate-pulse"
                : "bg-amber-500/15 border-amber-500/40 text-amber-300"
            )}
          >
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>
              [LEGACY_IDS_ALARM]: Unhandled SYN Flood Signature — 14,200 rules
              triggered without attribution.
            </span>
          </div>
        </div>
      )}

      {/* Narrative Stage Selector Steps */}
      <div className="space-y-2 pt-2">
        <div className="text-xs uppercase tracking-wider font-mono text-slate-400">
          SELECT ATTACK LIFECYCLE STAGE:
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          {PROBLEM_STAGES.map((stage, idx) => {
            const active = idx === stageIndex;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => onSelectStage(idx)}
                className={cn(
                  "flex flex-col text-left p-3 rounded-button border transition-all duration-200 select-none",
                  active
                    ? "bg-sky-500/20 border-sky-400 text-white shadow-glow-cyan"
                    : "bg-slate-900/40 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700"
                )}
              >
                <span className="text-xs font-mono font-bold tracking-tight">
                  {stage.title}
                </span>
                <span className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                  {stage.subtitle}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Narrative Description Box */}
      <div className="p-4 rounded-widget bg-slate-900/40 border border-slate-800/80">
        <p className="text-sm sm:text-base font-body text-slate-300 leading-relaxed">
          {current.description}
        </p>
      </div>
    </div>
  );
}
