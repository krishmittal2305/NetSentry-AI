"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight, Info } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle } from "@/components/ui/typography";
import { cn } from "@/utils/cn";
import { type ShapFeatureContribution } from "@/mock/shap-mock";

export interface FeatureImportanceBarsProps {
  features: readonly ShapFeatureContribution[];
  selectedFeatureId: string | null;
  onSelectFeature: (id: string | null) => void;
}

/**
 * Interactive Feature Importance Ranking bars. Hovering or clicking a feature
 * highlights its Shapley contribution, direction, and updates explanation context.
 */
export function FeatureImportanceBars({
  features,
  selectedFeatureId,
  onSelectFeature,
}: FeatureImportanceBarsProps) {
  const maxShap = Math.max(...features.map((f) => Math.abs(f.shapValue)), 1);

  return (
    <GlassCard variant="default" borderStyle="specular" className="p-5 h-full">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <CardTitle className="text-base sm:text-lg">
            Ranked Feature Attributions
          </CardTitle>
          <div className="text-xs font-mono text-slate-400 mt-0.5">
            Click any feature to inspect individual causal impact
          </div>
        </div>
        <span className="text-xs font-mono text-slate-400">
          LOCAL XGBOOST TREE
        </span>
      </div>

      <div className="space-y-3 pt-4">
        {features.map((feat) => {
          const isSelected = selectedFeatureId === feat.id;
          const barWidth = Math.min(
            100,
            (Math.abs(feat.shapValue) / maxShap) * 100
          );

          return (
            <div
              key={feat.id}
              onClick={() =>
                onSelectFeature(isSelected ? null : feat.id)
              }
              onMouseEnter={() => onSelectFeature(feat.id)}
              className={cn(
                "group p-3 rounded-button border transition-all cursor-pointer select-none",
                isSelected
                  ? "bg-slate-800/90 border-sky-400 shadow-glow-cyan -translate-y-0.5"
                  : "bg-slate-900/40 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60"
              )}
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] text-slate-400 font-bold">
                    #{feat.rank}
                  </span>
                  <span className="text-white font-bold">
                    {feat.featureName}
                  </span>
                  <span className="text-slate-500">({feat.rawValue})</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {feat.isPositive ? (
                    <span className="flex items-center gap-0.5 text-red-400 font-bold">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                      <span>+{feat.shapValue}</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-0.5 text-sky-400 font-bold">
                      <ArrowDownRight className="w-3.5 h-3.5" />
                      <span>{feat.shapValue}</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Contribution Bar */}
              <div className="mt-2 w-full h-2 bg-slate-950 rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-500",
                    feat.isPositive
                      ? "bg-gradient-to-r from-red-500/80 to-red-400"
                      : "bg-gradient-to-r from-sky-500/80 to-blue-400"
                  )}
                  style={{ width: `${barWidth}%` }}
                />
              </div>

              {/* Expanded Description on Hover/Select */}
              {isSelected && (
                <div className="mt-2 pt-2 border-t border-slate-800/80 text-xs font-body text-slate-300 flex items-start gap-1.5 animate-fadeIn">
                  <Info className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                  <span>{feat.description}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </GlassCard>
  );
}
