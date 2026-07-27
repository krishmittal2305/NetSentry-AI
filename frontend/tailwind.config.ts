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
        display: ['var(--font-inter-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      boxShadow: {
        "glass-panel": "0 20px 50px rgba(0, 0, 0, 0.55), 0 0 20px rgba(79, 172, 254, 0.08)",
        "glow-cyan": "0 0 30px rgba(79, 172, 254, 0.35)",
        "glow-threat": "0 0 35px rgba(239, 68, 68, 0.45)",
        "inner-specular": "inset 0 1px 0 rgba(255, 255, 255, 0.12)",
      },
      borderRadius: {
        "panel": "24px",
        "widget": "16px",
        "button": "12px",
        "pill": "9999px",
      },
      backdropBlur: {
        "glass": "24px",
        "glass-subtle": "12px",
      },
    },
  },
  plugins: [],
};

export default config;
