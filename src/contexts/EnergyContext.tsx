"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { todayHourlyReadings, weeklyDailySummary } from "@/lib/mock";

export interface EnergyDataPoint {
  time: string;
  solar: number;
  wind: number;
  battery: number;
  grid: number;
}

export interface KPI {
  solarGen: number;
  gridUsage: number;
  batteryLevel: number;
  carbonSaved: number;
}

interface EnergyContextType {
  data: EnergyDataPoint[];
  kpis: KPI;
  activeSources: Record<string, "active" | "standby" | "charging" | "backup">;
}

const initialKPIs: KPI = {
  solarGen: todayHourlyReadings[todayHourlyReadings.length - 1].solar_kw,
  gridUsage: todayHourlyReadings[todayHourlyReadings.length - 1].grid_kw,
  batteryLevel: todayHourlyReadings[todayHourlyReadings.length - 1].battery_level_pct,
  carbonSaved: weeklyDailySummary[weeklyDailySummary.length - 1].carbon_saved_kg,
};

const mapHourlyToGraph = (): EnergyDataPoint[] => {
  return todayHourlyReadings.map((reading) => ({
    time: reading.hour.toString().padStart(2, '0') + ':00',
    solar: reading.solar_kw,
    wind: reading.wind_kw,
    battery: reading.battery_kw, // Note: negative means charging, handle in UI if needed
    grid: reading.grid_kw,
  }));
};

const EnergyContext = createContext<EnergyContextType>({
  data: [],
  kpis: initialKPIs,
  activeSources: {
    solar: "active",
    wind: "standby",
    battery: "charging",
    grid: "backup",
  },
});

export const EnergyProvider = ({ children }: { children: React.ReactNode }) => {
  const [data, setData] = useState<EnergyDataPoint[]>([]);
  const [kpis, setKpis] = useState<KPI>(initialKPIs);
  
  const activeSources: Record<string, "active" | "standby" | "charging" | "backup"> = {
    solar: "active",
    wind: "active",
    battery: "charging",
    grid: "backup",
  };

  useEffect(() => {
    setData(mapHourlyToGraph());

    // Auto-refresh every 30 seconds for live feel based off current realistic values
    const interval = setInterval(() => {
      setKpis((prev) => ({
        ...prev,
        solarGen: +(prev.solarGen + (Math.random() * 2 - 1)).toFixed(1),
        gridUsage: +(prev.gridUsage + (Math.random() * 2 - 1)).toFixed(1),
        batteryLevel: Math.min(100, Math.max(0, prev.batteryLevel + Math.floor(Math.random() * 3 - 1))),
        carbonSaved: +(prev.carbonSaved + (Math.random() * 0.1)).toFixed(1),
      }));
    }, 5000); // 5 sec for faster visual updates during dev

    return () => clearInterval(interval);
  }, []);

  return (
    <EnergyContext.Provider value={{ data, kpis, activeSources }}>
      {children}
    </EnergyContext.Provider>
  );
};

export const useEnergyData = () => useContext(EnergyContext);
