"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { cn } from "@/utils/cn";

/**
 * Dynamic AnimatedGrid — the grid accent color changes based on the current route,
 * creating a subtle network-themed atmosphere unique to each section.
 */
export function AnimatedGrid({ className }: { className?: string }) {
  const pathname = usePathname();

  // Dynamic color per route
  const getAccentColor = () => {
    if (pathname?.startsWith("/soc-demo")) return "239, 68, 68"; // red
    if (pathname?.startsWith("/analytics")) return "168, 85, 247"; // purple
    if (pathname?.startsWith("/platform")) return "16, 185, 129"; // emerald
    if (pathname?.startsWith("/documentation")) return "56, 189, 248"; // light cyan
    if (pathname?.startsWith("/about")) return "16, 185, 129"; // emerald
    return "79, 172, 254"; // default cyan
  };

  const accent = getAccentColor();

  return (
    <div
      aria-hidden="true"
      className={cn(
        "fixed inset-0 pointer-events-none overflow-hidden z-0 transition-colors duration-1000",
        className
      )}
    >
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#08111f] to-[#020617] opacity-90" />

      {/* Dynamic radial spotlight */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] rounded-full opacity-20 pointer-events-none transition-all duration-1000"
        style={{
          background: `radial-gradient(circle, rgba(${accent}, 0.3) 0%, rgba(2, 6, 23, 0) 70%)`,
        }}
      />

      {/* Grid lines */}
      <div
        className="absolute inset-0 transition-all duration-1000"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(${accent}, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(${accent}, 0.03) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(ellipse 60% 50% at 50% 40%, #000 70%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 60% 50% at 50% 40%, #000 70%, transparent 100%)",
        }}
      />

      {/* Bottom aurora */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 w-[1200px] h-[400px] rounded-full opacity-15 pointer-events-none transition-all duration-1000"
        style={{
          background: `radial-gradient(circle, rgba(${accent}, 0.2) 0%, rgba(2, 6, 23, 0) 70%)`,
        }}
      />
    </div>
  );
}
