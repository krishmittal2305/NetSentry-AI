"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { CardTitle } from "@/components/ui/typography";
import { type HeatmapCell } from "@/mock/forecast-mock";
import { cn } from "@/utils/cn";

export interface TrafficHeatmapProps {
  cells: readonly HeatmapCell[];
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOURS = Array.from({ length: 24 }, (_, i) => i);

/**
 * Enterprise 24x7 Temporal Traffic Heatmap highlighting diurnal load cycles
 * and elevated attack risk probabilities during late-night off-peak hours.
 */
export function TrafficHeatmap({ cells }: TrafficHeatmapProps) {
  const [selectedCell, setSelectedCell] = useState<HeatmapCell | null>(null);

  return (
    <GlassCard variant="default" borderStyle="specular" className="p-5 h-full">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800">
        <div>
          <CardTitle className="text-base sm:text-lg">
            24x7 Enterprise Diurnal Load & Attack Risk Matrix
          </CardTitle>
          <div className="text-xs font-mono text-slate-400 mt-0.5">
            Color intensity indicates combined traffic load % and attack risk score
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-2 text-[10px] font-mono text-slate-400">
          <span>NOMINAL</span>
          <div className="flex items-center gap-1">
            <span className="w-3 h-3 rounded-sm bg-slate-800" />
            <span className="w-3 h-3 rounded-sm bg-sky-900/60" />
            <span className="w-3 h-3 rounded-sm bg-sky-500/60" />
            <span className="w-3 h-3 rounded-sm bg-amber-500/70" />
            <span className="w-3 h-3 rounded-sm bg-red-500/90" />
          </div>
          <span>HIGH RISK</span>
        </div>
      </div>

      {/* Grid Table */}
      <div className="overflow-x-auto pt-4">
        <div className="min-w-[540px]">
          {/* Hour Headers */}
          <div className="grid grid-cols-25 gap-1 text-[10px] font-mono text-slate-500 pb-1.5 text-center">
            <div />
            {HOURS.map((h) => (
              <div key={h}>{String(h).padStart(2, "0")}</div>
            ))}
          </div>

          {/* Rows per Day */}
          <div className="space-y-1">
            {DAYS.map((day) => {
              const dayCells = cells.filter((c) => c.day === day);
              return (
                <div key={day} className="grid grid-cols-25 gap-1 items-center">
                  <div className="text-[11px] font-mono font-bold text-slate-400">
                    {day}
                  </div>

                  {HOURS.map((hour) => {
                    const cell = dayCells.find((c) => c.hour === hour);
                    if (!cell) return <div key={hour} />;

                    const risk = cell.attackRiskScore;
                    const isHighRisk = risk > 0.6;
                    const isMediumRisk = risk > 0.35 && risk <= 0.6;

                    const bgClass = isHighRisk
                      ? "bg-red-500/80 hover:bg-red-400 border-red-400/60 shadow-glow-threat"
                      : isMediumRisk
                      ? "bg-amber-500/60 hover:bg-amber-400 border-amber-400/40"
                      : cell.trafficLoadPct > 65
                      ? "bg-sky-500/60 hover:bg-sky-400 border-sky-400/40"
                      : "bg-slate-800/80 hover:bg-slate-700 border-slate-700/60";

                    return (
                      <button
                        key={hour}
                        type="button"
                        onMouseEnter={() => setSelectedCell(cell)}
                        onClick={() => setSelectedCell(cell)}
                        className={cn(
                          "h-6 rounded-sm border transition-all duration-150 cursor-pointer",
                          bgClass,
                          selectedCell === cell &&
                            "ring-2 ring-white scale-110 z-10"
                        )}
                        title={`${day} @ ${String(hour).padStart(
                          2,
                          "0"
                        )}:00 UTC | Load: ${
                          cell.trafficLoadPct
                        }% | Risk Score: ${cell.attackRiskScore}`}
                      />
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Cell Banner */}
        {selectedCell && (
          <div className="mt-4 p-3 rounded-button bg-slate-950 border border-slate-800 flex items-center justify-between text-xs font-mono">
            <div>
              <span className="text-slate-400">INSPECTING WINDOW:</span>{" "}
              <span className="text-white font-bold">
                {selectedCell.day} @{" "}
                {String(selectedCell.hour).padStart(2, "0")}:00 UTC
              </span>
            </div>
            <div className="flex items-center gap-4">
              <div>
                <span className="text-slate-400">TRAFFIC LOAD:</span>{" "}
                <span className="text-sky-300 font-bold">
                  {selectedCell.trafficLoadPct}%
                </span>
              </div>
              <div>
                <span className="text-slate-400">ATTACK RISK SCORE:</span>{" "}
                <span
                  className={
                    selectedCell.attackRiskScore > 0.6
                      ? "text-red-400 font-bold"
                      : "text-emerald-400 font-bold"
                  }
                >
                  {selectedCell.attackRiskScore} / 1.0
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </GlassCard>
  );
}
