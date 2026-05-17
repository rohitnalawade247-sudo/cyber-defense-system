// Fuzzy Logic + ML Engine — mirrors Python backend, can also fetch real data

export type ThreatLevel = "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export interface SecurityEvent {
  id: string;
  timestamp: Date;
  type: "firewall" | "malware" | "brute_force" | "anomaly" | "traffic" | "file_transfer" | "port_scan";
  message: string;
  severity: ThreatLevel;
}

export interface ThreatState {
  overallThreat: number; // 0-100
  threatLevel: ThreatLevel;
  failedLogins: number;
  networkTraffic: number; // 0-100
  suspiciousActivities: number; // 0-100
  mlPrediction: "NORMAL" | "ATTACK";
  events: SecurityEvent[];
}

const EVENT_TEMPLATES: Omit<SecurityEvent, "id" | "timestamp">[] = [
  { type: "firewall", message: "Firewall rule triggered — blocked incoming connection from 192.168.1.105", severity: "MEDIUM" },
  { type: "malware", message: "Malicious script execution prevented in /tmp/payload.sh", severity: "HIGH" },
  { type: "brute_force", message: "Multiple failed login attempts detected from 10.0.0.42", severity: "HIGH" },
  { type: "file_transfer", message: "Suspicious file transfer blocked — 2.3GB outbound to unknown IP", severity: "CRITICAL" },
  { type: "traffic", message: "Unusual outbound traffic spike observed — 450% above baseline", severity: "MEDIUM" },
  { type: "port_scan", message: "Anomaly detected in port scan behavior from 172.16.0.8", severity: "HIGH" },
  { type: "anomaly", message: "Unauthorized API access attempt on /admin/config endpoint", severity: "HIGH" },
  { type: "traffic", message: "DNS tunneling pattern detected in outbound queries", severity: "CRITICAL" },
  { type: "firewall", message: "Geo-blocked connection attempt from restricted region", severity: "LOW" },
  { type: "anomaly", message: "Rapid page refresh detected — possible bot activity", severity: "MEDIUM" },
  { type: "malware", message: "Known C2 beacon signature detected in network traffic", severity: "CRITICAL" },
  { type: "brute_force", message: "SSH brute force attack detected — 847 attempts in 60 seconds", severity: "HIGH" },
];

// Fuzzy logic simulation (used as fallback when backend is offline)
function fuzzyThreatLevel(failedLogins: number, networkTraffic: number, suspiciousActivities: number): number {
  const loginScore = Math.min(failedLogins * 15, 100);
  const trafficScore = networkTraffic;
  const suspiciousScore = suspiciousActivities;
  return Math.min(100, loginScore * 0.35 + trafficScore * 0.35 + suspiciousScore * 0.3);
}

function classifyThreat(score: number): ThreatLevel {
  if (score < 25) return "LOW";
  if (score < 50) return "MEDIUM";
  if (score < 75) return "HIGH";
  return "CRITICAL";
}

let eventCounter = 0;

export function generateRandomEvent(): SecurityEvent {
  const template = EVENT_TEMPLATES[Math.floor(Math.random() * EVENT_TEMPLATES.length)];
  return {
    ...template,
    id: `evt-${++eventCounter}-${Date.now()}`,
    timestamp: new Date(),
  };
}

export function simulateThreatState(failedLoginAttempts: number): ThreatState {
  const networkTraffic = Math.random() * 100;
  const suspiciousActivities = Math.random() * 100;
  const overallThreat = fuzzyThreatLevel(failedLoginAttempts, networkTraffic, suspiciousActivities);
  const threatLevel = classifyThreat(overallThreat);
  const mlPrediction = overallThreat > 45 ? "ATTACK" : "NORMAL";

  return {
    overallThreat: Math.round(overallThreat),
    threatLevel,
    failedLogins: failedLoginAttempts,
    networkTraffic: Math.round(networkTraffic),
    suspiciousActivities: Math.round(suspiciousActivities),
    mlPrediction,
    events: [],
  };
}

// Fetch REAL threat state from the Python Flask backend
interface BackendStatus {
  risk: number;
  status: string;
  network_traffic: number;
  suspicious_activities: number;
  failed_logins: number;
  ml_prediction: "NORMAL" | "ATTACK";
  feed: { time: string; msg: string; severity: string }[];
}

export async function fetchRealThreatState(failedLoginAttempts: number): Promise<ThreatState> {
  try {
    const res = await fetch("/api/status", { signal: AbortSignal.timeout(3000) });
    if (!res.ok) throw new Error("Backend returned non-OK status");
    const data: BackendStatus = await res.json();

    const overallThreat = Math.round(data.risk);
    const threatLevel = classifyThreat(overallThreat);

    return {
      overallThreat,
      threatLevel,
      failedLogins: data.failed_logins ?? failedLoginAttempts,
      networkTraffic: Math.round(data.network_traffic),
      suspiciousActivities: Math.round(data.suspicious_activities),
      mlPrediction: data.ml_prediction ?? (overallThreat > 45 ? "ATTACK" : "NORMAL"),
      events: [],
    };
  } catch {
    // Backend offline — fall back to simulation
    return simulateThreatState(failedLoginAttempts);
  }
}

// History for charts
export interface ThreatDataPoint {
  time: string;
  threat: number;
  network: number;
  suspicious: number;
}
