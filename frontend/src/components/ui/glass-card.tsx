import React from "react";
import { cn } from "@/utils/cn";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "elevated" | "interactive" | "subtle";
  borderStyle?: "specular" | "cyan" | "threat-red" | "none";
  className?: string;
}

/**
 * Reusable Glass Panel component providing optical depth, frosted background blur,
 * and simulated overhead specular studio lighting.
 */
export function GlassCard({
  children,
  variant = "default",
  borderStyle = "specular",
  className,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "relative rounded-panel overflow-hidden transition-all duration-300",
        // Background opacity & blur variants
        variant === "default" &&
          "bg-slate-900/50 backdrop-blur-xl shadow-glass-panel",
        variant === "elevated" &&
          "bg-slate-900/75 backdrop-blur-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)]",
        variant === "interactive" &&
          "bg-slate-900/50 backdrop-blur-xl shadow-glass-panel hover:-translate-y-1 hover:bg-slate-900/70 hover:shadow-glow-cyan cursor-pointer",
        variant === "subtle" &&
          "bg-slate-950/40 backdrop-blur-md shadow-lg",
        // Border treatments
        borderStyle === "specular" &&
          "border border-sky-400/15 shadow-inner-specular",
        borderStyle === "cyan" &&
          "border border-sky-400/40 shadow-glow-cyan",
        borderStyle === "threat-red" &&
          "border border-red-500/40 shadow-glow-threat",
        borderStyle === "none" && "border-none",
        className
      )}
      {...props}
    >
      {/* Top Specular Reflection Highlight */}
      {borderStyle !== "none" && (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-sky-300/25 to-transparent pointer-events-none"
        />
      )}
      {children}
    </div>
  );
}
