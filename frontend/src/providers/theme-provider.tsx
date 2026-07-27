"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

interface ThemeContextValue {
  isDark: boolean;
  prefersReducedMotion: boolean;
}

const ThemeContext = createContext<ThemeContextValue>({
  isDark: true,
  prefersReducedMotion: false,
});

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  return (
    <ThemeContext.Provider value={{ isDark: true, prefersReducedMotion }}>
      <div className="dark bg-[#020617] text-slate-50 min-h-screen selection:bg-sky-500/30 selection:text-sky-200">
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
