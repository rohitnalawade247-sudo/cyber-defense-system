import { motion, AnimatePresence } from "framer-motion";
import { Shield, Bug, KeyRound, Activity, HardDrive, Radar } from "lucide-react";
import type { SecurityEvent } from "@/lib/security-engine";

const iconMap: Record<SecurityEvent["type"], React.ElementType> = {
  firewall: Shield,
  malware: Bug,
  brute_force: KeyRound,
  anomaly: Activity,
  traffic: Activity,
  file_transfer: HardDrive,
  port_scan: Radar,
};

const severityStyles: Record<string, string> = {
  LOW: "border-l-threat-low text-threat-low",
  MEDIUM: "border-l-threat-medium text-threat-medium",
  HIGH: "border-l-threat-high text-threat-high",
  CRITICAL: "border-l-threat-critical text-threat-critical",
};

interface ActivityFeedProps {
  events: SecurityEvent[];
}

const ActivityFeed = ({ events }: ActivityFeedProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 cyber-glow h-full">
      <h3 className="text-xs font-mono text-muted-foreground mb-4">
        ACTIVITY FEED <span className="text-primary">({events.length})</span>
      </h3>
      <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
        <AnimatePresence initial={false}>
          {events.map((event) => {
            const Icon = iconMap[event.type];
            const styles = severityStyles[event.severity];
            return (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className={`border-l-2 ${styles} bg-muted/50 rounded-r p-3`}
              >
                <div className="flex items-start gap-2">
                  <Icon className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-foreground leading-relaxed">{event.message}</p>
                    <p className="text-[10px] font-mono text-muted-foreground mt-1">
                      {event.timestamp.toLocaleTimeString()} · {event.severity}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ActivityFeed;
