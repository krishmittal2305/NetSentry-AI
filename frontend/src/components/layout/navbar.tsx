"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, Github, Menu, X, Play } from "lucide-react";
import { cn } from "@/utils/cn";

const NAV_LINKS = [
  { label: "Platform", href: "/platform" },
  { label: "Demo", href: "/soc-demo" },
  { label: "Analytics", href: "/analytics" },
  { label: "Docs", href: "/documentation" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setIsHidden(true);
      } else if (currentScrollY < lastScrollY) {
        setIsHidden(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
  }, [isMobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-[100] transition-all duration-300 transform",
          isHidden && !isMobileMenuOpen ? "-translate-y-full" : "translate-y-0",
          isScrolled
            ? "py-2.5 bg-[#020617]/80 backdrop-blur-xl border-b border-slate-800/50"
            : "py-4 bg-transparent border-b border-transparent"
        )}
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 group-hover:border-sky-500/40 transition-colors">
              <Shield className="w-4 h-4" />
            </div>
            <span className="font-display font-bold text-white tracking-tight text-base">
              NetSentry
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "px-3.5 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "text-white bg-slate-800/50"
                      : "text-slate-400 hover:text-white hover:bg-slate-800/30"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a
              href="https://github.com/krishmittal2305/NetSentry-AI"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-slate-500 hover:text-white transition-colors rounded-lg hover:bg-slate-800/30"
              aria-label="GitHub"
            >
              <Github className="w-4.5 h-4.5" />
            </a>
            <Link
              href="/soc-demo"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-slate-950 font-semibold text-xs transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <Play className="w-3 h-3 fill-slate-950" />
              <span>Launch Demo</span>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="md:hidden p-2 text-slate-400 hover:text-white rounded-lg"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[90] bg-[#020617]/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-1 animate-fade-up">
          <Link
            href="/"
            className={cn(
              "text-xl font-display font-semibold py-3 px-6 rounded-xl transition-colors",
              pathname === "/" ? "text-white bg-slate-800/50" : "text-slate-300 hover:text-white"
            )}
          >
            Home
          </Link>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                "text-xl font-display font-semibold py-3 px-6 rounded-xl transition-colors",
                pathname === link.href ? "text-white bg-slate-800/50" : "text-slate-300 hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-6">
            <Link
              href="/soc-demo"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 font-semibold text-sm"
            >
              <Play className="w-4 h-4 fill-slate-950" />
              <span>Launch Demo</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
