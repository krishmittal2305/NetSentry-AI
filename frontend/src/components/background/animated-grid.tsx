import React from "react";
import { cn } from "@/utils/cn";

export function AnimatedGrid({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "absolute inset-0 pointer-events-none overflow-hidden z-0",
        className
      )}
    >
      {/* Deep dark slate background to navy aurora gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-[#08111f] to-[#020617] opacity-90" />

      {/* Radial volumetric cyan spotlight */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[500px] rounded-full opacity-25 blur-[140px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(79, 172, 254, 0.4) 0%, rgba(2, 6, 23, 0) 70%)",
        }}
      />

      {/* Asymmetric 12-column architectural grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(79,172,254,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(79,172,254,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)]" />

      {/* Subtle ambient cyan glow bottom aurora */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 w-[1200px] h-[400px] rounded-full opacity-20 blur-[160px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(16, 185, 129, 0.25) 0%, rgba(79, 172, 254, 0.2) 40%, rgba(2, 6, 23, 0) 80%)",
        }}
      />
    </div>
  );
}
