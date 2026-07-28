"use client";

import React from "react";
import Link from "next/link";
import { Shield, Github, ArrowUpRight } from "lucide-react";

const FOOTER_SECTIONS = [
  {
    title: "Product",
    links: [
      { label: "Platform", href: "/platform" },
      { label: "Live Demo", href: "/soc-demo" },
      { label: "AI Analytics", href: "/analytics" },
      { label: "Documentation", href: "/documentation" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "About", href: "/about" },
      { label: "CICIDS2017 Dataset", href: "https://www.unb.ca/cic/datasets/ids-2017.html" },
      { label: "SHAP Documentation", href: "https://shap.readthedocs.io" },
      { label: "XGBoost Docs", href: "https://xgboost.readthedocs.io" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "GitHub", href: "https://github.com/krishmittal2305/NetSentry-AI" },
      { label: "Issues", href: "https://github.com/krishmittal2305/NetSentry-AI/issues" },
      { label: "Discussions", href: "https://github.com/krishmittal2305/NetSentry-AI/discussions" },
      { label: "Releases", href: "https://github.com/krishmittal2305/NetSentry-AI/releases" },
    ],
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#020617] border-t border-slate-800/50">
      <div className="max-w-6xl mx-auto px-6 py-16 space-y-12">
        {/* Top: Logo + Columns */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                <Shield className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-white text-base">
                NetSentry AI
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              Explainable AI-powered network intrusion detection.
              Built for enterprise Security Operations Centers.
            </p>
            <a
              href="https://github.com/krishmittal2305/NetSentry-AI"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
              <span>Star on GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>

          {/* Link Columns */}
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title} className="md:col-span-2 md:col-start-auto space-y-4">
              <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="space-y-2.5">
                {section.links.map((link) => {
                  const isInternal = link.href.startsWith("/");
                  const className =
                    "text-sm text-slate-500 hover:text-slate-200 transition-colors inline-flex items-center gap-1";

                  return (
                    <li key={link.label}>
                      {isInternal ? (
                        <Link href={link.href} className={className}>
                          {link.label}
                        </Link>
                      ) : (
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={className}
                        >
                          {link.label}
                          <ArrowUpRight className="w-3 h-3 text-slate-700" />
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-8 border-t border-slate-800/50 text-xs text-slate-600">
          <span>© {currentYear} NetSentry AI · MIT License</span>
          <span>
            Built with Next.js, XGBoost, SHAP & Prophet
          </span>
        </div>
      </div>
    </footer>
  );
}
