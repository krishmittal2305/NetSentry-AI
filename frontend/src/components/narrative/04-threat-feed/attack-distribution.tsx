"use client";

import React from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle } from "@/components/ui/typography";
import { type AttackDistributionItem } from "@/mock/intelligence-mock";

export interface AttackDistributionProps {
  items: readonly AttackDistributionItem[];
}

/**
 * Enterprise Attack Distribution breakdown widget rendering animated
 * percentage bars and attack family ratios.
 */
export function AttackDistribution({ items }: AttackDistributionProps) {
  return (
    <GlassCard variant="default" borderStyle="specular" className="p-5 h-full">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <CardTitle className="text-base sm:text-lg">
          Attack Family Distribution
        </CardTitle>
        <span className="text-xs font-mono text-slate-400">
          CICIDS2017 TAXONOMY
        </span>
      </div>

      <div className="space-y-3 pt-4">
        {items.map((item) => (
          <div key={item.family} className="space-y-1">
            <div className="flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-slate-200 font-bold">{item.family}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-slate-400">
                  {item.count.toLocaleString()} flows
                </span>
                <span className="text-white font-semibold">
                  {item.percentage}%
                </span>
              </div>
            </div>

            {/* Animated Bar */}
            <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: item.color,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </GlassCard>
  );
}
