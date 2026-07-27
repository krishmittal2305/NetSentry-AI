"use client";

import React, { useEffect } from "react";
import {
  Search,
  Filter,
  ShieldAlert,
  Play,
  Pause,
  PlusCircle,
} from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { SectionTitle, BodyLarge } from "@/components/ui/typography";
import { GlassCard } from "@/components/ui/glass-card";
import { ThreatRow } from "./threat-row";
import { ThreatDetailDrawer } from "./threat-detail-drawer";
import { KpiStrip } from "./kpi-strip";
import { AttackDistribution } from "./attack-distribution";
import { ThreatTimeline } from "./threat-timeline";
import { useIntelligenceStore } from "@/stores/intelligence-store";
import { type ThreatFamily } from "@/tokens/design-system";
import { type SeverityLevel } from "@/mock/intelligence-mock";

const FAMILY_FILTERS: (ThreatFamily | "ALL")[] = [
  "ALL",
  "DDoS",
  "PortScan",
  "DoS",
  "Brute Force",
  "Botnet",
  "Web Attack",
  "Benign",
];

const SEVERITY_FILTERS: (SeverityLevel | "ALL")[] = [
  "ALL",
  "CRITICAL",
  "HIGH",
  "MEDIUM",
  "LOW",
  "INFO",
];

export interface ThreatIntelligenceSectionProps {
  onOpenShapStudio?: (id: string) => void;
}

/**
 * Section 04: Live Threat Intelligence (Enterprise Security Operations Center)
 * Renders real-time telemetry, sliding threat feed table, animated KPI strip,
 * attack distribution breakdown, and rolling Plotly threat timeline.
 */
export function ThreatIntelligenceSection({
  onOpenShapStudio,
}: ThreatIntelligenceSectionProps) {
  const {
    threats,
    kpis,
    attackDistribution,
    timeline,
    selectedThreatId,
    searchQuery,
    familyFilter,
    severityFilter,
    isLiveStreaming,
    setSelectedThreatId,
    setSearchQuery,
    setFamilyFilter,
    setSeverityFilter,
    toggleLiveStream,
    simulateNewEvent,
  } = useIntelligenceStore();

  // Simulate real-time continuous threat feed arrival every 2.2 seconds
  useEffect(() => {
    if (!isLiveStreaming) return;

    const timer = setInterval(() => {
      simulateNewEvent();
    }, 2200);

    return () => clearInterval(timer);
  }, [isLiveStreaming, simulateNewEvent]);

  // Filtered threats list
  const filteredThreats = threats.filter((event) => {
    const matchesSearch =
      searchQuery === "" ||
      event.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.sourceIp.includes(searchQuery) ||
      event.destIp.includes(searchQuery) ||
      event.family.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFamily =
      familyFilter === "ALL" || event.family === familyFilter;
    const matchesSeverity =
      severityFilter === "ALL" || event.severity === severityFilter;

    return matchesSearch && matchesFamily && matchesSeverity;
  });

  const selectedEvent =
    threats.find((t) => t.id === selectedThreatId) || threats[0];

  return (
    <SectionWrapper
      id="04-threat-feed"
      background="elevated"
      className="py-24 md:py-32"
    >
      {/* Section Header */}
      <div className="max-w-4xl space-y-4 mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-xs font-mono text-red-400">
          <span>04 / LIVE THREAT INTELLIGENCE — REAL-TIME SOC ENGINE</span>
        </div>
        <SectionTitle>
          Continuous multi-vector threat triage. Sub-millisecond response.
        </SectionTitle>
        <BodyLarge>
          Experience walking into an active Security Operations Center. Every
          second new ingress flows are evaluated by XGBoost, flagged by family,
          and scored for automated mitigation.
        </BodyLarge>
      </div>

      {/* KPI Banner Strip */}
      <div className="mb-8">
        <KpiStrip
          kpis={kpis}
          isLive={isLiveStreaming}
          onToggleLive={toggleLiveStream}
        />
      </div>

      {/* Main Grid: Threat Table & Inspector (8 Cols) vs. Analytics Widgets (4 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 8 Cols: Threat Table, Toolbar, & Expanded Detail Drawer */}
        <div className="lg:col-span-8 space-y-6">
          {/* Search & Filter Toolbar */}
          <GlassCard
            variant="subtle"
            borderStyle="specular"
            className="p-4 space-y-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search Event ID, Origin IP, Protocol..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900/80 border border-slate-700/80 rounded-button pl-10 pr-4 py-2 text-xs font-mono text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400"
                />
              </div>

              {/* Action Toolbar Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={simulateNewEvent}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-button bg-sky-500/15 border border-sky-400/40 text-xs font-mono text-sky-300 hover:bg-sky-500/25 transition-colors"
                >
                  <PlusCircle className="w-3.5 h-3.5" />
                  <span>INJECT ATTACK FLOW</span>
                </button>
                <button
                  type="button"
                  onClick={toggleLiveStream}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-button bg-slate-800 border border-slate-700 text-xs font-mono text-slate-300 hover:text-white transition-colors"
                >
                  {isLiveStreaming ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>PAUSE STREAM</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-emerald-400" />
                      <span>RESUME</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Attack Family Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] font-mono text-slate-400 flex items-center gap-1 mr-1">
                <Filter className="w-3.5 h-3.5 text-sky-400" />
                <span>FAMILY:</span>
              </span>
              {FAMILY_FILTERS.map((fam) => (
                <button
                  key={fam}
                  type="button"
                  onClick={() => setFamilyFilter(fam)}
                  className={`px-2.5 py-1 rounded-full text-xs font-mono transition-colors ${
                    familyFilter === fam
                      ? "bg-sky-500 text-white font-bold shadow-glow-cyan"
                      : "bg-slate-900/60 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {fam.toUpperCase()}
                </button>
              ))}
            </div>

            {/* Severity Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800/80">
              <span className="text-[11px] font-mono text-slate-400 mr-2">
                SEVERITY:
              </span>
              {SEVERITY_FILTERS.map((sev) => (
                <button
                  key={sev}
                  type="button"
                  onClick={() => setSeverityFilter(sev)}
                  className={`px-2.5 py-0.5 rounded-full text-[11px] font-mono transition-colors ${
                    severityFilter === sev
                      ? "bg-red-500/20 text-red-300 border border-red-500/50 font-bold"
                      : "bg-slate-900/60 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
          </GlassCard>

          {/* Live Threat Table */}
          <GlassCard variant="default" borderStyle="specular" className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 bg-slate-950/80 text-[11px] font-mono uppercase text-slate-400 tracking-wider">
                    <th className="py-3 px-4">Timestamp / ID</th>
                    <th className="py-3 px-4">Attack Family</th>
                    <th className="py-3 px-4">Severity</th>
                    <th className="py-3 px-4">Confidence</th>
                    <th className="py-3 px-4">Origin → Destination</th>
                    <th className="py-3 px-4 text-right">Rate (TPS)</th>
                    <th className="py-3 px-4 text-right">Mitigation</th>
                    <th className="py-3 px-2" />
                  </tr>
                </thead>
                <tbody>
                  {filteredThreats.length > 0 ? (
                    filteredThreats.map((event) => (
                      <ThreatRow
                        key={event.id}
                        event={event}
                        isSelected={event.id === selectedThreatId}
                        onSelect={setSelectedThreatId}
                      />
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan={8}
                        className="py-8 text-center font-mono text-xs text-slate-500"
                      >
                        NO THREAT EVENTS MATCHING CURRENT SEARCH / FILTER CRITERIA
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </GlassCard>

          {/* Selected Threat Inspection Drawer */}
          {selectedEvent && (
            <div className="pt-2">
              <ThreatDetailDrawer
                event={selectedEvent}
                onOpenShapStudio={onOpenShapStudio}
              />
            </div>
          )}
        </div>

        {/* Right 4 Cols: Attack Distribution Breakdown & Rolling Timeline */}
        <div className="lg:col-span-4 space-y-6">
          <AttackDistribution items={attackDistribution} />
          <ThreatTimeline timeline={timeline} />
        </div>
      </div>
    </SectionWrapper>
  );
}
