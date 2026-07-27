export type SimulationType =
  | "NONE"
  | "DDOS"
  | "PORT_SCAN"
  | "BOTNET"
  | "BRUTE_FORCE"
  | "DOS"
  | "WEB_ATTACK"
  | "MIXED";

export type SimulationSpeed = "0.5x" | "1x" | "2x" | "5x";
export type SimulationIntensity = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface SimulationProfile {
  readonly type: SimulationType;
  readonly name: string;
  readonly description: string;
  readonly familyLabel: string;
  readonly baseTpsSurge: number;
  readonly baseLatencySpikeMs: number;
  readonly anomalyScoreBoost: number;
  readonly affectedNodeIds: readonly string[];
  readonly alertBannerTitle: string;
  readonly recommendedAction: string;
}

export const SIMULATION_PROFILES: Record<SimulationType, SimulationProfile> = {
  NONE: {
    type: "NONE",
    name: "Nominal Baseline",
    description: "Standard enterprise traffic load without injected attack vectors.",
    familyLabel: "Benign",
    baseTpsSurge: 0,
    baseLatencySpikeMs: 0,
    anomalyScoreBoost: 0,
    affectedNodeIds: [],
    alertBannerTitle: "SYSTEM NORMAL — NO ACTIVE ATTACKS INJECTED",
    recommendedAction: "Maintain continuous XGBoost ingress monitoring.",
  },
  DDOS: {
    type: "DDOS",
    name: "Volumetric HTTPS DDoS Flood",
    description:
      "48,200 TPS SYN/HTTPS flood targeting edge router and firewall from 1,200 botnet IPs.",
    familyLabel: "DDoS",
    baseTpsSurge: 34000,
    baseLatencySpikeMs: 12.5,
    anomalyScoreBoost: 0.82,
    affectedNodeIds: ["INET", "EDGE_ROUTER", "FIREWALL", "LOAD_BALANCER", "IDS", "THREAT_ENGINE"],
    alertBannerTitle: "CRITICAL ALERT: VOLUMETRIC SYN FLOOD TARGETING INGRESS EDGE",
    recommendedAction: "Auto-mitigate via XGBoost hardware ACL push & Cloudflare scrub.",
  },
  PORT_SCAN: {
    type: "PORT_SCAN",
    name: "Systematic Port Scan Reconnaissance",
    description:
      "Sequential TCP SYN/FIN scanning across ports 22, 80, 443, and 8080 mapping network services.",
    familyLabel: "PortScan",
    baseTpsSurge: 8400,
    baseLatencySpikeMs: 2.1,
    anomalyScoreBoost: 0.45,
    affectedNodeIds: ["INET", "EDGE_ROUTER", "FIREWALL", "IDS", "THREAT_ENGINE"],
    alertBannerTitle: "HIGH RISK: RECONNAISSANCE PORT SWEEP IN PROGRESS",
    recommendedAction: "Quarantine scanner origin subnet in stateful firewall.",
  },
  BOTNET: {
    type: "BOTNET",
    name: "Ares C2 Botnet Beaconing",
    description:
      "Periodic 60-second encrypted command-and-control heartbeats from internal VLAN 10.",
    familyLabel: "Botnet",
    baseTpsSurge: 4200,
    baseLatencySpikeMs: 4.8,
    anomalyScoreBoost: 0.68,
    affectedNodeIds: ["INTERNAL_DEVICES", "VPN", "FIREWALL", "IDS", "THREAT_ENGINE", "SIEM"],
    alertBannerTitle: "CRITICAL ALERT: INTERNAL C2 BEACONING TO SUSPICIOUS ASN",
    recommendedAction: "Isolate affected workstation host IP & revoke Active Directory token.",
  },
  BRUTE_FORCE: {
    type: "BRUTE_FORCE",
    name: "SSH / OAuth Brute Force Attack",
    description:
      "High-frequency credential stuffing targeting Auth Service and internal database endpoints.",
    familyLabel: "Brute Force",
    baseTpsSurge: 6400,
    baseLatencySpikeMs: 3.2,
    anomalyScoreBoost: 0.52,
    affectedNodeIds: ["WEB_SERVERS", "APP_SERVERS", "AUTH_SERVICE", "IDS", "THREAT_ENGINE"],
    alertBannerTitle: "HIGH RISK: CREDENTIAL STUFFING ON OAUTH2 TOKEN ENDPOINT",
    recommendedAction: "Trigger exponential rate-limiting & require step-up MFA challenge.",
  },
  DOS: {
    type: "DOS",
    name: "Slowloris Application DoS",
    description:
      "Uncompleted HTTP request headers holding open HAProxy connection sockets.",
    familyLabel: "DoS",
    baseTpsSurge: 11200,
    baseLatencySpikeMs: 18.4,
    anomalyScoreBoost: 0.64,
    affectedNodeIds: ["INET", "EDGE_ROUTER", "LOAD_BALANCER", "WEB_SERVERS", "IDS", "THREAT_ENGINE"],
    alertBannerTitle: "HIGH ALERT: SOCKET SATURATION ATTACK ON LOAD BALANCER",
    recommendedAction: "Enforce aggressive idle socket timeout & drop incomplete headers.",
  },
  WEB_ATTACK: {
    type: "WEB_ATTACK",
    name: "SQL Injection & XSS Payload",
    description:
      "Malicious URI query strings attempting SQL escape sequences against application servers.",
    familyLabel: "Web Attack",
    baseTpsSurge: 2800,
    baseLatencySpikeMs: 1.4,
    anomalyScoreBoost: 0.38,
    affectedNodeIds: ["WEB_SERVERS", "APP_SERVERS", "DATABASE", "IDS", "THREAT_ENGINE"],
    alertBannerTitle: "MEDIUM ALERT: SQL INJECTION PATTERN IN HTTP QUERY PARAMETERS",
    recommendedAction: "Sanitize ingress parameters & flag IP in WAF dynamic ruleset.",
  },
  MIXED: {
    type: "MIXED",
    name: "Coordinated Multi-Vector Cyber Assault",
    description:
      "Simultaneous DDoS flood, Botnet C2 beaconing, and credential brute-force across all zones.",
    familyLabel: "Mixed",
    baseTpsSurge: 45000,
    baseLatencySpikeMs: 24.8,
    anomalyScoreBoost: 0.96,
    affectedNodeIds: [
      "INET",
      "EDGE_ROUTER",
      "FIREWALL",
      "LOAD_BALANCER",
      "WEB_SERVERS",
      "APP_SERVERS",
      "DATABASE",
      "AUTH_SERVICE",
      "IDS",
      "THREAT_ENGINE",
      "SIEM",
      "SOC_DASHBOARD",
      "VPN",
      "INTERNAL_DEVICES",
    ],
    alertBannerTitle: "DEFCON 1 CRITICAL: COORDINATED MULTI-ZONE ENTERPRISE ASSAULT",
    recommendedAction: "Execute full automated SOC lockdown & deploy Cloudflare Magic Transit.",
  },
};
