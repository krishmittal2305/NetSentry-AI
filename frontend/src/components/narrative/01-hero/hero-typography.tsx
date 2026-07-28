"use client";

import React, { useEffect, useRef } from "react";
import anime from "animejs";
import { ArrowRight, Github } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const HERO_STATS = [
  { value: "99.8%", label: "Detection Precision" },
  { value: "0.12ms", label: "Inference Latency" },
  { value: "78", label: "Feature Dimensions" },
];

export function HeroContent() {
  const containerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const tl = anime.timeline({ easing: "easeOutExpo" });

    tl.add({
      targets: containerRef.current.querySelectorAll(".hero-animate"),
      opacity: [0, 1],
      translateY: [30, 0],
      delay: anime.stagger(120),
      duration: 1000,
    });

    return () => { tl.pause(); };
  }, []);

  return (
    <div ref={containerRef} className="flex flex-col items-center text-center space-y-8">
      {/* Status pill */}
      <div className="hero-animate opacity-0 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-700/50 backdrop-blur-md">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="text-xs font-mono text-slate-400 tracking-wide">
          System Online · XGBoost v2.4
        </span>
      </div>

      {/* Headline */}
      <div className="hero-animate opacity-0 space-y-4">
        <h1 className="font-display font-extrabold text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-white leading-[1.05]">
          Detect. Explain.
          <br />
          <span className="text-gradient">Predict.</span>
        </h1>
      </div>

      {/* Subheadline */}
      <p className="hero-animate opacity-0 text-lg sm:text-xl text-slate-400 max-w-2xl leading-relaxed font-body">
        AI-powered network intrusion detection that doesn't just flag threats — it tells you
        exactly <span className="text-slate-200 font-medium">why</span> they were flagged and
        what's coming <span className="text-slate-200 font-medium">next</span>.
      </p>

      {/* CTA Buttons */}
      <div className="hero-animate opacity-0 flex flex-wrap items-center justify-center gap-4 pt-2">
        <Link
          href="/platform"
          className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-slate-950 font-semibold text-sm transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:scale-[1.02] active:scale-[0.98]"
        >
          <span>Explore Platform</span>
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </Link>

        <a
          href="https://github.com/krishmittal2305/NetSentry-AI"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-slate-700 text-slate-300 font-semibold text-sm transition-all hover:border-slate-500 hover:text-white hover:bg-slate-900/50"
        >
          <Github className="w-4 h-4" />
          <span>View on GitHub</span>
        </a>
      </div>

      {/* Animated Stats */}
      <div className="hero-animate opacity-0 flex items-center gap-8 sm:gap-12 pt-8">
        {HERO_STATS.map((stat, i) => (
          <div key={stat.label} className="flex flex-col items-center">
            <span className="text-2xl sm:text-3xl font-display font-bold text-white tracking-tight">
              {stat.value}
            </span>
            <span className="text-xs font-mono text-slate-500 mt-1 tracking-wide uppercase">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Network scan divider */}
      <div className="hero-animate opacity-0 w-full max-w-md mx-auto pt-4">
        <div className="network-divider" />
      </div>
    </div>
  );
}
