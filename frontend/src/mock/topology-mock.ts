export type PacketStateColor =
  | "NORMAL" // Green (#10b981)
  | "SUSPICIOUS" // Yellow (#f59e0b)
  | "HIGH_RISK" // Orange (#f97316)
  | "ACTIVE_THREAT" // Red (#ef4444)
  | "INTERNAL" // Blue (#3b82f6)
  | "AI_ANALYSIS"; // Purple (#a855f7)

export interface TopologyNodeData {
  readonly id: string;
  readonly label: string;
  readonly category: "EDGE" | "CORE" | "SECURITY" | "APPLICATION" | "DATA" | "CLIENT";
  readonly x: number; // Normalised 0 to 100 on Canvas
  readonly y: number; // Normalised 0 to 100 on Canvas
  readonly trafficTps: number;
  readonly latencyMs: number;
  readonly packetCount: number;
  readonly healthPct: number;
  readonly connections: readonly string[];
  readonly threatsDetected: number;
  readonly lastActivity: string;
  readonly aiInsights: string;
}

export interface TopologyEdgeData {
  readonly id: string;
  readonly source: string;
  readonly target: string;
  readonly bandwidthMbps: number;
  readonly defaultPacketState: PacketStateColor;
}

export const TOPOLOGY_NODES: readonly TopologyNodeData[] = [
  {
    id: "INET",
    label: "Internet (WAN)",
    category: "EDGE",
    x: 12,
    y: 50,
    trafficTps: 48200,
    latencyMs: 14.2,
    packetCount: 1840000,
    healthPct: 99.8,
    connections: ["EDGE_ROUTER", "REMOTE_CLIENTS"],
    threatsDetected: 142,
    lastActivity: "Live inbound SYN flood signature evaluated by XGBoost",
    aiInsights: "High volume of automated botnet probes from ASN 49182.",
  },
  {
    id: "EDGE_ROUTER",
    label: "Edge Router",
    category: "EDGE",
    x: 24,
    y: 50,
    trafficTps: 38400,
    latencyMs: 1.8,
    packetCount: 1420000,
    healthPct: 99.9,
    connections: ["INET", "FIREWALL", "VPN"],
    threatsDetected: 28,
    lastActivity: "BGP route verification & ACL ingress screening",
    aiInsights: "Nominal forwarding plane latency; no packet loss detected.",
  },
  {
    id: "FIREWALL",
    label: "Next-Gen Firewall",
    category: "SECURITY",
    x: 36,
    y: 50,
    trafficTps: 34100,
    latencyMs: 0.42,
    packetCount: 1280000,
    healthPct: 99.5,
    connections: ["EDGE_ROUTER", "IDS", "LOAD_BALANCER"],
    threatsDetected: 84,
    lastActivity: "Stateful inspection & rate-limiting threshold enforcement",
    aiInsights: "1,840 DDoS packets/s dropped via hardware filter.",
  },
  {
    id: "IDS",
    label: "Suricata IDS Sensor",
    category: "SECURITY",
    x: 44,
    y: 26,
    trafficTps: 18400,
    latencyMs: 0.18,
    packetCount: 890000,
    healthPct: 98.4,
    connections: ["FIREWALL", "THREAT_ENGINE"],
    threatsDetected: 112,
    lastActivity: "Deep Packet Inspection (DPI) & PCAP feature extraction",
    aiInsights: "Alert fatigue risk: 89% of legacy IDS signatures are noisy.",
  },
  {
    id: "THREAT_ENGINE",
    label: "NetSentry AI Engine",
    category: "SECURITY",
    x: 58,
    y: 22,
    trafficTps: 14280,
    latencyMs: 0.12,
    packetCount: 640000,
    healthPct: 100,
    connections: ["IDS", "SIEM", "SOC_DASHBOARD"],
    threatsDetected: 142,
    lastActivity: "XGBoost v2.4 inference & SHAP Shapley additive attribution",
    aiInsights: "Macro-F1 99.4%; 0.18% anomaly ratio identified in real-time.",
  },
  {
    id: "LOAD_BALANCER",
    label: "HAProxy Load Balancer",
    category: "CORE",
    x: 50,
    y: 50,
    trafficTps: 28400,
    latencyMs: 0.35,
    packetCount: 940000,
    healthPct: 99.9,
    connections: ["FIREWALL", "WEB_SERVERS", "APP_SERVERS"],
    threatsDetected: 12,
    lastActivity: "Round-robin SSL termination & SYN cookie verification",
    aiInsights: "Traffic evenly distributed across 4 application upstream clusters.",
  },
  {
    id: "WEB_SERVERS",
    label: "Web Server Cluster",
    category: "APPLICATION",
    x: 64,
    y: 40,
    trafficTps: 18200,
    latencyMs: 2.1,
    packetCount: 620000,
    healthPct: 99.4,
    connections: ["LOAD_BALANCER", "APP_SERVERS", "AUTH_SERVICE"],
    threatsDetected: 18,
    lastActivity: "HTTP/2 payload parsing & TLS handshake negotiation",
    aiInsights: "3 SQL injection attempts sanitized at ingress middleware.",
  },
  {
    id: "APP_SERVERS",
    label: "Application Servers",
    category: "APPLICATION",
    x: 64,
    y: 60,
    trafficTps: 16400,
    latencyMs: 3.4,
    packetCount: 580000,
    healthPct: 99.6,
    connections: ["LOAD_BALANCER", "WEB_SERVERS", "DATABASE", "AUTH_SERVICE"],
    threatsDetected: 6,
    lastActivity: "FastAPI REST processing & JWT bearer validation",
    aiInsights: "Nominal execution throughput across 12 worker nodes.",
  },
  {
    id: "DATABASE",
    label: "PostgreSQL Database",
    category: "DATA",
    x: 78,
    y: 62,
    trafficTps: 8400,
    latencyMs: 1.2,
    packetCount: 310000,
    healthPct: 99.9,
    connections: ["APP_SERVERS", "INTERNAL_DEVICES"],
    threatsDetected: 2,
    lastActivity: "ACID transaction commit & read-replica synchronization",
    aiInsights: "Zero unauthorized queries; connection pooling at 42% capacity.",
  },
  {
    id: "AUTH_SERVICE",
    label: "Auth Service (OAuth2)",
    category: "APPLICATION",
    x: 78,
    y: 42,
    trafficTps: 6200,
    latencyMs: 1.8,
    packetCount: 210000,
    healthPct: 99.8,
    connections: ["WEB_SERVERS", "APP_SERVERS"],
    threatsDetected: 14,
    lastActivity: "OIDC token signature validation & rate-limit throttling",
    aiInsights: "Brute-force lockout triggered for IP 103.152.220.9 after 5 failed attempts.",
  },
  {
    id: "SIEM",
    label: "Splunk / SIEM Core",
    category: "SECURITY",
    x: 74,
    y: 20,
    trafficTps: 9200,
    latencyMs: 4.8,
    packetCount: 420000,
    healthPct: 99.1,
    connections: ["THREAT_ENGINE", "SOC_DASHBOARD"],
    threatsDetected: 142,
    lastActivity: "Log indexing & multi-source correlation rules execution",
    aiInsights: "Ingress logs enriched with GeoIP and MITRE ATT&CK T1498 tags.",
  },
  {
    id: "SOC_DASHBOARD",
    label: "SOC Analyst Dashboard",
    category: "SECURITY",
    x: 88,
    y: 24,
    trafficTps: 1400,
    latencyMs: 8.2,
    packetCount: 85000,
    healthPct: 100,
    connections: ["THREAT_ENGINE", "SIEM"],
    threatsDetected: 142,
    lastActivity: "Real-time WebSocket event streaming to Tier-2 SOC analysts",
    aiInsights: "Sub-second notification delivery; zero analyst queue backlog.",
  },
  {
    id: "REMOTE_CLIENTS",
    label: "Remote Endpoints",
    category: "CLIENT",
    x: 18,
    y: 78,
    trafficTps: 8900,
    latencyMs: 24.5,
    packetCount: 310000,
    healthPct: 98.7,
    connections: ["INET", "VPN"],
    threatsDetected: 8,
    lastActivity: "Zero-Trust agent posture check & mutual TLS tunnel",
    aiInsights: "2 anomalous login geo-locations flagged for quarantine.",
  },
  {
    id: "VPN",
    label: "Enterprise VPN Gateway",
    category: "EDGE",
    x: 34,
    y: 78,
    trafficTps: 7400,
    latencyMs: 4.1,
    packetCount: 280000,
    healthPct: 99.4,
    connections: ["REMOTE_CLIENTS", "EDGE_ROUTER", "INTERNAL_DEVICES"],
    threatsDetected: 4,
    lastActivity: "IPsec decryption & corporate LDAP group authorization",
    aiInsights: "Encrypted tunnel throughput nominal at 4.2 Gbps.",
  },
  {
    id: "INTERNAL_DEVICES",
    label: "Internal Workstations",
    category: "CLIENT",
    x: 58,
    y: 82,
    trafficTps: 5400,
    latencyMs: 0.8,
    packetCount: 190000,
    healthPct: 99.7,
    connections: ["VPN", "DATABASE", "CLOUD_INFRA"],
    threatsDetected: 1,
    lastActivity: "SMB file sharing & internal domain DNS queries",
    aiInsights: "Zero lateral movement indicators detected across VLAN 10.",
  },
  {
    id: "CLOUD_INFRA",
    label: "AWS / Cloud Infrastructure",
    category: "CORE",
    x: 84,
    y: 80,
    trafficTps: 12400,
    latencyMs: 11.4,
    packetCount: 440000,
    healthPct: 99.9,
    connections: ["INTERNAL_DEVICES", "APP_SERVERS"],
    threatsDetected: 3,
    lastActivity: "S3 object mirroring & Kubernetes pod auto-scaling",
    aiInsights: "Cloud IAM roles verified against least-privilege policies.",
  },
];

export const TOPOLOGY_EDGES: readonly TopologyEdgeData[] = [
  { id: "e1", source: "INET", target: "EDGE_ROUTER", bandwidthMbps: 10000, defaultPacketState: "NORMAL" },
  { id: "e2", source: "INET", target: "REMOTE_CLIENTS", bandwidthMbps: 2500, defaultPacketState: "NORMAL" },
  { id: "e3", source: "EDGE_ROUTER", target: "FIREWALL", bandwidthMbps: 10000, defaultPacketState: "NORMAL" },
  { id: "e4", source: "EDGE_ROUTER", target: "VPN", bandwidthMbps: 5000, defaultPacketState: "INTERNAL" },
  { id: "e5", source: "FIREWALL", target: "IDS", bandwidthMbps: 10000, defaultPacketState: "AI_ANALYSIS" },
  { id: "e6", source: "FIREWALL", target: "LOAD_BALANCER", bandwidthMbps: 10000, defaultPacketState: "NORMAL" },
  { id: "e7", source: "IDS", target: "THREAT_ENGINE", bandwidthMbps: 10000, defaultPacketState: "AI_ANALYSIS" },
  { id: "e8", source: "THREAT_ENGINE", target: "SIEM", bandwidthMbps: 5000, defaultPacketState: "AI_ANALYSIS" },
  { id: "e9", source: "THREAT_ENGINE", target: "SOC_DASHBOARD", bandwidthMbps: 2500, defaultPacketState: "AI_ANALYSIS" },
  { id: "e10", source: "SIEM", target: "SOC_DASHBOARD", bandwidthMbps: 2500, defaultPacketState: "AI_ANALYSIS" },
  { id: "e11", source: "LOAD_BALANCER", target: "WEB_SERVERS", bandwidthMbps: 10000, defaultPacketState: "NORMAL" },
  { id: "e12", source: "LOAD_BALANCER", target: "APP_SERVERS", bandwidthMbps: 10000, defaultPacketState: "NORMAL" },
  { id: "e13", source: "WEB_SERVERS", target: "APP_SERVERS", bandwidthMbps: 10000, defaultPacketState: "INTERNAL" },
  { id: "e14", source: "WEB_SERVERS", target: "AUTH_SERVICE", bandwidthMbps: 5000, defaultPacketState: "INTERNAL" },
  { id: "e15", source: "APP_SERVERS", target: "DATABASE", bandwidthMbps: 10000, defaultPacketState: "INTERNAL" },
  { id: "e16", source: "APP_SERVERS", target: "AUTH_SERVICE", bandwidthMbps: 5000, defaultPacketState: "INTERNAL" },
  { id: "e17", source: "REMOTE_CLIENTS", target: "VPN", bandwidthMbps: 2500, defaultPacketState: "INTERNAL" },
  { id: "e18", source: "VPN", target: "INTERNAL_DEVICES", bandwidthMbps: 2500, defaultPacketState: "INTERNAL" },
  { id: "e19", source: "INTERNAL_DEVICES", target: "DATABASE", bandwidthMbps: 5000, defaultPacketState: "INTERNAL" },
  { id: "e20", source: "INTERNAL_DEVICES", target: "CLOUD_INFRA", bandwidthMbps: 5000, defaultPacketState: "INTERNAL" },
  { id: "e21", source: "APP_SERVERS", target: "CLOUD_INFRA", bandwidthMbps: 5000, defaultPacketState: "INTERNAL" },
];

export const COLOR_FOR_PACKET_STATE: Record<PacketStateColor, string> = {
  NORMAL: "#10b981", // Emerald
  SUSPICIOUS: "#f59e0b", // Amber
  HIGH_RISK: "#f97316", // Orange
  ACTIVE_THREAT: "#ef4444", // Red
  INTERNAL: "#3b82f6", // Blue
  AI_ANALYSIS: "#a855f7", // Purple
};
