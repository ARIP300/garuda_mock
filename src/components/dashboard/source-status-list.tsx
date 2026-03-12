"use client";

import React from "react";
import { GlassCard } from "@/components/ui/glass-card";
import { useEnergyData } from "@/contexts/EnergyContext";
import { motion } from "framer-motion";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

const statusConfig = {
  active: { color: "bg-primary", label: "Active" },
  standby: { color: "bg-chart-2", label: "Standby" },
  charging: { color: "bg-warning", label: "Charging" },
  backup: { color: "bg-destructive", label: "Backup Mode" },
};

const sourceNames: Record<string, string> = {
  solar: "Solar Array",
  wind: "Wind Turbines",
  battery: "BESS Storage",
  grid: "Utility Grid",
};

export function SourceStatusList() {
  const { activeSources } = useEnergyData();

  // In a real app we'd allow reordering priority
  const sources = Object.entries(activeSources);

  return (
    <GlassCard className="flex flex-col h-full">
      <div className="mb-6">
        <h2 className="text-xl font-bold font-sans">Live Sources</h2>
        <p className="text-sm text-muted-foreground">Current system priority</p>
      </div>

      <div className="space-y-3 flex-grow">
        {sources.map(([key, status], index) => {
          const config = statusConfig[status as keyof typeof statusConfig];
          const isPulse = status === "active" || status === "charging";

          return (
            <motion.div
              key={key}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 hover:bg-white/10 transition-colors cursor-grab active:cursor-grabbing"
            >
              <div className="flex items-center">
                <GripVertical className="w-4 h-4 text-muted-foreground mr-3" />
                <span className="font-medium font-sans">{sourceNames[key]}</span>
              </div>

              <div className="flex items-center">
                <span className="text-xs text-muted-foreground mr-3 font-mono">
                  {config.label}
                </span>
                <div className="relative flex h-3 w-3">
                  {isPulse && (
                    <span
                      className={cn(
                        "animate-ping absolute inline-flex h-full w-full rounded-full opacity-75",
                        config.color
                      )}
                    />
                  )}
                  <span
                    className={cn(
                      "relative inline-flex rounded-full h-3 w-3",
                      config.color
                    )}
                  />
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </GlassCard>
  );
}
