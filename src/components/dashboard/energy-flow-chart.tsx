"use client";

import React, { useState } from "react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";
import { useEnergyData } from "@/contexts/EnergyContext";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Sun, Wind, Battery, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

const sources = [
  { id: "solar", label: "Solar", color: "#00FF88", icon: Sun },
  { id: "wind", label: "Wind", color: "#3B82F6", icon: Wind },
  { id: "battery", label: "Battery", color: "#F59E0B", icon: Battery },
  { id: "grid", label: "Grid", color: "#EF4444", icon: Zap },
];

export function EnergyFlowChart() {
  const { data } = useEnergyData();
  const [activeSources, setActiveSources] = useState<Record<string, boolean>>({
    solar: true,
    wind: true,
    battery: true,
    grid: true,
  });

  const toggleSource = (id: string) => {
    setActiveSources((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <GlassCard className="col-span-1 lg:col-span-2 flex flex-col min-h-[400px]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-xl font-bold font-sans">Energy Flow</h2>
          <p className="text-sm text-muted-foreground">24-hour generation & consumption</p>
        </div>

        <div className="flex space-x-2">
          {sources.map((source) => {
            const Icon = source.icon;
            const isActive = activeSources[source.id];

            return (
              <Button
                key={source.id}
                variant="outline"
                size="sm"
                onClick={() => toggleSource(source.id)}
                className={cn(
                  "border-white/10 hover:bg-white/10 transition-colors",
                  isActive ? "bg-white/5" : "opacity-50 grayscale"
                )}
                style={{
                  boxShadow: isActive ? `0 0 10px ${source.color}20` : "none",
                }}
              >
                <Icon
                  className="w-4 h-4 mr-2"
                  style={{ color: source.color }}
                />
                <span className="hidden sm:inline">{source.label}</span>
              </Button>
            );
          })}
        </div>
      </div>

      <div className="flex-grow w-full h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              {sources.map((source) => (
                <linearGradient key={`gradient-${source.id}`} id={`color-${source.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={source.color} stopOpacity={0.3} />
                  <stop offset="95%" stopColor={source.color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
            <XAxis
              dataKey="time"
              stroke="rgba(255,255,255,0.2)"
              tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12, fontFamily: "var(--font-mono)" }}
              tickMargin={10}
            />
            <YAxis
              stroke="rgba(255,255,255,0.2)"
              tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 12, fontFamily: "var(--font-mono)" }}
              tickFormatter={(val) => `${val}k`}
              tickMargin={10}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "rgba(11, 17, 32, 0.9)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "8px",
                color: "#fff"
              }}
              itemStyle={{ fontFamily: "var(--font-sans)", fontSize: "14px" }}
              labelStyle={{ fontFamily: "var(--font-mono)", color: "rgba(255,255,255,0.5)", marginBottom: "8px" }}
            />
            {sources.map(
              (source) =>
                activeSources[source.id] && (
                  <Area
                    key={source.id}
                    type="monotone"
                    dataKey={source.id}
                    stroke={source.color}
                    strokeWidth={2}
                    fillOpacity={1}
                    fill={`url(#color-${source.id})`}
                    animationDuration={1500}
                  />
                )
            )}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </GlassCard>
  );
}
