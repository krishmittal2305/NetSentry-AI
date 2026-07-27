"use client";

import React from "react";
import {
  ShieldAlert,
  Terminal,
  Cpu,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
} from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";
import { AnimatedButton } from "@/components/ui/animated-button";
import { CardTitle, BodyDefault } from "@/components/ui/typography";
import { type LiveThreatEvent } from "@/mock/intelligence-mock";
import { ThreatBadge } from "@/components/ui/threat-badge";

export interface ThreatDetailDrawerProps {
  event: LiveThreatEvent;
  onOpenShapStudio?: (id: string) => void;
}

/**
 * Expandable Threat Inspection Drawer providing PCAP flow headers,
 * XGBoost confidence attribution, and mitigation execution actions.
 */
export function ThreatDetailDrawer({
  event,
  onOpenShapStudio,
}: ThreatDetailDrawerProps) {
  const isCritical =
    event.severity === "CRITICAL" || event.severity === "HIGH";

  return (
    <GlassCard
      variant="elevated"
      borderStyle={isCritical ? "threat-red" : "cyan"}
      className="p-6 md:p-8"
    >
      {/* Top Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-full bg-slate-900 border border-slate-700">
            <ShieldAlert
              className={`w-5 h-5 ${
                isCritical ? "text-red-400" : "text-sky-400"
              }`}
            />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-slate-400">
                EVENT ID: {event.id}
              </span>
              <span className="text-slate-600 font-mono">•</span>
              <span className="font-mono text-xs text-sky-400">
                {event.timestamp} UTC
              </span>
            </div>
            <CardTitle className="text-xl sm:text-2xl mt-1">
              Inbound {event.family} Attack Vector Flagged
            </CardTitle>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <ThreatBadge family={event.family} size="lg" animatedPulse={true} />
          <div className="px-3 py-1.5 rounded-full bg-slate-950 border border-sky-400/30 text-xs font-mono text-sky-300">
            CONFIDENCE {event.confidence}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
        {/* Left Column: Network Telemetry & PCAP Header (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div>
            <div className="text-xs uppercase tracking-wider font-mono text-slate-400 mb-2">
              FLOW TELEMETRY SPECIFICATION
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-button bg-slate-900/60 border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400">
                  SOURCE IP (ORIGIN)
                </div>
                <div className="text-sm font-mono text-white font-bold mt-0.5">
                  {event.sourceIp}
                </div>
              </div>

              <div className="p-3 rounded-button bg-slate-900/60 border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400">
                  TARGET ENDPOINT
                </div>
                <div className="text-sm font-mono text-sky-300 font-bold mt-0.5">
                  {event.destIp}:{event.destPort}
                </div>
              </div>

              <div className="p-3 rounded-button bg-slate-900/60 border border-slate-800">
                <div className="text-[10px] font-mono text-slate-400">
                  PACKET FREQUENCY
                </div>
                <div className="text-sm font-mono text-white font-bold mt-0.5">
                  {event.packetsPerSec.toLocaleString()} TPS
                </div>
              </div>
            </div>
          </div>

          {/* PCAP Snippet */}
          <div>
            <div className="text-xs uppercase tracking-wider font-mono text-slate-400 mb-2 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-sky-400" />
              <span>SCAPY PCAP RAW HEADER SIGNATURE</span>
            </div>
            <div className="p-3.5 rounded-button bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto">
              <div>
                [ETH] dst=00:1a:2b:3c:4d:5e src=5e:4d:3c:2b:1a:00 type=IPv4
              </div>
              <div className="text-sky-300">
                [IP] version=4 ihl=5 tos=0x0 len=64 id=14280 flags=DF ttl=64
                proto={event.protocol} src={event.sourceIp} dst={event.destIp}
              </div>
              <div className="text-emerald-400">
                [{event.protocol}] sport=54210 dport={event.destPort} seq=0x429180
                ack=0x0 flags=SYN window=65535
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: SHAP Explainability Summary & Actions (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6 p-5 rounded-widget bg-slate-950/70 border border-slate-800">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-mono text-slate-400">
                SHAP EXPLAINABILITY WATERFALL SUMMARY
              </span>
              <Cpu className="w-4 h-4 text-purple-400" />
            </div>

            <BodyDefault className="text-slate-200 text-xs sm:text-sm">
              <strong className="text-white">Why flagged: </strong>
              {event.shapSummary}
            </BodyDefault>

            <div className="p-3 rounded-button bg-slate-900/50 border border-slate-800/80 flex items-center gap-2 text-xs font-mono text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                Empirically validated by NetSentry XGBoost model (Macro-F1 99.4%)
              </span>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <AnimatedButton
              variant={isCritical ? "danger" : "primary"}
              size="md"
              className="w-full justify-center"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Confirm Mitigation ({event.actionTaken})
            </AnimatedButton>

            {onOpenShapStudio && (
              <button
                type="button"
                onClick={() => onOpenShapStudio(event.id)}
                className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-mono text-sky-400 hover:text-sky-300 transition-colors"
              >
                <span>INSPECT IN SHAP EXPLAINABLE AI STUDIO</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
