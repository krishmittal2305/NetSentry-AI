import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        canvas: {
          DEFAULT: "#020617",
          elevated: "#08111f",
          subtle: "#0f172a",
        },
        surface: {
          card: "rgba(30, 41, 59, 0.45)",
          hover: "rgba(30, 41, 59, 0.70)",
          active: "rgba(51, 65, 85, 0.80)",
        },
        border: {
          DEFAULT: "rgba(79, 172, 254, 0.15)",
          hover: "rgba(79, 172, 254, 0.40)",
          specular: "rgba(255, 255, 255, 0.10)",
        },
        accent: {
          cyan: "#4facfe",
          violet: "#a855f7",
        },
        threat: {
          benign: "#10b981",
          ddos: "#ef4444",
          portscan: "#f59e0b",
          dos: "#f97316",
          brute_force: "#a855f7",
          botnet: "#ec4899",
          web_attack: "#8b5cf6",
          other: "#64748b",
        },
      },
      fontFamily: {
        display: ["var(--font-inter-display)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        "glass-panel":
          "0 20px 50px rgba(0, 0, 0, 0.55), 0 0 20px rgba(79, 172, 254, 0.08)",
        "glow-cyan": "0 0 30px rgba(79, 172, 254, 0.35)",
        "glow-threat": "0 0 35px rgba(239, 68, 68, 0.45)",
        "inner-specular": "inset 0 1px 0 rgba(255, 255, 255, 0.12)",
        elevated:
          "0 25px 60px -12px rgba(0, 0, 0, 0.5), 0 0 15px rgba(79, 172, 254, 0.06)",
        specular: "0 1px 3px rgba(0, 0, 0, 0.3), 0 0 1px rgba(255, 255, 255, 0.06)",
      },
      borderRadius: {
        panel: "24px",
        widget: "16px",
        button: "12px",
        pill: "9999px",
      },
      backdropBlur: {
        glass: "24px",
        "glass-subtle": "12px",
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out forwards",
        "glow-pulse": "glow-pulse 3s ease-in-out infinite",
        "scan-line": "scan-line 4s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        "scan-line": {
          "0%": { transform: "translateX(-100%)", opacity: "0" },
          "10%": { opacity: "1" },
          "90%": { opacity: "1" },
          "100%": { transform: "translateX(100vw)", opacity: "0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
