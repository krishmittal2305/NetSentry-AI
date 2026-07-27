"use client";

import React from "react";
import { cn } from "@/utils/cn";

export interface AnimatedButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "ghost";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  active?: boolean;
}

/**
 * Tactile Animated CTA Button with 3D button depression physics,
 * electric cyan/threat glowing borders, and accessible focus outlines.
 */
export function AnimatedButton({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "right",
  active = false,
  className,
  ...props
}: AnimatedButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "relative inline-flex items-center justify-center font-semibold rounded-button transition-all duration-300 select-none focus:outline-none focus:ring-2 focus:ring-sky-400 focus:ring-offset-2 focus:ring-offset-slate-950 active:translate-y-[1px]",
        // Size variants
        size === "sm" && "px-3 py-1.5 text-xs gap-1.5",
        size === "md" && "px-5 py-2.5 text-sm gap-2",
        size === "lg" && "px-7 py-3.5 text-base gap-2.5",
        // Color / Glow variants
        variant === "primary" &&
          "bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-[0_0_25px_rgba(79,172,254,0.35)] hover:shadow-[0_0_35px_rgba(79,172,254,0.6)] hover:-translate-y-0.5 border border-sky-300/30",
        variant === "secondary" &&
          "bg-slate-900/60 text-slate-100 border border-sky-400/20 hover:border-sky-400/50 hover:bg-slate-800/80 backdrop-blur-md hover:-translate-y-0.5",
        variant === "danger" &&
          "bg-red-500/10 text-red-400 border border-red-500/40 hover:bg-red-500/20 hover:shadow-glow-threat hover:-translate-y-0.5",
        variant === "ghost" &&
          "bg-transparent text-slate-300 hover:text-white hover:bg-slate-800/40",
        // Active state lock
        active &&
          "ring-2 ring-sky-400 bg-sky-500/20 text-sky-200 border-sky-400 shadow-glow-cyan",
        className
      )}
      {...props}
    >
      {icon && iconPosition === "left" && (
        <span className="inline-block transition-transform duration-200 group-hover:-translate-x-0.5">
          {icon}
        </span>
      )}
      <span>{children}</span>
      {icon && iconPosition === "right" && (
        <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
          {icon}
        </span>
      )}
    </button>
  );
}
