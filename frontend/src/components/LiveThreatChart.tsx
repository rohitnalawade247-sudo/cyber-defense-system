import { Area, AreaChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import type { ThreatDataPoint } from "@/lib/security-engine";

interface LiveThreatChartProps {
  data: ThreatDataPoint[];
}

const LiveThreatChart = ({ data }: LiveThreatChartProps) => {
  return (
    <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
      <h3 className="text-xs font-mono text-muted-foreground mb-4">LIVE THREAT TIMELINE</h3>
      <ResponsiveContainer width="100%" height={220}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="threatGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(0, 80%, 55%)" stopOpacity={0.4} />
              <stop offset="100%" stopColor="hsl(0, 80%, 55%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="networkGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(200, 100%, 50%)" stopOpacity={0.3} />
              <stop offset="100%" stopColor="hsl(200, 100%, 50%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis dataKey="time" tick={{ fontSize: 10, fill: "hsl(220, 10%, 50%)", fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: "hsl(220, 10%, 50%)", fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(220, 18%, 10%)",
              border: "1px solid hsl(220, 15%, 18%)",
              borderRadius: "4px",
              fontFamily: "JetBrains Mono",
              fontSize: "11px",
            }}
          />
          <Area type="monotone" dataKey="threat" stroke="hsl(0, 80%, 55%)" fill="url(#threatGrad)" strokeWidth={2} name="Threat" />
          <Area type="monotone" dataKey="network" stroke="hsl(200, 100%, 50%)" fill="url(#networkGrad)" strokeWidth={1.5} name="Network" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default LiveThreatChart;
