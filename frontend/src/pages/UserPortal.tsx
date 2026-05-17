import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Shield,
  LogIn,
  LogOut,
  Lock,
  Upload,
  CheckCircle2,
  XCircle,
  Loader2,
  User,
} from "lucide-react";

interface ActivityButton {
  label: string;
  action: string;
  severity: "LOW" | "MEDIUM" | "HIGH";
  icon: React.ReactNode;
  color: string;
  glow: string;
}

const ACTIVITY_BUTTONS: ActivityButton[] = [
  {
    label: "Successful Login",
    action: "Successful login",
    severity: "LOW",
    icon: <LogIn className="w-4 h-4" />,
    color: "from-emerald-600 to-green-500",
    glow: "hover:shadow-emerald-500/40",
  },
  {
    label: "Failed Login",
    action: "Failed login attempt",
    severity: "HIGH",
    icon: <LogOut className="w-4 h-4" />,
    color: "from-rose-700 to-red-500",
    glow: "hover:shadow-rose-500/40",
  },
  {
    label: "Access Restricted Page",
    action: "Accessed restricted page",
    severity: "HIGH",
    icon: <Lock className="w-4 h-4" />,
    color: "from-amber-600 to-orange-500",
    glow: "hover:shadow-amber-500/40",
  },
  {
    label: "Upload File",
    action: "File upload",
    severity: "MEDIUM",
    icon: <Upload className="w-4 h-4" />,
    color: "from-sky-600 to-blue-500",
    glow: "hover:shadow-sky-500/40",
  },
];

const SEVERITY_BADGE: Record<string, string> = {
  LOW: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  MEDIUM: "bg-amber-500/20 text-amber-300 border-amber-500/40",
  HIGH: "bg-rose-500/20 text-rose-300 border-rose-500/40",
};

interface LogEntry {
  id: number;
  action: string;
  severity: string;
  time: string;
  success: boolean;
}

const UserPortal = () => {
  const [username, setUsername] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [responseMsg, setResponseMsg] = useState("");
  const [log, setLog] = useState<LogEntry[]>([]);
  const [counter, setCounter] = useState(0);

  const sendActivity = async (action: string, severity: "LOW" | "MEDIUM" | "HIGH") => {
    if (!username.trim()) {
      setResponseMsg("⚠️ Please enter a username first.");
      setStatus("error");
      setTimeout(() => setStatus("idle"), 2500);
      return;
    }

    setStatus("sending");

    try {
      const res = await fetch("http://127.0.0.1:5000/api/user-activity", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), action, severity }),
      });

      const data = await res.json();
      setResponseMsg(data.status ?? "Activity logged");
      setStatus("success");

      const entry: LogEntry = {
        id: counter,
        action,
        severity,
        time: new Date().toLocaleTimeString(),
        success: true,
      };
      setLog((prev) => [entry, ...prev].slice(0, 8));
      setCounter((c) => c + 1);
    } catch {
      setResponseMsg("❌ Backend not reachable. Is Flask running?");
      setStatus("error");
    }

    setTimeout(() => setStatus("idle"), 2500);
  };

  return (
    <div
      className="min-h-screen bg-[#0a0d14] text-white"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 20% 50%, rgba(56,189,248,0.04) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(99,102,241,0.05) 0%, transparent 60%)",
      }}
    >
      {/* Grid overlay */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Header */}
      <header className="relative z-10 border-b border-white/5 bg-white/[0.02] backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
            <Shield className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h1 className="text-sm font-bold font-mono tracking-widest text-white/90 uppercase">
              Cyber Sentinel
            </h1>
            <p className="text-[10px] text-white/40 font-mono tracking-wider">User Activity Portal</p>
          </div>
        </div>
        <a
          href="/dashboard"
          className="text-xs font-mono text-indigo-400 hover:text-indigo-300 transition-colors border border-indigo-500/20 hover:border-indigo-400/40 px-3 py-1.5 rounded-lg"
        >
          → SOC Dashboard
        </a>
      </header>

      <main className="relative z-10 max-w-xl mx-auto px-4 pt-16 pb-24 space-y-8">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-2"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-mono mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            LIVE ACTIVITY SIMULATION
          </div>
          <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
            User Interaction Portal
          </h2>
          <p className="text-sm text-white/40 font-mono">
            Simulate user actions — they appear live on the SOC dashboard
          </p>
        </motion.div>

        {/* Username input */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative"
        >
          <label className="block text-xs font-mono text-white/50 mb-2 tracking-wider uppercase">
            Username
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30 pointer-events-none" />
            <input
              id="portal-username"
              type="text"
              placeholder="e.g. john_doe"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-white/[0.04] border border-white/10 rounded-xl pl-9 pr-4 py-3 text-sm font-mono text-white placeholder-white/25 focus:outline-none focus:border-indigo-500/50 focus:bg-white/[0.06] transition-all"
            />
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-3"
        >
          <label className="block text-xs font-mono text-white/50 tracking-wider uppercase">
            Simulate Action
          </label>
          <div className="grid grid-cols-2 gap-3">
            {ACTIVITY_BUTTONS.map((btn) => (
              <motion.button
                key={btn.label}
                id={`btn-${btn.label.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => sendActivity(btn.action, btn.severity)}
                disabled={status === "sending"}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`relative flex items-center gap-2.5 px-4 py-3.5 rounded-xl text-sm font-semibold font-mono text-white
                  bg-gradient-to-br ${btn.color} shadow-lg ${btn.glow}
                  hover:shadow-xl transition-all duration-200
                  disabled:opacity-60 disabled:cursor-not-allowed`}
              >
                {btn.icon}
                <div className="text-left">
                  <div className="text-xs leading-tight">{btn.label}</div>
                  <div
                    className={`text-[10px] mt-0.5 px-1.5 py-0.5 rounded-full border inline-block ${SEVERITY_BADGE[btn.severity]}`}
                  >
                    {btn.severity}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Status feedback */}
        <AnimatePresence mode="wait">
          {status !== "idle" && (
            <motion.div
              key={status}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-sm font-mono ${
                status === "sending"
                  ? "bg-indigo-500/10 border-indigo-500/20 text-indigo-300"
                  : status === "success"
                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300"
                  : "bg-rose-500/10 border-rose-500/20 text-rose-300"
              }`}
            >
              {status === "sending" && <Loader2 className="w-4 h-4 animate-spin" />}
              {status === "success" && <CheckCircle2 className="w-4 h-4" />}
              {status === "error" && <XCircle className="w-4 h-4" />}
              <span>{status === "sending" ? "Sending to backend..." : responseMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Activity log */}
        {log.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-3"
          >
            <label className="block text-xs font-mono text-white/50 tracking-wider uppercase">
              Session Log
            </label>
            <div className="space-y-2">
              <AnimatePresence initial={false}>
                {log.map((entry) => (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    className="flex items-center justify-between bg-white/[0.03] border border-white/5 rounded-lg px-4 py-2.5 text-xs font-mono"
                  >
                    <div className="flex items-center gap-2 text-white/70">
                      <span className="text-white/30">{entry.time}</span>
                      <span>{entry.action}</span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${SEVERITY_BADGE[entry.severity]}`}
                    >
                      {entry.severity}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};

export default UserPortal;
