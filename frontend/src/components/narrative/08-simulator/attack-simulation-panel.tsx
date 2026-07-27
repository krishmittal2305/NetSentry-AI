"use client";

import React from "react";
import {
  ShieldAlert,
  Radio,
  Wifi,
  Lock,
  Cpu,
  Globe,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle } from "@/components/ui/typography";
import {
  type SimulationType,
  SIMULATION_PROFILES,
} from "@/mock/simulator-mock";
import { useSimulationStore } from "@/stores/simulation-store";
import { cn } from "@/utils/cn";

const ATTACK_VECTORS: readonly {
  type: SimulationType;
  icon: React.ComponentType<{ className?: string }>;
  badgeColor: string;
}[] = [
  { type: "DDOS", icon: Wifi, badgeColor: "bg-red-500/20 text-red-400 border-red-500/40" },
  { type: "PORT_SCAN", icon: Radio, badgeColor: "bg-amber-500/20 text-amber-400 border-amber-500/40" },
  { type: "BOTNET", icon: ShieldAlert, badgeColor: "bg-purple-500/20 text-purple-400 border-purple-500/40" },
  { type: "BRUTE_FORCE", icon: Lock, badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/40" },
  { type: "DOS", icon: Cpu, badgeColor: "bg-red-500/20 text-red-300 border-red-500/40" },
  { type: "WEB_ATTACK", icon: Globe, badgeColor: "bg-sky-500/20 text-sky-400 border-sky-500/40" },
  { type: "MIXED", icon: Zap, badgeColor: "bg-red-600/30 text-white border-red-500/60 shadow-glow-threat" },
];

/**
 * Interactive Attack Vector Trigger Panel allowing users to inject
 * volumetric DDoS, Botnet C2 beaconing, reconnaissance sweeps, or DEFCON 1 mixed attacks.
 */
export function AttackSimulationPanel() {
  const { activeType, startSimulation } = useSimulationStore();

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-slate-400">
        <span>INJECT ADVERSARIAL ATTACK VECTOR INTO ENTERPRISE MESH</span>
        <span>7 CICIDS2017 SIMULATION PROFILES</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {ATTACK_VECTORS.map(({ type, icon: Icon, badgeColor }) => {
          const profile = SIMULATION_PROFILES[type];
          const isSelected = activeType === type;
          const isMixed = type === "MIXED";

          return (
            <button
              key={type}
              type="button"
              onClick={() => startSimulation(type)}
              className={cn(
                "group relative text-left p-5 rounded-widget border transition-all duration-200 flex flex-col justify-between cursor-pointer overflow-hidden",
                isSelected
                  ? "bg-slate-900/90 border-red-500/80 shadow-glow-threat ring-1 ring-red-400"
                  : isMixed
                  ? "bg-slate-950/90 border-red-500/40 hover:border-red-400/80 hover:bg-slate-900/80"
                  : "bg-slate-950/80 border-slate-800 hover:border-slate-700 hover:bg-slate-900/60"
              )}
            >
              {/* Top Row: Icon + Family Tag */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div
                    className={cn(
                      "w-9 h-9 rounded-button flex items-center justify-center border transition-transform group-hover:scale-105",
                      isSelected
                        ? "bg-red-500/20 border-red-500/50 text-red-400"
                        : "bg-slate-900 border-slate-800 text-slate-300 group-hover:text-white"
                    )}
                  >
                    <Icon className="w-4 h-4" />
                  </div>

                  <span
                    className={cn(
                      "px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border",
                      badgeColor
                    )}
                  >
                    {profile.familyLabel}
                  </span>
                </div>

                <CardTitle className="text-sm sm:text-base mb-1.5 group-hover:text-white transition-colors">
                  {profile.name}
                </CardTitle>

                <p className="text-xs font-mono text-slate-400 line-clamp-2 leading-relaxed">
                  {profile.description}
                </p>
              </div>

              {/* Bottom Row: TPS Surge Indicator & Active Badge */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                <div>
                  <span className="text-slate-500">SURGE: </span>
                  <span
                    className={
                      profile.baseTpsSurge > 20000
                        ? "text-red-400 font-bold"
                        : "text-amber-400 font-bold"
                    }
                  >
                    +{profile.baseTpsSurge.toLocaleString()} TPS
                  </span>
                </div>

                {isSelected ? (
                  <span className="inline-flex items-center gap-1 text-[11px] text-red-400 font-bold animate-pulse">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>INJECTED</span>
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-500 group-hover:text-sky-400 transition-colors">
                    SIMULATE →
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
