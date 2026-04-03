-- PoolPro — Pool Service Software
-- PostgreSQL Schema — 2026-04-03

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  clerk_id VARCHAR(255) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  business_name VARCHAR(255),
  subscription_tier VARCHAR(20) DEFAULT 'trial' CHECK (subscription_tier IN ('trial','solo','team','company')),
  trial_ends_at TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '14 days'),
  stripe_customer_id VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_users_clerk_id ON users(clerk_id);

CREATE TABLE technicians (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255),
  phone VARCHAR(50),
  is_owner BOOLEAN DEFAULT FALSE,
  active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_technicians_user ON technicians(user_id);

CREATE TABLE customers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(50),
  billing_address TEXT,
  service_address TEXT,
  service_day VARCHAR(20), -- 'monday', 'tuesday', etc. or 'biweekly'
  service_frequency VARCHAR(20) DEFAULT 'weekly' CHECK (service_frequency IN ('weekly','biweekly','monthly','as_needed')),
  monthly_rate DECIMAL(10,2),
  assigned_tech_id UUID REFERENCES technicians(id) ON DELETE SET NULL,
  gate_code VARCHAR(50),
  notes TEXT,
  active BOOLEAN DEFAULT TRUE,
  stripe_customer_id VARCHAR(255),
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_customers_user ON customers(user_id);
CREATE INDEX idx_customers_service_day ON customers(service_day);

CREATE TABLE pools (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  pool_type VARCHAR(50) DEFAULT 'inground' CHECK (pool_type IN ('inground','above_ground','spa','commercial')),
  volume_gallons INTEGER,
  surface_type VARCHAR(50), -- 'plaster', 'vinyl', 'fiberglass', 'pebble'
  sanitizer_type VARCHAR(50) DEFAULT 'chlorine' CHECK (sanitizer_type IN ('chlorine','salt','bromine','ozone')),
  salt_cell_installed BOOLEAN DEFAULT FALSE,
  -- Equipment
  pump_brand VARCHAR(100),
  pump_model VARCHAR(100),
  pump_install_date DATE,
  filter_brand VARCHAR(100),
  filter_model VARCHAR(100),
  filter_install_date DATE,
  filter_type VARCHAR(20) CHECK (filter_type IN ('sand','de','cartridge')),
  heater_type VARCHAR(50),
  heater_install_date DATE,
  cleaner_type VARCHAR(50),
  -- Access
  yard_access VARCHAR(100),
  special_instructions TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_pools_customer ON pools(customer_id);

CREATE TABLE service_visits (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  pool_id UUID REFERENCES pools(id) ON DELETE CASCADE,
  technician_id UUID REFERENCES technicians(id) ON DELETE SET NULL,
  visit_date DATE NOT NULL DEFAULT CURRENT_DATE,
  arrival_time TIME,
  departure_time TIME,
  -- Chemical readings
  ph_before DECIMAL(4,2),
  ph_after DECIMAL(4,2),
  chlorine_before DECIMAL(5,2),
  chlorine_after DECIMAL(5,2),
  alkalinity INTEGER,
  cyanuric_acid INTEGER,
  calcium_hardness INTEGER,
  salt_ppm INTEGER,
  -- Chemicals added (JSONB array of {name, amount, unit})
  chemicals_added JSONB,
  -- Services performed
  vacuumed BOOLEAN DEFAULT FALSE,
  brushed BOOLEAN DEFAULT FALSE,
  nets_emptied BOOLEAN DEFAULT FALSE,
  filter_cleaned BOOLEAN DEFAULT FALSE,
  equipment_checked BOOLEAN DEFAULT FALSE,
  -- Issues
  issues_found TEXT,
  repairs_performed TEXT,
  parts_used JSONB, -- [{name, quantity, cost}]
  -- Communication
  customer_notes TEXT, -- notes for customer report
  tech_notes TEXT, -- internal notes
  report_sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_service_visits_customer ON service_visits(customer_id, visit_date);
CREATE INDEX idx_service_visits_date ON service_visits(visit_date);
CREATE INDEX idx_service_visits_tech ON service_visits(technician_id, visit_date);

CREATE TABLE invoices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  customer_id UUID REFERENCES customers(id) ON DELETE CASCADE,
  invoice_number VARCHAR(50) NOT NULL,
  period_start DATE,
  period_end DATE,
  service_visits_count INTEGER,
  monthly_service_amount DECIMAL(10,2),
  additional_charges JSONB, -- [{description, amount}]
  subtotal DECIMAL(10,2),
  tax_rate DECIMAL(5,2) DEFAULT 0,
  tax_amount DECIMAL(10,2) DEFAULT 0,
  total DECIMAL(10,2),
  status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft','sent','paid','overdue','void')),
  stripe_payment_intent_id VARCHAR(255),
  due_date DATE,
  sent_at TIMESTAMPTZ,
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE INDEX idx_invoices_customer ON invoices(customer_id);
CREATE INDEX idx_invoices_status ON invoices(status);

CREATE TABLE route_assignments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  technician_id UUID REFERENCES technicians(id) ON DELETE CASCADE,
  route_date DATE NOT NULL,
  customer_stops JSONB NOT NULL, -- [{customer_id, order, estimated_time}]
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(technician_id, route_date)
);
CREATE INDEX idx_route_assignments_date ON route_assignments(route_date);

CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  stripe_subscription_id VARCHAR(255),
  tier VARCHAR(20),
  status VARCHAR(20),
  current_period_end TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
CREATE UNIQUE INDEX idx_subscriptions_user_id ON subscriptions(user_id);
