import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, AlertTriangle, Lock, User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface LoginProps {
  onLogin?: (failedAttempts: number) => void;
}

const Login = ({ onLogin }: LoginProps) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [error, setError] = useState("");
  const [isLocked, setIsLocked] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (isLocked) return;

    try {
      const res = await fetch("http://127.0.0.1:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          username,
          password
        })
      });

      const data = await res.json();

      // 🔥 Update UI based on backend
      setFailedAttempts(data.failed_attempts || 0);

      if (data.locked) {
        setIsLocked(true);
        setError("Account locked — suspicious activity detected!");
        return;
      }

      if (data.success) {
        setError("");
        onLogin?.(data.failed_attempts || 0);
        navigate("/dashboard");
      } else {
        setError(data.message);
      }

    } catch (err) {
      console.error(err);
      setError("Server error — backend not reachable");
    }
  };

  const threatColor =
    failedAttempts === 0
      ? "text-success"
      : failedAttempts < 3
      ? "text-warning"
      : "text-destructive";

  return (
    <div className="min-h-screen bg-background cyber-grid flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 scanline opacity-50" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Header */}
        <div className="text-center mb-8">
          <motion.div
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 cyber-border mb-4"
          >
            <Shield className="w-8 h-8 text-primary" />
          </motion.div>
          <h1 className="text-2xl font-mono font-bold text-foreground text-glow">
            AI CYBER DEFENSE
          </h1>
          <p className="text-muted-foreground font-mono text-sm mt-1">
            SECURITY OPERATIONS CENTER
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-card border border-border rounded-lg p-6 cyber-glow">
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-border">
            <span className="text-xs font-mono text-muted-foreground">SYSTEM AUTH</span>
            <div className="flex items-center gap-2">
              <span className={`text-xs font-mono ${threatColor}`}>
                FAILED: {failedAttempts}
              </span>
              <div
                className={`w-2 h-2 rounded-full ${
                  failedAttempts === 0
                    ? "bg-success"
                    : failedAttempts < 3
                    ? "bg-warning"
                    : "bg-destructive"
                } animate-pulse-glow`}
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-mono text-muted-foreground flex items-center gap-2">
                <User className="w-3 h-3" /> USERNAME
              </label>
              <Input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={isLocked}
              />
            </div>

            <div>
              <label className="text-xs font-mono text-muted-foreground flex items-center gap-2">
                <Lock className="w-3 h-3" /> PASSWORD
              </label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLocked}
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 p-3 rounded text-xs font-mono bg-destructive/10 text-destructive border border-destructive/30">
                <AlertTriangle className="w-4 h-4" />
                {error}
              </div>
            )}

            <Button
              type="submit"
              disabled={isLocked}
              className="w-full font-mono text-sm"
            >
              {isLocked ? "SYSTEM LOCKED" : "AUTHENTICATE"}
            </Button>
          </form>

          <p className="text-xs text-muted-foreground text-center mt-4">
            Demo: admin / cyber2024
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;