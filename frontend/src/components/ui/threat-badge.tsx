import React from "react";
import { cn } from "@/utils/cn";
import { type ThreatFamily } from "@/tokens/design-system";

export interface ThreatBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  family: ThreatFamily;
  size?: "sm" | "md" | "lg";
  showDot?: boolean;
  animatedPulse?: boolean;
  className?: string;
}

/**
 * Reusable ThreatBadge categorizing attack families according to CICIDS2017 taxonomy
 * with semantic dark-mode HSL/HEX color mappings.
 */
export function ThreatBadge({
  family,
  size = "md",
  showDot = true,
  animatedPulse = false,
  className,
  ...props
}: ThreatBadgeProps) {
  const isCritical =
    family === "DDoS" || family === "Botnet" || family === "Brute Force";
  const isBenign = family === "Benign";

  return (
    <span
      className={cn(
        "inline-flex items-center font-mono font-semibold rounded-pill border select-none transition-colors",
        // Sizes
        size === "sm" && "px-2 py-0.5 text-[11px] gap-1.5",
        size === "md" && "px-2.5 py-1 text-xs gap-1.5",
        size === "lg" && "px-3.5 py-1.5 text-sm gap-2",
        // Colors by family
        isBenign &&
          "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
        family === "DDoS" &&
          "bg-red-500/15 text-red-400 border-red-500/40",
        family === "PortScan" &&
          "bg-amber-500/15 text-amber-400 border-amber-500/40",
        family === "DoS" &&
          "bg-orange-500/15 text-orange-400 border-orange-500/40",
        family === "Brute Force" &&
          "bg-purple-500/15 text-purple-400 border-purple-500/40",
        family === "Botnet" &&
          "bg-pink-500/15 text-pink-400 border-pink-500/40",
        family === "Web Attack" &&
          "bg-violet-500/15 text-violet-400 border-violet-500/40",
        family === "Other" &&
          "bg-slate-500/15 text-slate-300 border-slate-500/30",
        className
      )}
      {...props}
    >
      {showDot && (
        <span
          className={cn(
            "w-1.5 h-1.5 rounded-full",
            isBenign && "bg-emerald-400",
            family === "DDoS" && "bg-red-500",
            family === "PortScan" && "bg-amber-400",
            family === "DoS" && "bg-orange-400",
            family === "Brute Force" && "bg-purple-400",
            family === "Botnet" && "bg-pink-400",
            family === "Web Attack" && "bg-violet-400",
            family === "Other" && "bg-slate-400",
            animatedPulse && isCritical && "animate-ping"
          )}
        />
      )}
      <span>{family.toUpperCase()}</span>
    </span>
  );
}
