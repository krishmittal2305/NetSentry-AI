"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, Github, Menu, X, Play } from "lucide-react";
import { cn } from "@/utils/cn";

const NAV_LINKS = [
  { label: "Platform", href: "/platform" },
  { label: "SOC Demo", href: "/soc-demo" },
  { label: "Analytics", href: "/analytics" },
  { label: "Documentation", href: "/documentation" },
  { label: "About", href: "/about" },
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

      // Shrink effect
      if (currentScrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Hide/Show effect based on scroll direction
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        // Scrolling down
        setIsHidden(true);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up
        setIsHidden(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 inset-x-0 z-[100] transition-all duration-300 transform",
          isHidden && !isMobileMenuOpen ? "-translate-y-full" : "translate-y-0",
          isScrolled
            ? "py-2 bg-slate-950/70 backdrop-blur-md border-b border-slate-800/80 shadow-specular"
            : "py-4 bg-transparent border-b border-transparent"
        )}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-md bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 group-hover:shadow-glow-cyan transition-all">
              <Shield className="w-5 h-5" />
            </div>
            <span className="font-display font-bold text-white tracking-tight text-lg">
              NetSentry AI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "text-xs font-mono font-medium transition-colors hover:text-sky-400 relative group py-1",
                    isActive ? "text-sky-400" : "text-slate-300"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 w-full h-[1px] bg-sky-400 transform origin-left transition-transform duration-300",
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA & GitHub */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://github.com/krishmittal2305/NetSentry-AI"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-white transition-colors"
              aria-label="GitHub Repository"
            >
              <Github className="w-5 h-5" />
            </a>
            <Link
              href="/soc-demo"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-button bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-xs uppercase tracking-wider transition-all shadow-glow-cyan hover:scale-105"
            >
              <Play className="w-3 h-3 fill-slate-950" />
              <span>LAUNCH DEMO</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="md:hidden p-2 text-slate-300 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Mobile Menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Animated Overlay Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[90] bg-slate-950/95 backdrop-blur-lg flex flex-col items-center justify-center animate-in fade-in zoom-in-95 duration-200">
          <nav className="flex flex-col items-center gap-8">
            <Link
              href="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className={cn(
                "text-2xl font-display font-bold tracking-tight",
                pathname === "/" ? "text-sky-400" : "text-slate-200 hover:text-white"
              )}
            >
              Home
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "text-2xl font-display font-bold tracking-tight",
                  pathname === link.href ? "text-sky-400" : "text-slate-200 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col items-center gap-6 mt-8">
              <Link
                href="/soc-demo"
                onClick={() => setIsMobileMenuOpen(false)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-button bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-mono font-bold text-sm uppercase tracking-wider transition-all shadow-glow-cyan"
              >
                <Play className="w-4 h-4 fill-slate-950" />
                <span>LAUNCH DEMO</span>
              </Link>
              <a
                href="https://github.com/krishmittal2305/NetSentry-AI"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-slate-400 hover:text-white font-mono text-sm uppercase"
              >
                <Github className="w-5 h-5" />
                <span>GitHub Repository</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
