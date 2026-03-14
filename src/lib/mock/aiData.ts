// ============================================================
// GARUDA - AI Recommendations, Alerts & KPI Mock Data
// ============================================================

export type RecommendationPriority = "critical" | "high" | "medium" | "low";
export type RecommendationCategory = "cost" | "carbon" | "reliability" | "maintenance" | "forecast";

export interface AIRecommendation {
  id: string;
  campus_id: string;
  title: string;
  description: string;
  category: RecommendationCategory;
  priority: RecommendationPriority;
  estimated_saving_inr: number;
  estimated_carbon_kg: number;
  confidence_pct: number;
  action_required: boolean;
  action_label?: string;
  created_at: string;
  valid_until: string;
  status: "new" | "acknowledged" | "implemented" | "dismissed";
  related_building?: string;
}

export interface EnergyAlert {
  id: string;
  campus_id: string;
  type: "warning" | "critical" | "info" | "success";
  title: string;
  message: string;
  source: "solar" | "wind" | "battery" | "grid" | "system" | "ai";
  timestamp: string;
  acknowledged: boolean;
  auto_resolved: boolean;
}

export interface KPISummary {
  // Today
  solar_today_kwh: number;
  wind_today_kwh: number;
  battery_today_kwh: number;
  grid_today_kwh: number;
  total_demand_today_kwh: number;
  renewable_pct_today: number;
  carbon_saved_today_kg: number;
  cost_saved_today_inr: number;
  battery_level_pct: number;
  active_source: "solar" | "wind" | "battery" | "grid" | "mixed";

  // This Month
  solar_month_mwh: number;
  grid_month_mwh: number;
  carbon_saved_month_kg: number;
  cost_saved_month_inr: number;
  renewable_pct_month: number;

  // All Time
  carbon_saved_total_kg: number;
  cost_saved_total_inr: number;
  trees_equivalent: number;
  grid_reduction_pct: number;

  // Trend vs yesterday
  solar_trend_pct: number;
  grid_trend_pct: number;
  carbon_trend_pct: number;
  cost_trend_pct: number;
}

// -----------------------------------------------------------
// KPI SUMMARY (Parul University Campus)
// -----------------------------------------------------------
export const mockKPISummary: KPISummary = {
  // Today (partial day - 2pm reading)
  solar_today_kwh: 342.1,
  wind_today_kwh: 187.6,
  battery_today_kwh: 118.4,
  grid_today_kwh: 218.3,
  total_demand_today_kwh: 866.4,
  renewable_pct_today: 74.8,
  carbon_saved_today_kg: 98.6,
  cost_saved_today_inr: 5480,
  battery_level_pct: 67,
  active_source: "mixed",

  // This Month
  solar_month_mwh: 11.2,
  grid_month_mwh: 10.8,
  carbon_saved_month_kg: 2847,
  cost_saved_month_inr: 172000,
  renewable_pct_month: 62.9,

  // All Time (since GARUDA deployed)
  carbon_saved_total_kg: 14820,
  cost_saved_total_inr: 892000,
  trees_equivalent: 247,
  grid_reduction_pct: 38.4,

  // Trends (vs yesterday, positive = improvement)
  solar_trend_pct: +4.2,
  grid_trend_pct: -6.8,
  carbon_trend_pct: +4.2,
  cost_trend_pct: +8.1,
};

// -----------------------------------------------------------
// AI RECOMMENDATIONS
// -----------------------------------------------------------
export const mockAIRecommendations: AIRecommendation[] = [
  {
    id: "rec_001",
    campus_id: "campus_003",
    title: "Switch to battery discharge during 6–8 PM peak",
    description: "Grid tariff peaks at ₹9.2/kWh between 6–8 PM. Battery is currently at 67% (536 kWh available). Discharging battery during this window can offset 80% of peak demand and save approximately ₹2,840 today.",
    category: "cost",
    priority: "critical",
    estimated_saving_inr: 2840,
    estimated_carbon_kg: 0,
    confidence_pct: 94,
    action_required: true,
    action_label: "Schedule Battery Discharge",
    created_at: "2024-03-15T14:02:00",
    valid_until: "2024-03-15T18:00:00",
    status: "new",
  },
  {
    id: "rec_002",
    campus_id: "campus_003",
    title: "Solar generation peak expected at 12:30–1:30 PM tomorrow",
    description: "Weather forecast shows clear skies tomorrow. Expected solar output: 52–55 kW (peak). Recommend scheduling high-load tasks (server backups, lab equipment) during this window to maximize solar utilization.",
    category: "forecast",
    priority: "high",
    estimated_saving_inr: 1620,
    estimated_carbon_kg: 34.2,
    confidence_pct: 88,
    action_required: false,
    action_label: "View Load Scheduler",
    created_at: "2024-03-15T12:00:00",
    valid_until: "2024-03-16T13:30:00",
    status: "acknowledged",
  },
  {
    id: "rec_003",
    campus_id: "campus_003",
    title: "Sports Complex HVAC over-cooling — reduce setpoint by 2°C",
    description: "Sports Complex HVAC has been running at 22°C setpoint with only 35% occupancy. Raising setpoint to 24°C during non-peak hours can reduce load by 8.4 kW with no comfort impact.",
    category: "carbon",
    priority: "medium",
    estimated_saving_inr: 380,
    estimated_carbon_kg: 4.8,
    confidence_pct: 91,
    action_required: true,
    action_label: "Adjust HVAC Setpoint",
    created_at: "2024-03-15T11:30:00",
    valid_until: "2024-03-15T20:00:00",
    status: "new",
    related_building: "Sports Complex & Gymnasium",
  },
  {
    id: "rec_004",
    campus_id: "campus_003",
    title: "Battery deep discharge risk — schedule grid charging tonight",
    description: "Current discharge rate will bring battery to ~18% by midnight. Recommend charging from grid during off-peak hours (10 PM – 6 AM) at ₹4.1/kWh to prepare for tomorrow's morning demand spike.",
    category: "reliability",
    priority: "high",
    estimated_saving_inr: 2100,
    estimated_carbon_kg: 0,
    confidence_pct: 97,
    action_required: true,
    action_label: "Auto-schedule Charging",
    created_at: "2024-03-15T14:30:00",
    valid_until: "2024-03-15T22:00:00",
    status: "new",
  },
  {
    id: "rec_005",
    campus_id: "campus_003",
    title: "Wind turbine #3 output 22% below expected — check required",
    description: "Wind turbine unit 3 has been producing 22% less than the predicted output for 3 consecutive days based on wind speed data. Possible yaw misalignment or blade fouling. Preventive maintenance recommended.",
    category: "maintenance",
    priority: "medium",
    estimated_saving_inr: 0,
    estimated_carbon_kg: 18.4,
    confidence_pct: 83,
    action_required: true,
    action_label: "Log Maintenance Request",
    created_at: "2024-03-14T09:00:00",
    valid_until: "2024-03-20T00:00:00",
    status: "acknowledged",
  },
  {
    id: "rec_006",
    campus_id: "campus_003",
    title: "Shift server room backup jobs to 2–4 AM off-peak slot",
    description: "Detected recurring 18 kW spike between 11 PM – 1 AM from CS Department server backups. Shifting to 2–4 AM reduces grid import cost by ₹620/month with no operational impact.",
    category: "cost",
    priority: "low",
    estimated_saving_inr: 620,
    estimated_carbon_kg: 8.2,
    confidence_pct: 79,
    action_required: false,
    action_label: "View Schedule",
    created_at: "2024-03-13T08:00:00",
    valid_until: "2024-04-01T00:00:00",
    status: "implemented",
  },
];

// -----------------------------------------------------------
// ENERGY ALERTS
// -----------------------------------------------------------
export const mockAlerts: EnergyAlert[] = [
  {
    id: "alert_001",
    campus_id: "campus_003",
    type: "critical",
    title: "Grid import exceeding 30 kW threshold",
    message: "Grid import has exceeded the configured 30 kW warning threshold. Current: 38.4 kW. Check AI recommendations for mitigation steps.",
    source: "grid",
    timestamp: "2024-03-15T18:12:00",
    acknowledged: false,
    auto_resolved: false,
  },
  {
    id: "alert_002",
    campus_id: "campus_003",
    type: "warning",
    title: "Battery level below 40% and falling",
    message: "Battery storage is at 34% (272 kWh). At current discharge rate, battery will reach minimum threshold (20%) by 23:45. Consider activating grid charging.",
    source: "battery",
    timestamp: "2024-03-15T17:48:00",
    acknowledged: false,
    auto_resolved: false,
  },
  {
    id: "alert_003",
    campus_id: "campus_003",
    type: "info",
    title: "Solar generation peak achieved today",
    message: "Solar panels hit peak output of 48.3 kW at 12:00 PM today — highest in the last 7 days. Battery was fully charged by 12:15 PM.",
    source: "solar",
    timestamp: "2024-03-15T12:15:00",
    acknowledged: true,
    auto_resolved: true,
  },
  {
    id: "alert_004",
    campus_id: "campus_003",
    type: "success",
    title: "Load schedule executed successfully",
    message: "Admin Block successfully switched to solar-only mode at 10:00 AM as scheduled. Estimated saving: ₹760 for 4-hour window.",
    source: "ai",
    timestamp: "2024-03-15T10:02:00",
    acknowledged: true,
    auto_resolved: true,
  },
  {
    id: "alert_005",
    campus_id: "campus_003",
    type: "warning",
    title: "Wind turbine #3 underperforming",
    message: "Wind turbine unit 3 output is 22% below expected for wind speed of 14 km/h. Expected: 14.2 kW, Actual: 11.1 kW. Flagged for maintenance review.",
    source: "wind",
    timestamp: "2024-03-13T09:30:00",
    acknowledged: true,
    auto_resolved: false,
  },
  {
    id: "alert_006",
    campus_id: "campus_003",
    type: "info",
    title: "GARUDA AI model retrained with 30-day data",
    message: "AI prediction model has been updated with last 30 days of campus energy data. Forecast accuracy improved by 3.2%. New model is now active.",
    source: "system",
    timestamp: "2024-03-15T02:00:00",
    acknowledged: true,
    auto_resolved: true,
  },
];

// -----------------------------------------------------------
// SOURCE STATUS (live panel)
// -----------------------------------------------------------
export const mockSourceStatus = {
  solar: {
    label: "Solar Array",
    status: "active" as const,
    current_kw: 42.1,
    capacity_kw: 500,
    utilization_pct: 8.4,
    panel_count: 1200,
    panels_online: 1186,
    irradiance_wm2: 680,
    efficiency_pct: 18.4,
  },
  wind: {
    label: "Wind Turbines",
    status: "active" as const,
    current_kw: 13.4,
    capacity_kw: 200,
    utilization_pct: 6.7,
    turbine_count: 4,
    turbines_online: 3,
    wind_speed_kmh: 18.2,
    efficiency_pct: 82.1,
  },
  battery: {
    label: "Battery Storage",
    status: "discharging" as const,
    current_kw: 18.7,     // discharging
    capacity_kwh: 800,
    level_pct: 67,
    stored_kwh: 536,
    temperature_c: 28.4,
    cycle_count: 284,
    health_pct: 94.2,
  },
  grid: {
    label: "Grid Import",
    status: "standby" as const,
    current_kw: 8.4,
    tariff_inr_kwh: 7.8,
    peak_tariff_inr_kwh: 9.2,
    off_peak_tariff_inr_kwh: 4.1,
    is_peak_hours: false,
    peak_hours: "18:00–22:00",
    power_quality_pct: 99.1,
  },
};

// -----------------------------------------------------------
// HEATMAP DATA (7 days × 24 hours demand in kW)
// For the demand heatmap visualization
// -----------------------------------------------------------
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const basePattern = [22, 19, 17, 16, 16, 18, 28, 42, 58, 67, 68, 70, 67, 68, 69, 68, 67, 70, 68, 58, 46, 39, 31, 26];

export const heatmapData = days.map((day, dayIdx) => ({
  day,
  hours: basePattern.map((base, hour) => ({
    hour,
    value: Math.round(base * (0.9 + Math.random() * 0.25) * (day === "Sat" || day === "Sun" ? 0.72 : 1)),
  })),
}));
