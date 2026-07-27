import { type ThreatFamily } from "@/tokens/design-system";

export type SeverityLevel = "CRITICAL" | "HIGH" | "MEDIUM" | "LOW" | "INFO";

export interface LiveThreatEvent {
  readonly id: string;
  readonly timestamp: string; // ISO or relative HH:MM:SS
  readonly family: ThreatFamily;
  readonly severity: SeverityLevel;
  readonly confidence: number; // 0 to 100
  readonly sourceIp: string;
  readonly destIp: string;
  readonly destPort: number;
  readonly protocol: "TCP" | "UDP" | "ICMP" | "HTTPS";
  readonly flowDurationUs: number;
  readonly packetsPerSec: number;
  readonly bytesPerSec: number;
  readonly actionTaken: "AUTO_BLOCKED" | "QUARANTINED" | "SOC_ALERTED" | "ALLOWED";
  readonly shapSummary: string;
}

export interface IntelligenceKpis {
  readonly activeThreatsCount: number;
  readonly liveIngressTps: number;
  readonly macroF1Score: number;
  readonly anomalyRatio: number;
  readonly autoMitigationRate: number;
  readonly meanInferenceLatencyMs: number;
}

export interface AttackDistributionItem {
  readonly family: ThreatFamily;
  readonly count: number;
  readonly percentage: number;
  readonly color: string;
}

export interface ThreatTimelinePoint {
  readonly time: string;
  readonly ddos: number;
  readonly portScan: number;
  readonly botnet: number;
  readonly bruteForce: number;
  readonly totalThreats: number;
}

export const INITIAL_INTELLIGENCE_KPIS: IntelligenceKpis = {
  activeThreatsCount: 142,
  liveIngressTps: 14280,
  macroF1Score: 99.4,
  anomalyRatio: 0.18,
  autoMitigationRate: 98.7,
  meanInferenceLatencyMs: 0.12,
};

export const INITIAL_ATTACK_DISTRIBUTION: AttackDistributionItem[] = [
  { family: "DDoS", count: 1840, percentage: 38.2, color: "#ef4444" },
  { family: "PortScan", count: 1120, percentage: 23.2, color: "#f59e0b" },
  { family: "DoS", count: 740, percentage: 15.4, color: "#f97316" },
  { family: "Brute Force", count: 520, percentage: 10.8, color: "#a855f7" },
  { family: "Botnet", count: 280, percentage: 5.8, color: "#ec4899" },
  { family: "Web Attack", count: 190, percentage: 3.9, color: "#8b5cf6" },
  { family: "Other", count: 130, percentage: 2.7, color: "#64748b" },
];

export const INITIAL_THREAT_FEED: LiveThreatEvent[] = [
  {
    id: "ALRT-8902",
    timestamp: "23:36:58",
    family: "DDoS",
    severity: "CRITICAL",
    confidence: 99.7,
    sourceIp: "185.220.101.44",
    destIp: "10.100.24.12",
    destPort: 443,
    protocol: "HTTPS",
    flowDurationUs: 14280,
    packetsPerSec: 48200,
    bytesPerSec: 18400000,
    actionTaken: "AUTO_BLOCKED",
    shapSummary: "Flow Duration (+3.82), Packets/sec (+2.41), Bwd Packet Length Max (-0.95)",
  },
  {
    id: "ALRT-8901",
    timestamp: "23:36:54",
    family: "PortScan",
    severity: "HIGH",
    confidence: 98.2,
    sourceIp: "192.168.104.88",
    destIp: "10.100.12.5",
    destPort: 8080,
    protocol: "TCP",
    flowDurationUs: 890,
    packetsPerSec: 12400,
    bytesPerSec: 420000,
    actionTaken: "QUARANTINED",
    shapSummary: "FIN Flag Count (+2.88), Flow IAT Mean (+1.94), SYN Flag (+1.45)",
  },
  {
    id: "ALRT-8900",
    timestamp: "23:36:49",
    family: "Botnet",
    severity: "CRITICAL",
    confidence: 99.4,
    sourceIp: "45.142.178.12",
    destIp: "10.100.24.19",
    destPort: 6667,
    protocol: "TCP",
    flowDurationUs: 189000,
    packetsPerSec: 890,
    bytesPerSec: 92000,
    actionTaken: "AUTO_BLOCKED",
    shapSummary: "Bwd Packet Length Std (+3.12), Idle Mean (+2.10), Subflow Bwd Bytes (+1.34)",
  },
  {
    id: "ALRT-8899",
    timestamp: "23:36:44",
    family: "Brute Force",
    severity: "HIGH",
    confidence: 96.8,
    sourceIp: "103.152.220.9",
    destIp: "10.100.10.40",
    destPort: 22,
    protocol: "TCP",
    flowDurationUs: 45000,
    packetsPerSec: 3200,
    bytesPerSec: 210000,
    actionTaken: "QUARANTINED",
    shapSummary: "PSH Flag Count (+2.64), Fwd Packet Length Max (+1.89), Flow Bytes/s (+1.12)",
  },
  {
    id: "ALRT-8898",
    timestamp: "23:36:39",
    family: "DoS",
    severity: "HIGH",
    confidence: 97.5,
    sourceIp: "91.240.118.66",
    destIp: "10.100.24.12",
    destPort: 80,
    protocol: "TCP",
    flowDurationUs: 112000,
    packetsPerSec: 24500,
    bytesPerSec: 8900000,
    actionTaken: "AUTO_BLOCKED",
    shapSummary: "Flow Duration (+2.95), Fwd Packet Length Std (+2.01), RST Flag (+1.19)",
  },
  {
    id: "ALRT-8897",
    timestamp: "23:36:31",
    family: "Web Attack",
    severity: "MEDIUM",
    confidence: 94.2,
    sourceIp: "178.62.204.18",
    destIp: "10.100.18.90",
    destPort: 443,
    protocol: "HTTPS",
    flowDurationUs: 8200,
    packetsPerSec: 640,
    bytesPerSec: 140000,
    actionTaken: "SOC_ALERTED",
    shapSummary: "URI Query Entropy (+2.40), HTTP Header Length (+1.72), Bwd Packets/s (-0.45)",
  },
  {
    id: "ALRT-8896",
    timestamp: "23:36:25",
    family: "Benign",
    severity: "INFO",
    confidence: 99.9,
    sourceIp: "10.100.2.14",
    destIp: "10.100.24.12",
    destPort: 443,
    protocol: "HTTPS",
    flowDurationUs: 1200,
    packetsPerSec: 120,
    bytesPerSec: 64000,
    actionTaken: "ALLOWED",
    shapSummary: "Flow Duration (-3.40), FIN Flag (-2.10), Valid HTTPS Handshake (-1.88)",
  },
];

export const INITIAL_THREAT_TIMELINE: ThreatTimelinePoint[] = [
  { time: "23:30", ddos: 42, portScan: 18, botnet: 5, bruteForce: 12, totalThreats: 77 },
  { time: "23:31", ddos: 68, portScan: 24, botnet: 8, bruteForce: 15, totalThreats: 115 },
  { time: "23:32", ddos: 55, portScan: 32, botnet: 6, bruteForce: 18, totalThreats: 111 },
  { time: "23:33", ddos: 89, portScan: 41, botnet: 12, bruteForce: 22, totalThreats: 164 },
  { time: "23:34", ddos: 112, portScan: 45, botnet: 14, bruteForce: 28, totalThreats: 199 },
  { time: "23:35", ddos: 94, portScan: 38, botnet: 11, bruteForce: 24, totalThreats: 167 },
  { time: "23:36", ddos: 138, portScan: 52, botnet: 19, bruteForce: 34, totalThreats: 243 },
];

/**
 * Generator function to simulate incoming live threat events for real-time SOC animation.
 */
export function generateRandomThreatEvent(prevId: number): LiveThreatEvent {
  const families: ThreatFamily[] = [
    "DDoS",
    "PortScan",
    "DoS",
    "Brute Force",
    "Botnet",
    "Web Attack",
    "Benign",
  ];
  const family = families[Math.floor(Math.random() * families.length)];
  const isThreat = family !== "Benign";

  const severities: SeverityLevel[] =
    family === "DDoS" || family === "Botnet"
      ? ["CRITICAL", "HIGH"]
      : family === "PortScan" || family === "DoS" || family === "Brute Force"
      ? ["HIGH", "MEDIUM"]
      : family === "Web Attack"
      ? ["MEDIUM", "LOW"]
      : ["INFO"];

  const severity = severities[Math.floor(Math.random() * severities.length)];

  const actions: ("AUTO_BLOCKED" | "QUARANTINED" | "SOC_ALERTED" | "ALLOWED")[] =
    isThreat
      ? ["AUTO_BLOCKED", "QUARANTINED", "SOC_ALERTED"]
      : ["ALLOWED"];

  const now = new Date();
  const timestamp = now.toTimeString().split(" ")[0];

  const randomIp = () =>
    `${Math.floor(Math.random() * 220) + 1}.${Math.floor(Math.random() * 255)}.${Math.floor(
      Math.random() * 255
    )}.${Math.floor(Math.random() * 254) + 1}`;

  return {
    id: `ALRT-${8903 + prevId}`,
    timestamp,
    family,
    severity,
    confidence: Number((95 + Math.random() * 4.9).toFixed(1)),
    sourceIp: randomIp(),
    destIp: "10.100.24.12",
    destPort: family === "Web Attack" || family === "DDoS" ? 443 : family === "Brute Force" ? 22 : 8080,
    protocol: family === "DDoS" ? "HTTPS" : "TCP",
    flowDurationUs: Math.floor(1000 + Math.random() * 40000),
    packetsPerSec: Math.floor(500 + Math.random() * 45000),
    bytesPerSec: Math.floor(50000 + Math.random() * 15000000),
    actionTaken: actions[Math.floor(Math.random() * actions.length)],
    shapSummary:
      family === "DDoS"
        ? "Flow Duration (+3.94), Packets/sec (+2.61), Bwd Packet Length Max (-0.84)"
        : family === "PortScan"
        ? "FIN Flag Count (+3.12), Flow IAT Mean (+2.05), SYN Flag (+1.32)"
        : family === "Botnet"
        ? "Bwd Packet Length Std (+3.45), Idle Mean (+2.38), Subflow Bwd Bytes (+1.21)"
        : "Flow Duration (-3.40), FIN Flag (-2.10), Valid HTTPS Handshake (-1.88)",
  };
}
