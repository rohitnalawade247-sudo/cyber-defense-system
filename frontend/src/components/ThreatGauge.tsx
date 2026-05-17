import { motion } from "framer-motion";
import type { ThreatLevel } from "@/lib/security-engine";

interface ThreatGaugeProps {
  value: number;
  level: ThreatLevel;
}

const levelConfig: Record<ThreatLevel, { color: string; label: string }> = {
  LOW: { color: "text-threat-low", label: "SECURE" },
  MEDIUM: { color: "text-threat-medium", label: "ELEVATED" },
  HIGH: { color: "text-threat-high", label: "DANGER" },
  CRITICAL: { color: "text-threat-critical", label: "CRITICAL" },
};

const ThreatGauge = ({ value, level }: ThreatGaugeProps) => {
  const config = levelConfig[level];
  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference - (value / 100) * circumference * 0.75;

  return (
    <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
      <h3 className="text-xs font-mono text-muted-foreground mb-4">THREAT ASSESSMENT</h3>
      <div className="flex items-center justify-center">
        <div className="relative w-48 h-48">
          <svg viewBox="0 0 160 160" className="w-full h-full -rotate-[135deg]">
            {/* Background arc */}
            <circle
              cx="80" cy="80" r="70"
              fill="none"
              stroke="hsl(var(--muted))"
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * 0.25}
              strokeLinecap="round"
            />
            {/* Value arc */}
            <motion.circle
              cx="80" cy="80" r="70"
              fill="none"
              stroke={level === "LOW" ? "hsl(var(--threat-low))" : level === "MEDIUM" ? "hsl(var(--threat-medium))" : level === "HIGH" ? "hsl(var(--threat-high))" : "hsl(var(--threat-critical))"}
              strokeWidth="8"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: "easeOut" }}
              strokeLinecap="round"
              className="drop-shadow-lg"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.span
              key={value}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className={`text-4xl font-mono font-bold ${config.color}`}
            >
              {value}%
            </motion.span>
            <span className={`text-xs font-mono ${config.color} animate-pulse-glow`}>
              {config.label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreatGauge;
