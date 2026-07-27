"use client";

import React from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Repeat,
  Gauge,
  Flame,
  Activity,
} from "lucide-react";
import { useSimulationStore } from "@/stores/simulation-store";
import {
  type SimulationSpeed,
  type SimulationIntensity,
} from "@/mock/simulator-mock";
import { cn } from "@/utils/cn";

const SPEEDS: readonly SimulationSpeed[] = ["0.5x", "1x", "2x", "5x"];
const INTENSITIES: readonly SimulationIntensity[] = [
  "LOW",
  "MEDIUM",
  "HIGH",
  "CRITICAL",
];

/**
 * Interactive Simulation Control Bar allowing users to dynamically modify
 * execution speed (0.5x to 5x), attack intensity, auto-looping, and reset state.
 */
export function SimulationControls() {
  const {
    activeType,
    speed,
    intensity,
    isLooping,
    isPaused,
    setSpeed,
    setIntensity,
    toggleLoop,
    togglePause,
    resetSimulation,
  } = useSimulationStore();

  const isAttackActive = activeType !== "NONE";

  return (
    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 p-4 rounded-widget bg-slate-900/80 border border-slate-800 backdrop-blur-xl shadow-specular">
      {/* Left: Speed & Intensity Selectors */}
      <div className="flex flex-wrap items-center gap-6">
        {/* Speed Selector */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
            <Gauge className="w-3.5 h-3.5 text-sky-400" />
            <span>SPEED:</span>
          </div>

          <div className="flex items-center bg-slate-950 rounded-button border border-slate-800 p-0.5">
            {SPEEDS.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpeed(sp)}
                className={cn(
                  "px-2.5 py-1 rounded-sm text-xs font-mono font-semibold transition-all cursor-pointer",
                  speed === sp
                    ? "bg-sky-500 text-slate-950 shadow-glow-cyan"
                    : "text-slate-400 hover:text-white"
                )}
              >
                {sp}
              </button>
            ))}
          </div>
        </div>

        {/* Intensity Selector */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
            <Flame className="w-3.5 h-3.5 text-red-400" />
            <span>INTENSITY:</span>
          </div>

          <div className="flex items-center bg-slate-950 rounded-button border border-slate-800 p-0.5">
            {INTENSITIES.map((lvl) => {
              const isSelected = intensity === lvl;
              const isCrit = lvl === "CRITICAL";

              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setIntensity(lvl)}
                  className={cn(
                    "px-2.5 py-1 rounded-sm text-xs font-mono font-semibold transition-all cursor-pointer",
                    isSelected
                      ? isCrit
                        ? "bg-red-500 text-white shadow-glow-threat animate-pulse"
                        : "bg-amber-500 text-slate-950"
                      : "text-slate-400 hover:text-white"
                  )}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Right: Transport Controls (Loop, Pause/Resume, Reset) */}
      <div className="flex items-center justify-end gap-2">
        {/* Auto Loop Toggle */}
        <button
          type="button"
          onClick={toggleLoop}
          className={cn(
            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-button text-xs font-mono border transition-all cursor-pointer",
            isLooping
              ? "bg-purple-500/20 border-purple-500/60 text-purple-300"
              : "bg-slate-950 border-slate-800 text-slate-400 hover:text-white"
          )}
        >
          <Repeat
            className={cn("w-3.5 h-3.5", isLooping && "animate-spin")}
          />
          <span>LOOP</span>
        </button>

        {/* Pause / Resume */}
        <button
          type="button"
          disabled={!isAttackActive}
          onClick={togglePause}
          className={cn(
            "inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-button text-xs font-mono border transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed",
            isPaused
              ? "bg-amber-500/20 border-amber-500/60 text-amber-300"
              : "bg-slate-950 border-slate-800 text-slate-300 hover:text-white"
          )}
        >
          {isPaused ? (
            <>
              <Play className="w-3.5 h-3.5 text-emerald-400" />
              <span>RESUME</span>
            </>
          ) : (
            <>
              <Pause className="w-3.5 h-3.5 text-amber-400" />
              <span>PAUSE</span>
            </>
          )}
        </button>

        {/* Reset Simulation Button */}
        <button
          type="button"
          disabled={!isAttackActive}
          onClick={resetSimulation}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-button bg-slate-950 hover:bg-red-500/20 border border-slate-800 hover:border-red-500/50 text-xs font-mono text-slate-300 hover:text-red-300 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>RESET MESH</span>
        </button>
      </div>
    </div>
  );
}
