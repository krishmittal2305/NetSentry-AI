"use client";

import React from "react";
import { HeroContent } from "./hero-typography";
import { HeroGlobeCanvas } from "./hero-globe-canvas";

/**
 * Hero Section — Full-width centered layout with the 3D globe
 * as an atmospheric backdrop behind confident, centered typography.
 */
export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden"
    >
      {/* 3D Globe — atmospheric backdrop */}
      <div className="absolute inset-0 z-0 flex items-center justify-center opacity-50 pointer-events-none">
        <HeroGlobeCanvas />
      </div>

      {/* Radial gradient overlay for text readability */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, #020617 75%)",
        }}
      />

      {/* Content — centered, on top */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-6">
        <HeroContent />
      </div>

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#020617] to-transparent z-[2] pointer-events-none" />
    </section>
  );
}
