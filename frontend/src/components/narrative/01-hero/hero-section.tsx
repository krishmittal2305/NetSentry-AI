import React from "react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { HeroTypography } from "./hero-typography";
import { HeroGlobeCanvas } from "./hero-globe-canvas";

/**
 * Section 01: The Global Network Surface (Hero)
 * Assembles an Apple Keynote / Palantir atmosphere with 3D orbital sphere,
 * staggered typography reveal, and live SOC telemetry cards.
 */
export function HeroSection() {
  return (
    <SectionWrapper
      id="01-hero"
      background="transparent"
      className="pt-28 pb-20 md:py-32"
      containerClassName="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center"
    >
      {/* Left Column: Staggered Typography, Badges, CTAs, and KPIs (7 Cols) */}
      <div className="lg:col-span-7 order-2 lg:order-1">
        <HeroTypography />
      </div>

      {/* Right Column: 3D Interactive Network Sphere Canvas (5 Cols) */}
      <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center">
        <HeroGlobeCanvas />
      </div>
    </SectionWrapper>
  );
}
