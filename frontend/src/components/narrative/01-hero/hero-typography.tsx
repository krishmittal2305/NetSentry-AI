"use client";

import React, { useEffect, useRef } from "react";
import anime from "animejs";
import { Shield, ArrowRight, Activity, Cpu, Radio } from "lucide-react";
import { AnimatedButton } from "@/components/ui/animated-button";
import { MetricCard } from "@/components/ui/metric-card";
import { HeroTitle, BodyLarge } from "@/components/ui/typography";

const SUBHEADLINE_BADGES = [
  { label: "Real-time Threat Detection", icon: <Activity className="w-3.5 h-3.5 text-sky-400" /> },
  { label: "Explainable AI (SHAP)", icon: <Cpu className="w-3.5 h-3.5 text-purple-400" /> },
  { label: "Traffic Forecasting (Prophet)", icon: <Radio className="w-3.5 h-3.5 text-emerald-400" /> },
  { label: "Enterprise Intelligence", icon: <Shield className="w-3.5 h-3.5 text-blue-400" /> },
];

export function HeroTypography() {
  const headlineRef = useRef<HTMLDivElement>(null);
  const badgesRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timeline = anime.timeline({
      easing: "easeOutExpo",
      duration: 1000,
    });

    timeline
      .add({
        targets: headlineRef.current?.querySelectorAll(".hero-line"),
        opacity: [0, 1],
        translateY: [25, 0],
        delay: anime.stagger(200),
      })
      .add(
        {
          targets: badgesRef.current?.querySelectorAll(".badge-item"),
          opacity: [0, 1],
          scale: [0.9, 1],
          delay: anime.stagger(80),
        },
        "-=600"
      )
      .add(
        {
          targets: ctaRef.current,
          opacity: [0, 1],
          translateY: [15, 0],
        },
        "-=400"
      );

    return () => {
      timeline.pause();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col justify-center space-y-8 lg:pr-8 z-20">
      {/* Live System Beacon */}
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-sky-400/20 backdrop-blur-md w-fit">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="text-xs font-mono text-slate-300 tracking-wide">
          NETSENTRY AI CORE — INGRESS TELEMETRY LIVE
        </span>
      </div>

      {/* Cinematic Staggered Headline */}
      <div ref={headlineRef} className="space-y-3">
        <div className="hero-line">
          <HeroTitle className="text-white">Networks Never Sleep.</HeroTitle>
        </div>
        <div className="hero-line">
          <HeroTitle className="bg-gradient-to-r from-sky-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Neither Does NetSentry AI.
          </HeroTitle>
        </div>
        <div className="hero-line pt-2">
          <BodyLarge className="max-w-xl text-slate-300">
            An interactive documentary and enterprise keynote experience. Descend
            from global telemetry down to the packet level—powered by local-first
            XGBoost classification, SHAP causal explainability, and Prophet 60-period
            traffic forecasting.
          </BodyLarge>
        </div>
      </div>

      {/* Subheadline Feature Pills */}
      <div
        ref={badgesRef}
        className="flex flex-wrap items-center gap-2.5 max-w-xl"
      >
        {SUBHEADLINE_BADGES.map((badge) => (
          <div
            key={badge.label}
            className="badge-item flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/50 border border-slate-700/60 backdrop-blur-md text-xs font-medium text-slate-200 select-none"
          >
            {badge.icon}
            <span>{badge.label}</span>
          </div>
        ))}
      </div>

      {/* Primary Action Buttons */}
      <div ref={ctaRef} className="flex flex-wrap items-center gap-4 pt-2">
        <AnimatedButton
          variant="primary"
          size="lg"
          icon={<ArrowRight className="w-4 h-4" />}
          onClick={() => scrollToSection("08-simulator")}
        >
          Launch SOC
        </AnimatedButton>
        <AnimatedButton
          variant="secondary"
          size="lg"
          onClick={() => scrollToSection("03-architecture")}
        >
          Explore Architecture
        </AnimatedButton>
      </div>

      {/* Floating KPI Metric Cards */}
      <div className="grid grid-cols-3 gap-3 pt-4 max-w-xl">
        <MetricCard
          label="Ingress TPS"
          value={14280}
          unit="flows/s"
          changeValue="12%"
          isPositive={true}
          className="p-3.5"
        />
        <MetricCard
          label="Inference Latency"
          value={0.12}
          unit="ms"
          decimals={2}
          className="p-3.5"
        />
        <MetricCard
          label="Macro-F1 Score"
          value={99.4}
          unit="%"
          decimals={1}
          className="p-3.5"
        />
      </div>
    </div>
  );
}
