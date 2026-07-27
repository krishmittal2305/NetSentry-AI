/**
 * Absolute design token authority for NetSentry AI.
 * Aligns 1:1 with docs/DESIGN_BLUEPRINT.md and tailwind.config.ts.
 */
export const NetSentryTokens = {
  colors: {
    canvas: {
      default: "#020617",
      elevated: "#08111f",
      subtle: "#0f172a",
    },
    surface: {
      card: "rgba(30, 41, 59, 0.45)",
      hover: "rgba(30, 41, 59, 0.70)",
      active: "rgba(51, 65, 85, 0.80)",
    },
    border: {
      default: "rgba(79, 172, 254, 0.15)",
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
  blur: {
    glass: "24px",
    subtle: "12px",
  },
  shadow: {
    panel:
      "0 20px 50px rgba(0, 0, 0, 0.55), 0 0 20px rgba(79, 172, 254, 0.08)",
    threatRed: "0 0 35px rgba(239, 68, 68, 0.45)",
  },
} as const;

export type ThreatFamily =
  | "Benign"
  | "DDoS"
  | "PortScan"
  | "DoS"
  | "Brute Force"
  | "Botnet"
  | "Web Attack"
  | "Other";

export const THREAT_COLOR_MAP: Record<ThreatFamily, string> = {
  Benign: NetSentryTokens.colors.threat.benign,
  DDoS: NetSentryTokens.colors.threat.ddos,
  PortScan: NetSentryTokens.colors.threat.portscan,
  DoS: NetSentryTokens.colors.threat.dos,
  "Brute Force": NetSentryTokens.colors.threat.brute_force,
  Botnet: NetSentryTokens.colors.threat.botnet,
  "Web Attack": NetSentryTokens.colors.threat.web_attack,
  Other: NetSentryTokens.colors.threat.other,
};
