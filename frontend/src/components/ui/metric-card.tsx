"use client";

import React, { useEffect, useRef } from "react";
import anime from "animejs";
import { cn } from "@/utils/cn";
import { GlassCard } from "@/components/ui/glass-card";

export interface MetricCardProps {
  label: string;
  value: number;
  unit?: string;
  changeValue?: string;
  isPositive?: boolean;
  prefix?: string;
  decimals?: number;
  className?: string;
  animateValue?: boolean;
}

/**
 * Enterprise Metric Card with hardware-accelerated numeric counting via anime.js,
 * optical depth, and optional KPI delta indicators.
 */
export function MetricCard({
  label,
  value,
  unit,
  changeValue,
  isPositive = true,
  prefix = "",
  decimals = 0,
  className,
  animateValue = true,
}: MetricCardProps) {
  const numberRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!animateValue || !numberRef.current) return;

    const targetObj = { val: 0 };
    const anim = anime({
      targets: targetObj,
      val: value,
      duration: 1200,
      easing: "easeOutExpo",
      update: () => {
        if (numberRef.current) {
          const formatted =
            prefix +
            targetObj.val.toLocaleString("en-US", {
              minimumFractionDigits: decimals,
              maximumFractionDigits: decimals,
            });
          numberRef.current.textContent = formatted;
        }
      },
    });

    return () => {
      anim.pause();
    };
  }, [value, prefix, decimals, animateValue]);

  const formattedStatic =
    prefix +
    value.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });

  return (
    <GlassCard
      variant="default"
      borderStyle="specular"
      className={cn("p-5 flex flex-col justify-between group", className)}
    >
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-wider font-mono text-slate-400">
          {label}
        </span>
        {changeValue && (
          <span
            className={cn(
              "text-[11px] font-mono px-2 py-0.5 rounded-full border",
              isPositive
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                : "bg-red-500/10 text-red-400 border-red-500/30"
            )}
          >
            {isPositive ? "↑" : "↓"} {changeValue}
          </span>
        )}
      </div>

      <div className="mt-3 flex items-baseline gap-1.5">
        <span
          ref={numberRef}
          className="text-3xl lg:text-4xl font-display font-bold text-white tracking-tight group-hover:text-sky-300 transition-colors"
        >
          {formattedStatic}
        </span>
        {unit && (
          <span className="text-sm font-mono text-slate-400">{unit}</span>
        )}
      </div>

      {/* Subtle bottom glow strip on hover */}
      <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-transparent via-sky-400/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </GlassCard>
  );
}
