"use client";

import React, { useState } from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CloudLightning } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { motion } from "framer-motion";

export default function LoginPage() {
  const { login, loading } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"Campus Admin" | "State Admin">("Campus Admin");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setIsSubmitting(true);
    await login(email, role);
    setIsSubmitting(false);
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-background">
      {/* Particle Background effect Mock using CSS and framer motion */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-[10%] w-[30rem] h-[30rem] bg-primary/20 rounded-full blur-[128px] opacity-50 mix-blend-screen" />
        <div className="absolute bottom-[10%] right-[10%] w-[40rem] h-[40rem] bg-chart-2/20 rounded-full blur-[128px] opacity-30 mix-blend-screen" />
        
        {/* Animated grid lines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,#000_10%,transparent_100%)]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-10">
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-16 h-16 mx-auto bg-primary/20 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(0,255,136,0.3)]"
          >
            <CloudLightning className="w-8 h-8 text-primary" />
          </motion.div>
          
          <h1 className="text-4xl font-bold tracking-tight text-white mb-2 font-sans">
            GARUDA
          </h1>
          <p className="text-primary tracking-widest uppercase font-mono text-sm max-w-xs mx-auto">
            Energy Intelligence Platform
          </p>
        </div>

        <GlassCard className="p-8 backdrop-blur-xl border border-white/10 shadow-2xl bg-[#0B1120]/60">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex p-1 bg-white/5 rounded-xl border border-white/10 p-1 mb-8">
              {(["Campus Admin", "State Admin"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRole(r)}
                  className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    role === r
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "text-muted-foreground hover:text-white"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <Label className="text-muted-foreground font-sans">Email Address</Label>
              <Input
                type="email"
                placeholder="admin@campus.edu"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/50 focus:border-primary/50 focus:ring-primary/50 font-mono h-12"
                required
              />
            </div>

            <div className="space-y-2">
              <Label className="text-muted-foreground font-sans">Password</Label>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-white/5 border-white/10 text-white placeholder:text-muted-foreground/50 focus:border-primary/50 focus:ring-primary/50 font-mono h-12"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isSubmitting || loading}
              className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(0,255,136,0.4)] transition-all font-bold text-base"
            >
              {isSubmitting ? "Authenticating..." : "Access Mainframe"}
            </Button>
            
            <p className="text-center text-xs text-muted-foreground mt-6 font-mono">
              Secure authentication via Supabase standard mock
            </p>
          </form>
        </GlassCard>
      </motion.div>
    </div>
  );
}
