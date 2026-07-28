"use client";

import React from "react";
import { Play, Layers, Github, ArrowUpRight } from "lucide-react";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { useRouter } from "next/navigation";
import Link from "next/link";

/**
 * Final CTA — Clean, confident closing section.
 */
export function CtaSection() {
  const router = useRouter();

  return (
    <SectionWrapper
      id="cta"
      background="canvas"
      className="relative py-32 md:py-40 overflow-hidden border-t border-slate-900/50"
    >
      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none opacity-20"
        style={{
          background:
            "radial-gradient(ellipse, rgba(79, 172, 254, 0.3) 0%, rgba(16, 185, 129, 0.15) 40%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
        {/* Headline */}
        <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-[1.1]">
          From detection to prediction.
          <br />
          <span className="text-gradient-emerald">
            Built for the modern SOC.
          </span>
        </h2>

        <p className="text-lg text-slate-400 max-w-xl mx-auto leading-relaxed">
          Eliminate alert fatigue with explainable AI that shows you exactly why
          every threat was flagged.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <button
            type="button"
            onClick={() => router.push("/soc-demo")}
            className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-slate-950 font-semibold text-sm transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>Launch Live Demo</span>
          </button>

          <button
            type="button"
            onClick={() => router.push("/platform")}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full border border-slate-700 text-slate-300 font-semibold text-sm transition-all hover:border-slate-500 hover:text-white hover:bg-slate-900/50 cursor-pointer"
          >
            <Layers className="w-4 h-4 text-sky-400" />
            <span>View Architecture</span>
          </button>
        </div>

        <div className="flex items-center justify-center gap-6 pt-4">
          <a
            href="https://github.com/krishmittal2305/NetSentry-AI"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"
          >
            <Github className="w-4 h-4" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3 h-3" />
          </a>
          <Link
            href="/documentation"
            className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-300 transition-colors"
          >
            <span>Documentation</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Trust signals */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 pt-6 text-xs font-mono text-slate-600">
          <span>CICIDS2017 Benchmark</span>
          <span>·</span>
          <span>Local-First Architecture</span>
          <span>·</span>
          <span>Zero Black-Box AI</span>
        </div>
      </div>
    </SectionWrapper>
  );
}
