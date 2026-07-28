"use client";

import React from "react";

/**
 * High-performance CSS grain overlay preventing OLED banding
 * on dark #020617 gradients without CPU-heavy SVG feTurbulence shaders.
 */
export function NoiseLayer() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-50 opacity-[0.018] mix-blend-overlay"
      style={{
        backgroundImage: `radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 0)`,
        backgroundSize: "24px 24px",
      }}
    />
  );
}
