-- ============================================================
-- GARUDA - Supabase Seed SQL
-- Run this in Supabase SQL Editor to seed your database
-- ============================================================

-- CAMPUSES TABLE
CREATE TABLE IF NOT EXISTS campuses (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  location TEXT,
  state TEXT,
  lat DECIMAL(10,6),
  lng DECIMAL(10,6),
  total_area_sqft INTEGER,
  student_count INTEGER,
  peak_demand_kw DECIMAL(8,2),
  solar_capacity_kw DECIMAL(8,2),
  wind_capacity_kw DECIMAL(8,2),
  battery_capacity_kwh DECIMAL(8,2),
  admin_name TEXT,
  admin_email TEXT,
  status TEXT DEFAULT 'online',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- BUILDINGS TABLE
CREATE TABLE IF NOT EXISTS buildings (
  id TEXT PRIMARY KEY,
  campus_id TEXT REFERENCES campuses(id),
  name TEXT NOT NULL,
  type TEXT,
  current_load_kw DECIMAL(8,2),
  max_load_kw DECIMAL(8,2),
  occupancy_pct INTEGER,
  has_smart_meter BOOLEAN DEFAULT false,
  priority TEXT DEFAULT 'medium',
  floor_count INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ENERGY READINGS TABLE (for realtime)
CREATE TABLE IF NOT EXISTS energy_readings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  campus_id TEXT REFERENCES campuses(id),
  timestamp TIMESTAMPTZ NOT NULL,
  hour INTEGER,
  solar_kw DECIMAL(8,2),
  wind_kw DECIMAL(8,2),
  battery_kw DECIMAL(8,2),
  grid_kw DECIMAL(8,2),
  total_demand_kw DECIMAL(8,2),
  battery_level_pct INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- LOAD SCHEDULES TABLE
CREATE TABLE IF NOT EXISTS load_schedules (
  id TEXT PRIMARY KEY,
  campus_id TEXT REFERENCES campuses(id),
  building_id TEXT REFERENCES buildings(id),
  building_name TEXT,
  action TEXT,
  action_type TEXT,
  target_kw DECIMAL(8,2),
  current_kw DECIMAL(8,2),
  scheduled_time TEXT,
  duration_minutes INTEGER,
  status TEXT DEFAULT 'pending',
  ai_recommended BOOLEAN DEFAULT false,
  reason TEXT,
  estimated_saving_inr DECIMAL(10,2),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- AI RECOMMENDATIONS TABLE
CREATE TABLE IF NOT EXISTS ai_recommendations (
  id TEXT PRIMARY KEY,
  campus_id TEXT REFERENCES campuses(id),
  title TEXT,
  description TEXT,
  category TEXT,
  priority TEXT,
  estimated_saving_inr DECIMAL(10,2),
  estimated_carbon_kg DECIMAL(8,2),
  confidence_pct INTEGER,
  action_required BOOLEAN DEFAULT false,
  action_label TEXT,
  valid_until TIMESTAMPTZ,
  status TEXT DEFAULT 'new',
  related_building TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ENERGY ALERTS TABLE
CREATE TABLE IF NOT EXISTS energy_alerts (
  id TEXT PRIMARY KEY,
  campus_id TEXT REFERENCES campuses(id),
  type TEXT,
  title TEXT,
  message TEXT,
  source TEXT,
  acknowledged BOOLEAN DEFAULT false,
  auto_resolved BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Realtime on energy_readings
ALTER TABLE energy_readings REPLICA IDENTITY FULL;

-- ============================================================
-- SEED DATA - Campuses
-- ============================================================
INSERT INTO campuses VALUES
  ('campus_001', 'IIT Gandhinagar',    'Palaj, Gandhinagar',      'Gujarat', 23.2156, 72.6369, 4200000, 3200,  1200, 500, 200, 800,  'Dr. Ramesh Patel',  'energy@iitgn.ac.in',     'online'),
  ('campus_002', 'NIT Surat',          'Athwalines, Surat',       'Gujarat', 21.1702, 72.8311, 3800000, 5100,  1450, 420, 180, 650,  'Dr. Priya Mehta',   'energy@svnit.ac.in',     'warning'),
  ('campus_003', 'Parul University',         'Waghodia, Vadodara',    'Gujarat', 22.2887, 73.3638, 6100000, 18000, 2100, 750, 300, 1200, 'Prof. Suresh Joshi','energy@paruluniversity.ac.in', 'online'),
  ('campus_004', 'PDEU Gandhinagar',   'Raisan, Gandhinagar',     'Gujarat', 23.1873, 72.6633, 2900000, 4200,  980,  380, 150, 550,  'Dr. Anita Shah',    'energy@pdeu.ac.in',      'online')
ON CONFLICT (id) DO NOTHING;

-- SEED DATA - Buildings (Parul University)
INSERT INTO buildings VALUES
  ('bldg_001','campus_003','Faculty of Technology & Engineering','academic',  187.4,280,82,true, 'high',    5),
  ('bldg_002','campus_003','Central Library',                    'library',   64.2, 90, 68,true, 'medium',  4),
  ('bldg_003','campus_003','Boys Hostel Block A & B',            'hostel',    142.8,200,91,true, 'critical',6),
  ('bldg_004','campus_003','Girls Hostel Block C & D',           'hostel',    118.3,180,87,true, 'critical',6),
  ('bldg_005','campus_003','Research & Innovation Lab',          'lab',       93.7, 150,55,true, 'high',    3),
  ('bldg_006','campus_003','Faculty of Science',                 'academic',  76.4, 120,73,false,'medium',  4),
  ('bldg_007','campus_003','Administrative Block',               'admin',     48.1, 80, 60,true, 'medium',  3),
  ('bldg_008','campus_003','Central Cafeteria',                  'cafeteria', 84.6, 110,78,false,'low',     2),
  ('bldg_009','campus_003','Sports Complex & Gymnasium',         'sports',    52.3, 140,35,true, 'low',     2),
  ('bldg_010','campus_003','Computer Science Department',        'lab',       112.8,160,88,true, 'high',    4)
ON CONFLICT (id) DO NOTHING;
