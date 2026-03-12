// ============================================================
// GARUDA - Mock Energy Data
// Use this in your components directly or seed into Supabase
// ============================================================

export type EnergySource = "solar" | "wind" | "battery" | "grid";

export interface EnergyReading {
  timestamp: string;
  hour: number;
  solar_kw: number;
  wind_kw: number;
  battery_kw: number;   // positive = discharging, negative = charging
  grid_kw: number;
  total_demand_kw: number;
  battery_level_pct: number;
}

export interface DailyEnergySummary {
  date: string;
  day: string;
  solar_kwh: number;
  wind_kwh: number;
  battery_kwh: number;
  grid_kwh: number;
  total_demand_kwh: number;
  cost_saved_inr: number;
  carbon_saved_kg: number;
  renewable_pct: number;
}

// -----------------------------------------------------------
// 24-HOUR READINGS (Today) — realistic campus energy pattern
// Solar peaks at noon, demand peaks at 9am and 6pm
// -----------------------------------------------------------
export const todayHourlyReadings: EnergyReading[] = [
  { timestamp: "2024-03-15T00:00:00", hour: 0,  solar_kw: 0,    wind_kw: 8.2,  battery_kw: 5.1,   grid_kw: 12.4, total_demand_kw: 25.7,  battery_level_pct: 82 },
  { timestamp: "2024-03-15T01:00:00", hour: 1,  solar_kw: 0,    wind_kw: 7.8,  battery_kw: 4.2,   grid_kw: 10.1, total_demand_kw: 22.1,  battery_level_pct: 79 },
  { timestamp: "2024-03-15T02:00:00", hour: 2,  solar_kw: 0,    wind_kw: 6.5,  battery_kw: 3.8,   grid_kw: 9.2,  total_demand_kw: 19.5,  battery_level_pct: 76 },
  { timestamp: "2024-03-15T03:00:00", hour: 3,  solar_kw: 0,    wind_kw: 5.9,  battery_kw: 3.1,   grid_kw: 8.7,  total_demand_kw: 17.7,  battery_level_pct: 74 },
  { timestamp: "2024-03-15T04:00:00", hour: 4,  solar_kw: 0,    wind_kw: 6.2,  battery_kw: 2.9,   grid_kw: 8.1,  total_demand_kw: 17.2,  battery_level_pct: 72 },
  { timestamp: "2024-03-15T05:00:00", hour: 5,  solar_kw: 1.2,  wind_kw: 7.1,  battery_kw: -8.0,  grid_kw: 6.3,  total_demand_kw: 14.6,  battery_level_pct: 78 },
  { timestamp: "2024-03-15T06:00:00", hour: 6,  solar_kw: 8.4,  wind_kw: 9.3,  battery_kw: -15.2, grid_kw: 5.8,  total_demand_kw: 23.5,  battery_level_pct: 86 },
  { timestamp: "2024-03-15T07:00:00", hour: 7,  solar_kw: 18.7, wind_kw: 10.1, battery_kw: -18.4, grid_kw: 8.2,  total_demand_kw: 36.9,  battery_level_pct: 92 },
  { timestamp: "2024-03-15T08:00:00", hour: 8,  solar_kw: 28.3, wind_kw: 11.2, battery_kw: -12.1, grid_kw: 15.4, total_demand_kw: 54.9,  battery_level_pct: 88 },
  { timestamp: "2024-03-15T09:00:00", hour: 9,  solar_kw: 35.6, wind_kw: 12.4, battery_kw: 0,     grid_kw: 18.7, total_demand_kw: 66.7,  battery_level_pct: 88 },
  { timestamp: "2024-03-15T10:00:00", hour: 10, solar_kw: 41.2, wind_kw: 13.1, battery_kw: -5.3,  grid_kw: 12.3, total_demand_kw: 66.6,  battery_level_pct: 91 },
  { timestamp: "2024-03-15T11:00:00", hour: 11, solar_kw: 46.8, wind_kw: 11.8, battery_kw: -8.7,  grid_kw: 9.1,  total_demand_kw: 67.7,  battery_level_pct: 95 },
  { timestamp: "2024-03-15T12:00:00", hour: 12, solar_kw: 48.3, wind_kw: 10.4, battery_kw: -9.2,  grid_kw: 8.4,  total_demand_kw: 66.1,  battery_level_pct: 98 },
  { timestamp: "2024-03-15T13:00:00", hour: 13, solar_kw: 47.1, wind_kw: 9.8,  battery_kw: 4.1,   grid_kw: 7.2,  total_demand_kw: 68.2,  battery_level_pct: 96 },
  { timestamp: "2024-03-15T14:00:00", hour: 14, solar_kw: 43.5, wind_kw: 10.2, battery_kw: 6.3,   grid_kw: 8.9,  total_demand_kw: 68.9,  battery_level_pct: 93 },
  { timestamp: "2024-03-15T15:00:00", hour: 15, solar_kw: 37.8, wind_kw: 11.5, battery_kw: 8.2,   grid_kw: 10.4, total_demand_kw: 67.9,  battery_level_pct: 89 },
  { timestamp: "2024-03-15T16:00:00", hour: 16, solar_kw: 28.4, wind_kw: 12.1, battery_kw: 12.4,  grid_kw: 16.8, total_demand_kw: 69.7,  battery_level_pct: 83 },
  { timestamp: "2024-03-15T17:00:00", hour: 17, solar_kw: 16.2, wind_kw: 13.4, battery_kw: 18.7,  grid_kw: 22.1, total_demand_kw: 70.4,  battery_level_pct: 74 },
  { timestamp: "2024-03-15T18:00:00", hour: 18, solar_kw: 5.3,  wind_kw: 14.2, battery_kw: 22.3,  grid_kw: 28.4, total_demand_kw: 70.2,  battery_level_pct: 63 },
  { timestamp: "2024-03-15T19:00:00", hour: 19, solar_kw: 0,    wind_kw: 13.8, battery_kw: 18.4,  grid_kw: 24.3, total_demand_kw: 56.5,  battery_level_pct: 54 },
  { timestamp: "2024-03-15T20:00:00", hour: 20, solar_kw: 0,    wind_kw: 12.1, battery_kw: 14.2,  grid_kw: 20.1, total_demand_kw: 46.4,  battery_level_pct: 47 },
  { timestamp: "2024-03-15T21:00:00", hour: 21, solar_kw: 0,    wind_kw: 11.4, battery_kw: 10.8,  grid_kw: 16.7, total_demand_kw: 38.9,  battery_level_pct: 41 },
  { timestamp: "2024-03-15T22:00:00", hour: 22, solar_kw: 0,    wind_kw: 9.8,  battery_kw: 7.3,   grid_kw: 14.2, total_demand_kw: 31.3,  battery_level_pct: 37 },
  { timestamp: "2024-03-15T23:00:00", hour: 23, solar_kw: 0,    wind_kw: 8.6,  battery_kw: 5.8,   grid_kw: 13.1, total_demand_kw: 27.5,  battery_level_pct: 34 },
];

// -----------------------------------------------------------
// 7-DAY DAILY SUMMARY
// -----------------------------------------------------------
export const weeklyDailySummary: DailyEnergySummary[] = [
  { date: "2024-03-09", day: "Sat", solar_kwh: 312.4, wind_kwh: 187.3, battery_kwh: 98.2,  grid_kwh: 342.1, total_demand_kwh: 940.0,  cost_saved_inr: 4820, carbon_saved_kg: 87.3,  renewable_pct: 63.6 },
  { date: "2024-03-10", day: "Sun", solar_kwh: 287.1, wind_kwh: 201.4, battery_kwh: 87.3,  grid_kwh: 298.4, total_demand_kwh: 874.2,  cost_saved_inr: 4310, carbon_saved_kg: 79.8,  renewable_pct: 65.8 },
  { date: "2024-03-11", day: "Mon", solar_kwh: 341.8, wind_kwh: 178.6, battery_kwh: 112.4, grid_kwh: 401.2, total_demand_kwh: 1034.0, cost_saved_inr: 5240, carbon_saved_kg: 96.2,  renewable_pct: 61.2 },
  { date: "2024-03-12", day: "Tue", solar_kwh: 358.2, wind_kwh: 192.1, battery_kwh: 124.7, grid_kwh: 378.4, total_demand_kwh: 1053.4, cost_saved_inr: 5680, carbon_saved_kg: 104.1, renewable_pct: 64.1 },
  { date: "2024-03-13", day: "Wed", solar_kwh: 298.7, wind_kwh: 168.4, battery_kwh: 98.1,  grid_kwh: 412.8, total_demand_kwh: 978.0,  cost_saved_inr: 4920, carbon_saved_kg: 88.7,  renewable_pct: 57.8 },
  { date: "2024-03-14", day: "Thu", solar_kwh: 376.4, wind_kwh: 204.8, battery_kwh: 138.2, grid_kwh: 356.1, total_demand_kwh: 1075.5, cost_saved_inr: 6120, carbon_saved_kg: 112.4, renewable_pct: 66.9 },
  { date: "2024-03-15", day: "Fri", solar_kwh: 342.1, wind_kwh: 187.6, battery_kwh: 118.4, grid_kwh: 381.3, total_demand_kwh: 1029.4, cost_saved_inr: 5480, carbon_saved_kg: 98.6,  renewable_pct: 62.9 },
];

// -----------------------------------------------------------
// MONTHLY SUMMARY (Last 6 months)
// -----------------------------------------------------------
export const monthlySummary = [
  { month: "Oct", solar_mwh: 9.8,  wind_mwh: 5.4, grid_mwh: 12.1, carbon_saved_ton: 2.4, cost_saved_inr: 142000, renewable_pct: 55.8 },
  { month: "Nov", solar_mwh: 8.2,  wind_mwh: 6.1, grid_mwh: 11.8, carbon_saved_ton: 2.2, cost_saved_inr: 128000, renewable_pct: 53.7 },
  { month: "Dec", solar_mwh: 7.1,  wind_mwh: 7.2, grid_mwh: 13.2, carbon_saved_ton: 2.1, cost_saved_inr: 118000, renewable_pct: 51.2 },
  { month: "Jan", solar_mwh: 8.8,  wind_mwh: 6.8, grid_mwh: 12.4, carbon_saved_ton: 2.3, cost_saved_inr: 134000, renewable_pct: 56.1 },
  { month: "Feb", solar_mwh: 10.4, wind_mwh: 5.9, grid_mwh: 11.2, carbon_saved_ton: 2.6, cost_saved_inr: 158000, renewable_pct: 59.3 },
  { month: "Mar", solar_mwh: 11.2, wind_mwh: 6.2, grid_mwh: 10.8, carbon_saved_ton: 2.8, cost_saved_inr: 172000, renewable_pct: 62.9 },
];
