// ============================================================
// GARUDA - Campus, Buildings & Load Schedule Mock Data
// ============================================================

export interface Campus {
  id: string;
  name: string;
  location: string;
  state: string;
  lat: number;
  lng: number;
  total_area_sqft: number;
  student_count: number;
  peak_demand_kw: number;
  solar_capacity_kw: number;
  wind_capacity_kw: number;
  battery_capacity_kwh: number;
  admin_name: string;
  admin_email: string;
  status: "online" | "warning" | "offline";
}

export interface Building {
  id: string;
  campus_id: string;
  name: string;
  type: "academic" | "hostel" | "admin" | "lab" | "cafeteria" | "library" | "sports";
  current_load_kw: number;
  max_load_kw: number;
  occupancy_pct: number;
  has_smart_meter: boolean;
  priority: "critical" | "high" | "medium" | "low";
  floor_count: number;
}

export interface LoadSchedule {
  id: string;
  campus_id: string;
  building_id: string;
  building_name: string;
  action: string;
  action_type: "reduce" | "shift" | "shutdown" | "activate";
  target_kw: number;
  current_kw: number;
  scheduled_time: string;
  duration_minutes: number;
  status: "pending" | "active" | "completed" | "failed" | "skipped";
  ai_recommended: boolean;
  reason: string;
  estimated_saving_inr: number;
}

// -----------------------------------------------------------
// CAMPUSES (State Admin sees all, Campus Admin sees one)
// -----------------------------------------------------------
export const mockCampuses: Campus[] = [
  {
    id: "campus_001",
    name: "IIT Gandhinagar",
    location: "Palaj, Gandhinagar",
    state: "Gujarat",
    lat: 23.2156,
    lng: 72.6369,
    total_area_sqft: 4200000,
    student_count: 3200,
    peak_demand_kw: 1200,
    solar_capacity_kw: 500,
    wind_capacity_kw: 200,
    battery_capacity_kwh: 800,
    admin_name: "Dr. Ramesh Patel",
    admin_email: "energy@iitgn.ac.in",
    status: "online",
  },
  {
    id: "campus_002",
    name: "NIT Surat",
    location: "Athwalines, Surat",
    state: "Gujarat",
    lat: 21.1702,
    lng: 72.8311,
    total_area_sqft: 3800000,
    student_count: 5100,
    peak_demand_kw: 1450,
    solar_capacity_kw: 420,
    wind_capacity_kw: 180,
    battery_capacity_kwh: 650,
    admin_name: "Dr. Priya Mehta",
    admin_email: "energy@svnit.ac.in",
    status: "warning",
  },
  {
    id: "campus_003",
    name: "Parul University",
    location: "Sayajigunj, Vadodara",
    state: "Gujarat",
    lat: 22.3119,
    lng: 73.1723,
    total_area_sqft: 6100000,
    student_count: 18000,
    peak_demand_kw: 2100,
    solar_capacity_kw: 750,
    wind_capacity_kw: 300,
    battery_capacity_kwh: 1200,
    admin_name: "Prof. Suresh Joshi",
    admin_email: "energy@paruluniversity.ac.in",
    status: "online",
  },
  {
    id: "campus_004",
    name: "PDEU Gandhinagar",
    location: "Raisan, Gandhinagar",
    state: "Gujarat",
    lat: 23.1873,
    lng: 72.6633,
    total_area_sqft: 2900000,
    student_count: 4200,
    peak_demand_kw: 980,
    solar_capacity_kw: 380,
    wind_capacity_kw: 150,
    battery_capacity_kwh: 550,
    admin_name: "Dr. Anita Shah",
    admin_email: "energy@pdeu.ac.in",
    status: "online",
  },
];

// -----------------------------------------------------------
// BUILDINGS (for campus_003 - Parul University as default)
// -----------------------------------------------------------
export const mockBuildings: Building[] = [
  { id: "bldg_001", campus_id: "campus_003", name: "Faculty of Technology & Engineering", type: "academic",   current_load_kw: 187.4, max_load_kw: 280,  occupancy_pct: 82, has_smart_meter: true,  priority: "high",     floor_count: 5 },
  { id: "bldg_002", campus_id: "campus_003", name: "Central Library",                    type: "library",    current_load_kw: 64.2,  max_load_kw: 90,   occupancy_pct: 68, has_smart_meter: true,  priority: "medium",   floor_count: 4 },
  { id: "bldg_003", campus_id: "campus_003", name: "Boys Hostel Block A & B",            type: "hostel",     current_load_kw: 142.8, max_load_kw: 200,  occupancy_pct: 91, has_smart_meter: true,  priority: "critical", floor_count: 6 },
  { id: "bldg_004", campus_id: "campus_003", name: "Girls Hostel Block C & D",           type: "hostel",     current_load_kw: 118.3, max_load_kw: 180,  occupancy_pct: 87, has_smart_meter: true,  priority: "critical", floor_count: 6 },
  { id: "bldg_005", campus_id: "campus_003", name: "Research & Innovation Lab",          type: "lab",        current_load_kw: 93.7,  max_load_kw: 150,  occupancy_pct: 55, has_smart_meter: true,  priority: "high",     floor_count: 3 },
  { id: "bldg_006", campus_id: "campus_003", name: "Faculty of Science",                 type: "academic",   current_load_kw: 76.4,  max_load_kw: 120,  occupancy_pct: 73, has_smart_meter: false, priority: "medium",   floor_count: 4 },
  { id: "bldg_007", campus_id: "campus_003", name: "Administrative Block",               type: "admin",      current_load_kw: 48.1,  max_load_kw: 80,   occupancy_pct: 60, has_smart_meter: true,  priority: "medium",   floor_count: 3 },
  { id: "bldg_008", campus_id: "campus_003", name: "Central Cafeteria",                  type: "cafeteria",  current_load_kw: 84.6,  max_load_kw: 110,  occupancy_pct: 78, has_smart_meter: false, priority: "low",      floor_count: 2 },
  { id: "bldg_009", campus_id: "campus_003", name: "Sports Complex & Gymnasium",         type: "sports",     current_load_kw: 52.3,  max_load_kw: 140,  occupancy_pct: 35, has_smart_meter: true,  priority: "low",      floor_count: 2 },
  { id: "bldg_010", campus_id: "campus_003", name: "Computer Science Department",        type: "lab",        current_load_kw: 112.8, max_load_kw: 160,  occupancy_pct: 88, has_smart_meter: true,  priority: "high",     floor_count: 4 },
];

// -----------------------------------------------------------
// LOAD SCHEDULES
// -----------------------------------------------------------
export const mockLoadSchedules: LoadSchedule[] = [
  {
    id: "sch_001",
    campus_id: "campus_003",
    building_id: "bldg_009",
    building_name: "Sports Complex",
    action: "Reduce HVAC load by 30%",
    action_type: "reduce",
    target_kw: 36.6,
    current_kw: 52.3,
    scheduled_time: "18:00",
    duration_minutes: 120,
    status: "pending",
    ai_recommended: true,
    reason: "Peak tariff window 6PM-8PM. Occupancy drops to <10% post 6PM.",
    estimated_saving_inr: 840,
  },
  {
    id: "sch_002",
    campus_id: "campus_003",
    building_id: "bldg_008",
    building_name: "Central Cafeteria",
    action: "Switch heavy appliances to battery power",
    action_type: "shift",
    target_kw: 84.6,
    current_kw: 84.6,
    scheduled_time: "18:00",
    duration_minutes: 90,
    status: "pending",
    ai_recommended: true,
    reason: "Battery at 67%. Sufficient charge to cover cafeteria dinner load.",
    estimated_saving_inr: 1240,
  },
  {
    id: "sch_003",
    campus_id: "campus_003",
    building_id: "bldg_002",
    building_name: "Central Library",
    action: "Dim non-essential lighting to 60%",
    action_type: "reduce",
    target_kw: 48.0,
    current_kw: 64.2,
    scheduled_time: "19:00",
    duration_minutes: 180,
    status: "pending",
    ai_recommended: false,
    reason: "Manual schedule by campus admin. Low foot traffic post 7PM.",
    estimated_saving_inr: 520,
  },
  {
    id: "sch_004",
    campus_id: "campus_003",
    building_id: "bldg_005",
    building_name: "Research Lab",
    action: "Start battery charging cycle",
    action_type: "activate",
    target_kw: 93.7,
    current_kw: 93.7,
    scheduled_time: "22:00",
    duration_minutes: 360,
    status: "pending",
    ai_recommended: true,
    reason: "Off-peak tariff at 10PM. Charge battery from grid at lower rate.",
    estimated_saving_inr: 2100,
  },
  {
    id: "sch_005",
    campus_id: "campus_003",
    building_id: "bldg_010",
    building_name: "CS Department",
    action: "Reduce server room cooling by 15%",
    action_type: "reduce",
    target_kw: 96.0,
    current_kw: 112.8,
    scheduled_time: "14:00",
    duration_minutes: 60,
    status: "active",
    ai_recommended: true,
    reason: "Ambient temp dropped 2°C. Safe to reduce cooling temporarily.",
    estimated_saving_inr: 310,
  },
  {
    id: "sch_006",
    campus_id: "campus_003",
    building_id: "bldg_007",
    building_name: "Admin Block",
    action: "Shift to solar-only mode",
    action_type: "shift",
    target_kw: 48.1,
    current_kw: 48.1,
    scheduled_time: "10:00",
    duration_minutes: 240,
    status: "completed",
    ai_recommended: true,
    reason: "Peak solar window 10AM-2PM. Admin load fully coverable by solar.",
    estimated_saving_inr: 760,
  },
  {
    id: "sch_007",
    campus_id: "campus_003",
    building_id: "bldg_001",
    building_name: "FTE Building",
    action: "Delay lab equipment startup by 30min",
    action_type: "shift",
    target_kw: 187.4,
    current_kw: 187.4,
    scheduled_time: "08:00",
    duration_minutes: 30,
    status: "failed",
    ai_recommended: true,
    reason: "Stagger morning demand peak. Equipment started manually by staff.",
    estimated_saving_inr: 420,
  },
];
