"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { useEnergyData } from "@/contexts/EnergyContext";
import { RadialBarChart, RadialBar, Legend, ResponsiveContainer, Tooltip } from "recharts";
import { Trees, Globe, Droplets, Wind } from "lucide-react";
import { motion } from "framer-motion";

export default function CarbonTrackerPage() {
  const { kpis } = useEnergyData();

  // Mock data for Radial Bar
  const radialData = [
    { name: "Grid Fossil", uv: 31.47, fill: "#EF4444" },
    { name: "Wind", uv: 26.69, fill: "#3B82F6" },
    { name: "Solar", uv: 41.84, fill: "#00FF88" },
  ];

  const goalPercentage = 78;

  const equivalents = [
    { label: "Trees Planted", value: Math.round(kpis.carbonSaved * 3.8), icon: Trees, color: "text-primary", bg: "bg-primary/20" },
    { label: "Gallons of Gas", value: Math.round(kpis.carbonSaved * 1.2), icon: Droplets, color: "text-chart-5", bg: "bg-chart-5/20" },
    { label: "Miles Driven", value: Math.round(kpis.carbonSaved * 25.3), icon: Globe, color: "text-chart-2", bg: "bg-chart-2/20" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold font-sans tracking-tight">Decarbonization Tracker</h1>
          <p className="text-muted-foreground mt-1">Campus sustainability metrics and goals</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Counter */}
          <GlassCard className="lg:col-span-2 flex flex-col items-center justify-center p-12 text-center relative overflow-hidden bg-gradient-to-br from-primary/10 to-transparent">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Trees className="w-64 h-64 text-primary" />
            </div>
            
            <p className="text-lg text-primary font-mono uppercase tracking-widest mb-4 z-10">Total Carbon Offset</p>
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, type: "spring" }}
              className="flex items-baseline space-x-2 z-10"
            >
              <span className="text-7xl md:text-9xl font-black tracking-tighter text-white drop-shadow-[0_0_30px_rgba(0,255,136,0.3)]">
                {kpis.carbonSaved.toFixed(1)}
              </span>
              <span className="text-2xl md:text-4xl text-white/50 font-bold">kg</span>
            </motion.div>
            <p className="text-sm text-muted-foreground mt-4 z-10">Saved primarily through solar generation and AI load shifting</p>
          </GlassCard>

          {/* Monthly Progress */}
          <GlassCard className="flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold font-sans mb-2">Monthly Goal</h3>
              <p className="text-sm text-muted-foreground mb-6">Target: 5,000 kg reduction</p>
            </div>
            
            <div className="flex-grow flex flex-col justify-center">
              <div className="flex justify-between items-end mb-2">
                <span className="text-4xl font-bold font-mono text-white">{goalPercentage}%</span>
              </div>
              <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden mb-4">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${goalPercentage}%` }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-primary/50 to-primary rounded-full relative"
                >
                  <div className="absolute top-0 right-0 bottom-0 left-0 bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)] bg-[length:1rem_1rem] animate-[stripes_1s_linear_infinite]" />
                </motion.div>
              </div>
              <p className="text-xs text-muted-foreground text-right">{goalPercentage}% of monthly target reached</p>
            </div>
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Equivalents */}
          <GlassCard>
            <h3 className="text-lg font-bold font-sans mb-6">Environmental Equivalents</h3>
            <div className="space-y-4">
              {equivalents.map((eq, i) => (
                <motion.div 
                  key={eq.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center p-4 rounded-xl bg-white/5 border border-white/5"
                >
                  <div className={`w-12 h-12 rounded-full ${eq.bg} flex items-center justify-center mr-4`}>
                    <eq.icon className={`w-6 h-6 ${eq.color}`} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground font-sans">{eq.label}</p>
                    <p className="text-2xl font-bold font-mono">{eq.value.toLocaleString()}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>

          {/* Energy Mix Radial */}
          <GlassCard className="flex flex-col">
            <h3 className="text-lg font-bold font-sans mb-2">Clean Energy Mix</h3>
            <p className="text-sm text-muted-foreground">Ratio of renewables vs fossil fuels</p>
            
            <div className="flex-grow min-h-[300px] mt-4 relative">
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart 
                  cx="50%" 
                  cy="50%" 
                  innerRadius="30%" 
                  outerRadius="100%" 
                  barSize={15} 
                  data={radialData}
                  startAngle={180}
                  endAngle={-180}
                >
                  <RadialBar
                    background={{ fill: "rgba(255,255,255,0.05)" }}
                    dataKey="uv"
                    cornerRadius={10}
                  />
                  <Legend iconSize={10} layout="vertical" verticalAlign="middle" wrapperStyle={{ right: 0, color: "white" }} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: "rgba(11, 17, 32, 0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }}
                    itemStyle={{ color: "white" }}
                  />
                </RadialBarChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none pr-10">
                <Wind className="w-10 h-10 text-white/20" />
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
      
      <style jsx global>{`
        @keyframes stripes {
          from { background-position: 1rem 0; }
          to { background-position: 0 0; }
        }
      `}</style>
    </DashboardLayout>
  );
}
