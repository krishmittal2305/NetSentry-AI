"use client";

import React from "react";
import { Cpu, Sparkles, CheckCircle2 } from "lucide-react";
import { type ModelType, MODEL_PERFORMANCE_DATA } from "@/mock/analytics-mock";
import { cn } from "@/utils/cn";

export interface ModelSelectorProps {
  selectedModel: ModelType;
  onSelectModel: (model: ModelType) => void;
}

/**
 * Interactive Enterprise AI Model Selector switching between NetSentry XGBoost Core v2.4
 * (Production) and LightGBM v3.3 (Benchmark Comparison), with live KPI recalculation.
 */
export function ModelSelector({
  selectedModel,
  onSelectModel,
}: ModelSelectorProps) {
  const models: readonly ModelType[] = ["XGBOOST", "LIGHTGBM"];

  return (
    <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-2 rounded-widget bg-slate-900/80 border border-slate-800 backdrop-blur-xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
        {models.map((type) => {
          const profile = MODEL_PERFORMANCE_DATA[type];
          const isSelected = selectedModel === type;

          return (
            <button
              key={type}
              type="button"
              onClick={() => onSelectModel(type)}
              className={cn(
                "flex items-center justify-between px-4 py-3 rounded-button border transition-all cursor-pointer text-left",
                isSelected
                  ? "bg-slate-950 border-sky-400/80 shadow-glow-cyan"
                  : "bg-slate-900/60 border-slate-800 hover:border-slate-700 text-slate-400"
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-9 h-9 rounded-button flex items-center justify-center border",
                    isSelected
                      ? "bg-sky-500/20 border-sky-500/40 text-sky-400"
                      : "bg-slate-800 border-slate-700 text-slate-400"
                  )}
                >
                  <Cpu className="w-4 h-4" />
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className={cn(
                        "text-sm font-display font-bold",
                        isSelected ? "text-white" : "text-slate-300"
                      )}
                    >
                      {profile.modelType}
                    </span>
                    {profile.isProduction && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-[10px] font-mono font-bold text-emerald-400 uppercase">
                        PROD ACTIVE
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] font-mono text-slate-400">
                    {profile.modelName}
                  </div>
                </div>
              </div>

              {isSelected ? (
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-sky-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span className="hidden md:inline">INSPECTING</span>
                </div>
              ) : (
                <span className="text-xs font-mono text-slate-500">
                  COMPARE →
                </span>
              )}
            </button>
          );
        })}
      </div>

      <div className="hidden lg:flex items-center gap-2 px-4 py-2 text-xs font-mono text-slate-400 shrink-0">
        <Sparkles className="w-3.5 h-3.5 text-sky-400" />
        <span>CICIDS2017 NETWORK BENCHMARK (1,000,000 SAMPLES)</span>
      </div>
    </div>
  );
}
