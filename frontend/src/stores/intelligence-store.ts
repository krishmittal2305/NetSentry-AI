"use client";

import { create } from "zustand";
import { type ThreatFamily } from "@/tokens/design-system";
import {
  type LiveThreatEvent,
  type IntelligenceKpis,
  type AttackDistributionItem,
  type ThreatTimelinePoint,
  type SeverityLevel,
  INITIAL_THREAT_FEED,
  INITIAL_INTELLIGENCE_KPIS,
  INITIAL_ATTACK_DISTRIBUTION,
  INITIAL_THREAT_TIMELINE,
  generateRandomThreatEvent,
} from "@/mock/intelligence-mock";

interface IntelligenceState {
  threats: LiveThreatEvent[];
  kpis: IntelligenceKpis;
  attackDistribution: AttackDistributionItem[];
  timeline: ThreatTimelinePoint[];
  selectedThreatId: string;
  searchQuery: string;
  familyFilter: ThreatFamily | "ALL";
  severityFilter: SeverityLevel | "ALL";
  isLiveStreaming: boolean;
  eventCount: number;

  // Actions
  setSelectedThreatId: (id: string) => void;
  setSearchQuery: (query: string) => void;
  setFamilyFilter: (family: ThreatFamily | "ALL") => void;
  setSeverityFilter: (severity: SeverityLevel | "ALL") => void;
  toggleLiveStream: () => void;
  simulateNewEvent: () => void;
}

export const useIntelligenceStore = create<IntelligenceState>((set, get) => ({
  threats: INITIAL_THREAT_FEED,
  kpis: INITIAL_INTELLIGENCE_KPIS,
  attackDistribution: INITIAL_ATTACK_DISTRIBUTION,
  timeline: INITIAL_THREAT_TIMELINE,
  selectedThreatId: "ALRT-8902",
  searchQuery: "",
  familyFilter: "ALL",
  severityFilter: "ALL",
  isLiveStreaming: true,
  eventCount: 0,

  setSelectedThreatId: (id) => set({ selectedThreatId: id }),
  setSearchQuery: (query) => set({ searchQuery: query }),
  setFamilyFilter: (family) => set({ familyFilter: family }),
  setSeverityFilter: (severity) => set({ severityFilter: severity }),
  toggleLiveStream: () =>
    set((state) => ({ isLiveStreaming: !state.isLiveStreaming })),

  simulateNewEvent: () => {
    const { threats, kpis, eventCount, timeline } = get();
    const nextEvent = generateRandomThreatEvent(eventCount + 1);

    const isThreat = nextEvent.family !== "Benign";
    const updatedThreats = [nextEvent, ...threats.slice(0, 19)]; // Keep latest 20 rows

    // Update KPI counters
    const nextActiveThreats = isThreat
      ? kpis.activeThreatsCount + 1
      : kpis.activeThreatsCount;
    const nextTps =
      14000 + Math.floor(Math.sin(Date.now() / 2000) * 800) + Math.floor(Math.random() * 400);

    const updatedKpis: IntelligenceKpis = {
      ...kpis,
      activeThreatsCount: nextActiveThreats,
      liveIngressTps: nextTps,
    };

    // Update timeline last point
    const nextTimeline = [...timeline];
    if (nextTimeline.length > 0 && isThreat) {
      const lastIdx = nextTimeline.length - 1;
      const lastPt = nextTimeline[lastIdx];
      nextTimeline[lastIdx] = {
        ...lastPt,
        ddos: nextEvent.family === "DDoS" ? lastPt.ddos + 1 : lastPt.ddos,
        portScan:
          nextEvent.family === "PortScan"
            ? lastPt.portScan + 1
            : lastPt.portScan,
        botnet: nextEvent.family === "Botnet" ? lastPt.botnet + 1 : lastPt.botnet,
        bruteForce:
          nextEvent.family === "Brute Force"
            ? lastPt.bruteForce + 1
            : lastPt.bruteForce,
        totalThreats: lastPt.totalThreats + 1,
      };
    }

    set({
      threats: updatedThreats,
      kpis: updatedKpis,
      timeline: nextTimeline,
      eventCount: eventCount + 1,
    });
  },
}));
