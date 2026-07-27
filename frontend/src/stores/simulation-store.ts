"use client";

import { create } from "zustand";
import {
  type SimulationType,
  type SimulationSpeed,
  type SimulationIntensity,
  SIMULATION_PROFILES,
} from "@/mock/simulator-mock";

const INTENSITY_MULTIPLIERS: Record<SimulationIntensity, number> = {
  LOW: 0.6,
  MEDIUM: 1.0,
  HIGH: 1.6,
  CRITICAL: 2.5,
};

interface SimulationState {
  activeType: SimulationType;
  speed: SimulationSpeed;
  intensity: SimulationIntensity;
  isLooping: boolean;
  isPaused: boolean;
  tpsSurge: number;
  latencySpikeMs: number;
  anomalyBoost: number;
  affectedNodeIds: readonly string[];

  // Actions
  startSimulation: (type: SimulationType) => void;
  setSpeed: (speed: SimulationSpeed) => void;
  setIntensity: (intensity: SimulationIntensity) => void;
  toggleLoop: () => void;
  togglePause: () => void;
  resetSimulation: () => void;
}

export const useSimulationStore = create<SimulationState>((set, get) => ({
  activeType: "NONE",
  speed: "1x",
  intensity: "MEDIUM",
  isLooping: false,
  isPaused: false,
  tpsSurge: 0,
  latencySpikeMs: 0,
  anomalyBoost: 0,
  affectedNodeIds: [],

  startSimulation: (type) => {
    const { intensity } = get();
    const profile = SIMULATION_PROFILES[type];
    const mult = INTENSITY_MULTIPLIERS[intensity];

    set({
      activeType: type,
      isPaused: false,
      tpsSurge: Math.round(profile.baseTpsSurge * mult),
      latencySpikeMs: Number((profile.baseLatencySpikeMs * mult).toFixed(1)),
      anomalyBoost: Number(
        Math.min(0.99, profile.anomalyScoreBoost * mult).toFixed(2)
      ),
      affectedNodeIds: profile.affectedNodeIds,
    });
  },

  setSpeed: (speed) => set({ speed }),

  setIntensity: (intensity) => {
    const { activeType } = get();
    const profile = SIMULATION_PROFILES[activeType];
    const mult = INTENSITY_MULTIPLIERS[intensity];

    set({
      intensity,
      tpsSurge: Math.round(profile.baseTpsSurge * mult),
      latencySpikeMs: Number((profile.baseLatencySpikeMs * mult).toFixed(1)),
      anomalyBoost: Number(
        Math.min(0.99, profile.anomalyScoreBoost * mult).toFixed(2)
      ),
    });
  },

  toggleLoop: () => set((state) => ({ isLooping: !state.isLooping })),

  togglePause: () => set((state) => ({ isPaused: !state.isPaused })),

  resetSimulation: () => {
    set({
      activeType: "NONE",
      isPaused: false,
      tpsSurge: 0,
      latencySpikeMs: 0,
      anomalyBoost: 0,
      affectedNodeIds: [],
    });
  },
}));
