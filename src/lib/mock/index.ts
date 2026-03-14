// ============================================================
// GARUDA Mock Data - Barrel Export
// Usage: import { mockKPISummary, todayHourlyReadings } from '@/lib/mock'
// ============================================================

export * from './energyData';
export * from './campusData';
export * from './aiData';

// -----------------------------------------------------------
// QUICK USE: Current user / auth mock
// -----------------------------------------------------------
export const mockCurrentUser = {
  id: "user_001",
  name: "Prof. Suresh Joshi",
  email: "energy@paruluniversity.ac.in",
  role: "campus_admin" as "campus_admin" | "state_admin",
  campus_id: "campus_003",
  campus_name: "Parul University",
  avatar_initials: "SJ",
};

export const mockStateAdmin = {
  id: "user_state_001",
  name: "Smt. Kavita Rao",
  email: "energy@gujarat.gov.in",
  role: "state_admin" as "campus_admin" | "state_admin",
  campus_id: null,
  campus_name: null,
  avatar_initials: "KR",
};

// -----------------------------------------------------------
// WEATHER (mock, for dashboard header)
// -----------------------------------------------------------
export const mockWeather = {
  location: "Vadodara, Gujarat",
  temperature_c: 31,
  condition: "Partly Cloudy",
  humidity_pct: 48,
  wind_speed_kmh: 18,
  solar_irradiance_wm2: 680,
  uv_index: 7,
  forecast: [
    { day: "Today",    condition: "Partly Cloudy", high_c: 33, low_c: 24, solar_potential: "good"      },
    { day: "Tomorrow", condition: "Clear Sky",     high_c: 35, low_c: 25, solar_potential: "excellent"  },
    { day: "Sat",      condition: "Overcast",      high_c: 29, low_c: 22, solar_potential: "poor"       },
    { day: "Sun",      condition: "Clear Sky",     high_c: 34, low_c: 24, solar_potential: "excellent"  },
  ],
};

// -----------------------------------------------------------
// TARIFF SCHEDULE (for cost calculations)
// -----------------------------------------------------------
export const mockTariffSchedule = {
  currency: "INR",
  unit: "kWh",
  slots: [
    { label: "Off-Peak",   hours: "22:00–06:00", rate: 4.10,  color: "#22c55e" },
    { label: "Normal",     hours: "06:00–18:00", rate: 7.80,  color: "#f59e0b" },
    { label: "Peak",       hours: "18:00–22:00", rate: 9.20,  color: "#ef4444" },
  ],
  solar_export_rate: 3.50,
  monthly_fixed_charge: 2200,
};

// -----------------------------------------------------------
// CARBON EQUIVALENTS
// -----------------------------------------------------------
export const carbonEquivalents = {
  per_kg_co2: {
    trees_planted: 0.0167,        // 1 tree absorbs ~60kg CO2/year → 0.0167 per kg
    km_car_avoided: 0.192,        // avg car 192g CO2/km
    flights_avoided_per_ton: 0.5, // ~2 tons per short-haul flight
    homes_powered_days: 0.00274,  // average home ~365kg CO2/day
  },
};
