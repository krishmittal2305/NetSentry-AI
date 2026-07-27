"use client";

import React from "react";
import { AlertTriangle, TrendingUp, ShieldAlert, Clock } from "lucide-react";
import { MetricCard } from "@/components/ui/metric-card";
import { GlassCard } from "@/components/ui/glass-card";
import { type ForecastSummaryMetrics } from "@/mock/forecast-mock";

export interface TrafficVolumeCardsProps {
  summary: ForecastSummaryMetrics;
}

/**
 * Traffic Volume and Capacity Saturation Cards displaying current TPS,
 * projected peak window, time to saturation, and automated recommendations.
 */
export function TrafficVolumeCards({ summary }: TrafficVolumeCardsProps) {
  const isCritical = summary.riskLevel === "CRITICAL";

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        label="Current Ingress Volume"
        value={summary.currentTps}
        unit="TPS"
        changeValue="Nominal"
        isPositive={true}
        className="border-sky-400/30"
      />

      <MetricCard
        label="Projected 60-Min Peak"
        value={summary.predictedPeakTps}
        unit="TPS"
        changeValue={`@ ${summary.peakTimestamp}`}
        isPositive={!isCritical}
        className={isCritical ? "border-red-500/40 shadow-glow-threat" : ""}
      />

      {/* Capacity Saturation Countdown Card */}
      <GlassCard
        variant="default"
        borderStyle={isCritical ? "threat-red" : "specular"}
        className="p-5 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-wider font-mono text-slate-400">
            CAPACITY SATURATION
          </span>
          <Clock
            className={`w-4 h-4 ${
              isCritical ? "text-red-400 animate-pulse" : "text-slate-400"
            }`}
          />
        </div>

        <div className="mt-3 flex items-baseline gap-1.5">
          <span className="text-3xl lg:text-4xl font-display font-bold text-white">
            {summary.timeToSaturationMinutes !== null
              ? `${summary.timeToSaturationMinutes}m`
              : "SAFE"}
          </span>
          <span className="text-sm font-mono text-slate-400">
            to {summary.saturationThresholdTps.toLocaleString()} TPS cap
          </span>
        </div>

        <div className="text-[11px] font-mono text-red-400 mt-2">
          {isCritical ? "SATURATION RISK DETECTED" : "WITHIN LIMITS"}
        </div>
      </GlassCard>

      {/* Automated SOC Action Card */}
      <GlassCard
        variant="default"
        borderStyle="cyan"
        className="p-5 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between">
          <span className="text-xs uppercase tracking-wider font-mono text-slate-400">
            RECOMMENDED SOC ACTION
          </span>
          <ShieldAlert className="w-4 h-4 text-sky-400" />
        </div>

        <div className="mt-2 text-xs font-mono text-slate-200 line-clamp-3 leading-relaxed">
          {summary.recommendedAction}
        </div>

        <div className="text-[10px] font-mono text-sky-400 uppercase pt-1">
          PROPHET 95% CONFIDENCE INTERVAL
        </div>
      </GlassCard>
    </div>
  );
}
