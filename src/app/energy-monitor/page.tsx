"use client";

import React from "react";
import { DashboardLayout } from "@/components/layout/dashboard-layout";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { DownloadCloud, CalendarClock } from "lucide-react";
import { useEnergyData } from "@/contexts/EnergyContext";
import { 
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, 
  Tooltip, ResponsiveContainer, Legend 
} from "recharts";

export default function EnergyMonitorPage() {
  const { data } = useEnergyData();

  // Pseudo-heatmap grid data
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const hours = Array.from({length: 24}, (_, i) => i);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold font-sans tracking-tight">Energy Monitor</h1>
            <p className="text-muted-foreground mt-1">Detailed generation and consumption analytics</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="bg-white/5 border-white/10 hover:bg-white/10">
              <CalendarClock className="w-4 h-4 mr-2" />
              Last 7 Days
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              <DownloadCloud className="w-4 h-4 mr-2" />
              Export CSV
            </Button>
          </div>
        </div>

        {/* Full Width Line Chart */}
        <GlassCard className="h-[450px]">
          <h3 className="text-lg font-bold font-sans mb-6">Aggregate Load vs Generation</h3>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
              <XAxis dataKey="time" stroke="rgba(255,255,255,0.2)" tick={{fill: "rgba(255,255,255,0.5)", fontSize: 12}} />
              <YAxis stroke="rgba(255,255,255,0.2)" tick={{fill: "rgba(255,255,255,0.5)", fontSize: 12}} />
              <Tooltip 
                contentStyle={{ backgroundColor: "rgba(11, 17, 32, 0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }}
              />
              <Legend wrapperStyle={{ paddingTop: "20px" }} />
              <Line type="monotone" dataKey="solar" name="Solar" stroke="#00FF88" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="grid" name="Grid" stroke="#EF4444" strokeWidth={3} dot={false} />
              <Line type="monotone" dataKey="wind" name="Wind" stroke="#3B82F6" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Source Comparison Bar Chart */}
          <GlassCard className="h-[400px]">
            <h3 className="text-lg font-bold font-sans mb-6">Source Comparison (Daily)</h3>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.slice(8, 16)} margin={{ top: 10, right: 10, left: -20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="time" stroke="rgba(255,255,255,0.2)" tick={{fill: "rgba(255,255,255,0.5)", fontSize: 12}} />
                <YAxis stroke="rgba(255,255,255,0.2)" tick={{fill: "rgba(255,255,255,0.5)", fontSize: 12}} />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.1)'}}
                  contentStyle={{ backgroundColor: "rgba(11, 17, 32, 0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px" }}
                />
                <Bar dataKey="solar" name="Solar" fill="#00FF88" radius={[4, 4, 0, 0]} stackId="a" />
                <Bar dataKey="wind" name="Wind" fill="#3B82F6" radius={[4, 4, 0, 0]} stackId="a" />
                <Bar dataKey="grid" name="Grid" fill="#EF4444" radius={[4, 4, 0, 0]} stackId="a" />
              </BarChart>
            </ResponsiveContainer>
          </GlassCard>

          {/* Peak Demand Heatmap (Mocked Grid) */}
          <GlassCard className="h-[400px] overflow-hidden flex flex-col">
            <h3 className="text-lg font-bold font-sans mb-2">Peak Demand Heatmap</h3>
            <p className="text-sm text-muted-foreground mb-4">Historical 7-day intensity</p>
            
            <div className="flex-grow overflow-auto scrollbar-thin scrollbar-thumb-white/10">
              <div className="min-w-[500px]">
                <div className="flex mb-1">
                  <div className="w-10"></div>
                  {hours.filter(h => h % 2 === 0).map(h => (
                    <div key={h} className="flex-1 text-xs text-muted-foreground text-center font-mono">{h}:00</div>
                  ))}
                </div>
                {days.map((day, dIdx) => (
                  <div key={day} className="flex items-center mb-1">
                    <div className="w-10 text-xs text-muted-foreground font-mono">{day}</div>
                    <div className="flex-1 flex gap-1">
                      {hours.map(hour => {
                        // Create a fake pattern
                        const intensity = 
                          (dIdx < 5 && hour > 8 && hour < 18) ? Math.random() * 0.5 + 0.5 : // Weekday work hours
                          (hour > 18 && hour < 22) ? Math.random() * 0.4 + 0.3 : // Evening
                          Math.random() * 0.2; // Night/Weekend
                        
                        let bgColor = "rgba(255,255,255,0.02)";
                        if (intensity > 0.8) bgColor = "rgba(239, 68, 68, 0.8)"; // Red
                        else if (intensity > 0.6) bgColor = "rgba(245, 158, 11, 0.7)"; // Amber
                        else if (intensity > 0.4) bgColor = "rgba(0, 255, 136, 0.6)"; // Green
                        else if (intensity > 0.2) bgColor = "rgba(0, 255, 136, 0.3)"; 
                        
                        return (
                          <div 
                            key={`${day}-${hour}`} 
                            className="flex-1 h-8 rounded-sm transition-all hover:ring-2 hover:ring-white/50 cursor-pointer"
                            style={{ backgroundColor: bgColor }}
                            title={`${day} ${hour}:00 - Intensity: ${Math.round(intensity * 100)}%`}
                          />
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex justify-end items-center mt-4 gap-4 text-xs font-mono text-muted-foreground">
              <span>Low</span>
              <div className="flex gap-1">
                <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: "rgba(255,255,255,0.02)" }} />
                <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: "rgba(0, 255, 136, 0.3)" }} />
                <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: "rgba(0, 255, 136, 0.6)" }} />
                <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: "rgba(245, 158, 11, 0.7)" }} />
                <div className="w-4 h-4 rounded-sm" style={{ backgroundColor: "rgba(239, 68, 68, 0.8)" }} />
              </div>
              <span>High</span>
            </div>
          </GlassCard>
        </div>
      </div>
    </DashboardLayout>
  );
}
