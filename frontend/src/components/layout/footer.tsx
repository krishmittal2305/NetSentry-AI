"use client";

import React from "react";
import {
  Shield,
  Github,
  BookOpen,
  Cpu,
  Layers,
  ExternalLink,
  Heart,
  CheckCircle2,
} from "lucide-react";
import { cn } from "@/utils/cn";

interface FooterColumn {
  title: string;
  links: readonly { label: string; href: string; badge?: string }[];
}

const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: "DOCUMENTARY JOURNEY",
    links: [
      { label: "01. Orbital Sentinel Hero", href: "#01-hero" },
      { label: "02. The SOC Crisis Story", href: "#02-problem" },
      { label: "03. Intelligence Pipeline", href: "#03-architecture" },
      { label: "04. Live Threat Feed", href: "#04-threat-feed" },
      { label: "05. SHAP Explainability", href: "#05-shap", badge: "AI" },
      { label: "06. Prophet Forecasting", href: "#06-forecasting" },
      { label: "07. Network Topology Mesh", href: "#07-topology", badge: "3D" },
      { label: "08. Attack Simulation Engine", href: "#08-simulator" },
      { label: "09. Model Performance", href: "#09-analytics" },
      { label: "10. Enterprise Value", href: "#10-value" },
      { label: "11. Final SOC CTA", href: "#11-cta" },
    ],
  },
  {
    title: "TECHNOLOGY STACK",
    links: [
      { label: "Next.js 15 App Router", href: "https://nextjs.org", badge: "v15" },
      { label: "React 19 & RSC", href: "https://react.dev" },
      { label: "XGBoost Core Engine", href: "https://xgboost.readthedocs.io", badge: "v2.4" },
      { label: "SHAP TreeExplainer", href: "https://shap.readthedocs.io" },
      { label: "Prophet-ARIMA Hybrid", href: "https://facebook.github.io/prophet" },
      { label: "Three.js & React Three Fiber", href: "https://threejs.org" },
      { label: "Plotly.js & D3.js", href: "https://plotly.com/javascript" },
      { label: "Tailwind CSS & anime.js", href: "https://tailwindcss.com" },
    ],
  },
  {
    title: "ARCHITECTURE MODULES",
    links: [
      { label: "eBPF Packet Mirroring", href: "#03-architecture" },
      { label: "Suricata IDS Sensor Mesh", href: "#03-architecture" },
      { label: "Feature Engineering Pipeline", href: "#03-architecture" },
      { label: "Sub-Millisecond DPI Engine", href: "#03-architecture" },
      { label: "Causal SHAP NLP Synthesizer", href: "#05-shap" },
      { label: "Automated SOC Firewall Gate", href: "#08-simulator" },
    ],
  },
  {
    title: "DOCUMENTATION & RESEARCH",
    links: [
      { label: "CICIDS2017 Benchmark Report", href: "https://github.com/krishmittal2305/NetSentry-AI#readme" },
      { label: "XGBoost vs LightGBM Paper", href: "#09-analytics" },
      { label: "SHAP Causal Attribution Theory", href: "#05-shap" },
      { label: "eBPF Deployment Specification", href: "https://github.com/krishmittal2305/NetSentry-AI#readme" },
      { label: "BGP RTBH Mitigation Rulebook", href: "#08-simulator" },
      { label: "MIT Open-Source License", href: "https://github.com/krishmittal2305/NetSentry-AI/blob/main/LICENSE" },
    ],
  },
  {
    title: "DEVELOPER & COMMUNITY",
    links: [
      { label: "GitHub Repository", href: "https://github.com/krishmittal2305/NetSentry-AI" },
      { label: "Issue & Bug Tracker", href: "https://github.com/krishmittal2305/NetSentry-AI/issues" },
      { label: "Release Notes (v2.4.0)", href: "https://github.com/krishmittal2305/NetSentry-AI/releases", badge: "STABLE" },
      { label: "Enterprise Security Advisory", href: "https://github.com/krishmittal2305/NetSentry-AI/security" },
      { label: "SOC Analyst Forum", href: "https://github.com/krishmittal2305/NetSentry-AI/discussions" },
      { label: "Live System Uptime", href: "#04-threat-feed", badge: "99.99%" },
    ],
  },
];

/**
 * Enterprise Keynote Documentary Footer featuring 5 structured navigation
 * columns, technology badges, live system status, architecture references,
 * MIT open-source license, and copyright attribution.
 */
export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const el = document.getElementById(href.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <footer className="w-full bg-slate-950 border-t border-slate-900 text-slate-400 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-6 py-16 sm:py-20 space-y-12">
        {/* Top Branding & Version Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 border-b border-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-button bg-sky-500/15 border border-sky-500/40 flex items-center justify-center text-sky-400 shadow-glow-cyan shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="text-base sm:text-lg font-display font-bold text-white tracking-tight">
                NetSentry AI
              </div>
              <div className="text-xs text-slate-400">
                Enterprise Explainable AI for Network Intrusion Detection
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>PRODUCTION V2.4.0-CICIDS2017</span>
            </span>

            <a
              href="https://github.com/krishmittal2305/NetSentry-AI"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-button bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>GITHUB</span>
            </a>
          </div>
        </div>

        {/* 5 Navigation Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="space-y-3">
              <div className="text-[11px] font-bold text-slate-200 uppercase tracking-wider">
                {col.title}
              </div>

              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleSmoothScroll(e, link.href)}
                      className="group inline-flex items-center gap-1.5 text-slate-400 hover:text-sky-400 transition-colors"
                    >
                      <span>{link.label}</span>
                      {link.badge && (
                        <span className="px-1.5 py-0.5 rounded-full bg-slate-900 border border-slate-800 text-[9px] font-bold text-sky-400">
                          {link.badge}
                        </span>
                      )}
                      {!link.href.startsWith("#") && (
                        <ExternalLink className="w-3 h-3 text-slate-600 group-hover:text-sky-400" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Legal & Copyright Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-10 border-t border-slate-900 text-[11px] text-slate-500">
          <div className="flex flex-wrap items-center gap-4">
            <span>© {currentYear} NetSentry AI Open-Source Project.</span>
            <span>Licensed under MIT License.</span>
            <span>Built for Enterprise Security Operations Centers.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <span>Architected with</span>
              <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
              <span>by the NetSentry Engineering Team</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
