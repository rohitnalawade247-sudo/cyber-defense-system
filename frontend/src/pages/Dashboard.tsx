import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, LogOut, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThreatGauge from "@/components/ThreatGauge";
import LiveThreatChart from "@/components/LiveThreatChart";
import ActivityFeed from "@/components/ActivityFeed";
import StatusCards from "@/components/StatusCards";
import type { SecurityEvent } from "@/lib/security-engine";

interface RawFeedItem {
  time: string;
  msg: string;
  severity: string;
}

interface BackendData {
  risk: number;
  status: string;
  ml_prediction: string;
  attack_type: string;
  failed_logins: number;
  network_traffic: number;
  suspicious_activities: number;
  feed: RawFeedItem[];
}

const Dashboard = () => {
  const navigate = useNavigate();

  const [data, setData] = useState<BackendData | null>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [activityEvents, setActivityEvents] = useState<SecurityEvent[]>([]);
  const [isLive, setIsLive] = useState(true);
  const [error, setError] = useState("");

  async function fetchData() {
    console.log("Calling backend...");
    try {
      const res = await fetch("http://127.0.0.1:5000/api/status");

      if (!res.ok) {
        throw new Error(`API responded with status ${res.status}`);
      }

      const json = await res.json();

      if (!json || typeof json.risk === "undefined") {
        throw new Error("Invalid API response structure");
      }

      setData(json);

      const timeStr = new Date().toLocaleTimeString();

      setChartData((prev) => [
        ...prev.slice(-29),
        {
          time: timeStr,
          threat: json.risk || 0,
          network: json.network_traffic || 0,
          suspicious: json.suspicious_activities || 0,
        },
      ]);

      // Transform raw backend feed items into SecurityEvent objects
      const typePool: SecurityEvent["type"][] = [
        "firewall", "brute_force", "anomaly", "traffic", "malware", "port_scan", "file_transfer",
      ];
      const mapped: SecurityEvent[] = (json.feed || []).map(
        (item: RawFeedItem, idx: number) => ({
          id: `feed-${Date.now()}-${idx}`,
          timestamp: new Date(),
          type: typePool[idx % typePool.length],
          message: item.msg ?? "Security event detected",
          severity: (["LOW", "MEDIUM", "HIGH", "CRITICAL"].includes(item.severity)
            ? item.severity
            : "MEDIUM") as SecurityEvent["severity"],
        })
      );
      setActivityEvents(mapped);

      setError("");
    } catch (err) {
      console.error("Dashboard fetch error:", err);
      setError("Backend not connected or crashed");
    }
  }

  useEffect(() => {
    console.log("Dashboard mounted");

    fetchData();
    const interval = setInterval(fetchData, 2000);

    return () => clearInterval(interval);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // 🔴 ERROR SCREEN
  if (error) {
    return (
      <div className="text-center p-10 text-red-500 font-mono">
        ⚠️ {error}
      </div>
    );
  }

  // ⏳ LOADING
  if (!data) {
    return (
      <div className="text-center p-10 font-mono text-muted-foreground">
        Loading Cyber Defense System...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background cyber-grid">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto flex items-center justify-between py-3 px-4">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-primary" />
            <h1 className="font-mono font-bold text-sm text-foreground text-glow">
              AI CYBER DEFENSE — SOC DASHBOARD
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsLive(!isLive)}
              className={`flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded border ${isLive
                  ? "border-primary/30 text-primary bg-primary/5"
                  : "border-border text-muted-foreground bg-muted"
                }`}
            >
              <Radio className={`w-3 h-3 ${isLive ? "animate-pulse-glow" : ""}`} />
              {isLive ? "LIVE" : "PAUSED"}
            </button>

            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/")}
              className="font-mono text-xs text-muted-foreground hover:text-foreground"
            >
              <LogOut className="w-3.5 h-3.5 mr-1" /> LOGOUT
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 space-y-4">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <StatusCards
            networkTraffic={data.network_traffic}
            failedLogins={data.failed_logins}
            suspiciousActivities={data.suspicious_activities}
            mlPrediction={data.ml_prediction}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-1">
            <ThreatGauge value={data.risk} level={data.status} />
          </div>

          <div className="lg:col-span-2">
            <LiveThreatChart data={chartData} />
          </div>
        </div>

        <ActivityFeed events={activityEvents} />

        <div className="text-xs text-muted-foreground font-mono">
          Attack Type: {data.attack_type} | Prediction: {data.ml_prediction}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;