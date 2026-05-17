import { motion } from "framer-motion";
import { Wifi, KeyRound, Eye, Brain } from "lucide-react";

interface StatusCardsProps {
  networkTraffic: number;
  failedLogins: number;
  suspiciousActivities: number;
  mlPrediction: "NORMAL" | "ATTACK";
}

const StatusCards = ({ networkTraffic, failedLogins, suspiciousActivities, mlPrediction }: StatusCardsProps) => {
  const cards = [
    {
      label: "NETWORK TRAFFIC",
      value: `${networkTraffic}%`,
      icon: Wifi,
      color: networkTraffic > 70 ? "text-threat-high" : networkTraffic > 40 ? "text-threat-medium" : "text-threat-low",
    },
    {
      label: "FAILED LOGINS",
      value: failedLogins.toString(),
      icon: KeyRound,
      color: failedLogins > 3 ? "text-threat-high" : failedLogins > 0 ? "text-threat-medium" : "text-threat-low",
    },
    {
      label: "SUSPICIOUS",
      value: `${suspiciousActivities}%`,
      icon: Eye,
      color: suspiciousActivities > 70 ? "text-threat-high" : suspiciousActivities > 40 ? "text-threat-medium" : "text-threat-low",
    },
    {
      label: "ML PREDICTION",
      value: mlPrediction,
      icon: Brain,
      color: mlPrediction === "ATTACK" ? "text-threat-high" : "text-threat-low",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="bg-card border border-border rounded-lg p-4 cyber-glow"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-mono text-muted-foreground">{card.label}</span>
            <card.icon className={`w-3.5 h-3.5 ${card.color}`} />
          </div>
          <motion.p
            key={card.value}
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            className={`text-xl font-mono font-bold ${card.color}`}
          >
            {card.value}
          </motion.p>
        </motion.div>
      ))}
    </div>
  );
};

export default StatusCards;
