"use client";

import React from "react";
import {
  Shield,
  Zap,
  Radar,
  Bug,
  Key,
  Flame,
  Globe,
  HelpCircle,
  ChevronRight,
  ShieldAlert,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { type LiveThreatEvent, type SeverityLevel } from "@/mock/intelligence-mock";
import { ThreatBadge } from "@/components/ui/threat-badge";
import { THREAT_COLOR_MAP } from "@/tokens/design-system";

export interface ThreatRowProps {
  event: LiveThreatEvent;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const FAMILY_ICONS: Record<string, React.ReactNode> = {
  Benign: <Shield className="w-4 h-4 text-emerald-400" />,
  DDoS: <Zap className="w-4 h-4 text-red-400" />,
  PortScan: <Radar className="w-4 h-4 text-amber-400" />,
  DoS: <Flame className="w-4 h-4 text-orange-400" />,
  "Brute Force": <Key className="w-4 h-4 text-purple-400" />,
  Botnet: <Bug className="w-4 h-4 text-pink-400" />,
  "Web Attack": <Globe className="w-4 h-4 text-violet-400" />,
  Other: <HelpCircle className="w-4 h-4 text-slate-400" />,
};

const SEVERITY_BADGES: Record<SeverityLevel, { className: string }> = {
  CRITICAL: {
    className: "bg-red-500/20 text-red-300 border-red-500/50 shadow-glow-threat",
  },
  HIGH: {
    className: "bg-orange-500/20 text-orange-300 border-orange-500/50",
  },
  MEDIUM: {
    className: "bg-amber-500/20 text-amber-300 border-amber-500/40",
  },
  LOW: {
    className: "bg-blue-500/15 text-blue-300 border-blue-500/40",
  },
  INFO: {
    className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/40",
  },
};

/**
 * Reusable ThreatRow component with severity badges, confidence ring indicator,
 * and sliding entry animation.
 */
export function ThreatRow({ event, isSelected, onSelect }: ThreatRowProps) {
  const isCritical = event.severity === "CRITICAL";

  return (
    <tr
      onClick={() => onSelect(event.id)}
      className={cn(
        "group cursor-pointer border-b border-slate-800/80 transition-all duration-200 select-none",
        isSelected
          ? "bg-slate-800/80 border-sky-400 shadow-glow-cyan"
          : "hover:bg-slate-900/70"
      )}
    >
      {/* Timestamp & Alert ID */}
      <td className="py-3 px-4 font-mono text-xs text-slate-400 whitespace-nowrap">
        <div className="flex items-center gap-2">
          {isCritical && (
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
          )}
          <span className="text-white font-semibold">{event.timestamp}</span>
          <span className="text-slate-500">#{event.id.split("-")[1]}</span>
        </div>
      </td>

      {/* Threat Family & Icon */}
      <td className="py-3 px-4 whitespace-nowrap">
        <div className="flex items-center gap-2.5">
          <span className="p-1.5 rounded-full bg-slate-800/80 border border-slate-700/80">
            {FAMILY_ICONS[event.family] || <ShieldAlert className="w-4 h-4" />}
          </span>
          <ThreatBadge
            family={event.family}
            size="sm"
            showDot={false}
            animatedPulse={isCritical}
          />
        </div>
      </td>

      {/* Severity Badge */}
      <td className="py-3 px-4 whitespace-nowrap">
        <span
          className={cn(
            "px-2 py-0.5 rounded-pill border font-mono text-[11px] font-bold tracking-wider",
            SEVERITY_BADGES[event.severity].className
          )}
        >
          {event.severity}
        </span>
      </td>

      {/* Confidence Ring Indicator */}
      <td className="py-3 px-4 whitespace-nowrap">
        <div className="flex items-center gap-2">
          <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${event.confidence}%`,
                backgroundColor: THREAT_COLOR_MAP[event.family] || "#4facfe",
              }}
            />
          </div>
          <span className="font-mono text-xs text-slate-200 font-semibold">
            {event.confidence}%
          </span>
        </div>
      </td>

      {/* Source IP -> Dest IP : Port */}
      <td className="py-3 px-4 font-mono text-xs text-slate-300 whitespace-nowrap">
        <div className="flex items-center gap-1.5">
          <span>{event.sourceIp}</span>
          <span className="text-slate-500">→</span>
          <span className="text-sky-300">
            :{event.destPort} ({event.protocol})
          </span>
        </div>
      </td>

      {/* Packet Rate */}
      <td className="py-3 px-4 font-mono text-xs text-slate-300 whitespace-nowrap text-right">
        <span>{event.packetsPerSec.toLocaleString()}</span>{" "}
        <span className="text-slate-500 text-[10px]">TPS</span>
      </td>

      {/* Action Chip */}
      <td className="py-3 px-4 whitespace-nowrap text-right">
        <span
          className={cn(
            "px-2 py-0.5 rounded-full text-[10px] font-mono font-semibold border",
            event.actionTaken === "AUTO_BLOCKED" &&
              "bg-red-500/10 text-red-400 border-red-500/30",
            event.actionTaken === "QUARANTINED" &&
              "bg-amber-500/10 text-amber-400 border-amber-500/30",
            event.actionTaken === "SOC_ALERTED" &&
              "bg-purple-500/10 text-purple-400 border-purple-500/30",
            event.actionTaken === "ALLOWED" &&
              "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
          )}
        >
          {event.actionTaken}
        </span>
      </td>

      {/* Expand Caret */}
      <td className="py-3 px-2 text-slate-500 group-hover:text-sky-400 transition-colors">
        <ChevronRight
          className={cn(
            "w-4 h-4 transition-transform",
            isSelected && "rotate-90 text-sky-400"
          )}
        />
      </td>
    </tr>
  );
}
