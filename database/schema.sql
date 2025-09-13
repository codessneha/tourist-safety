-- Tourist Safety System - Complete Database Schema
-- This file contains the complete schema for the Tourist Safety System
-- Execute this in your Supabase SQL Editor

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

-- ===============================
-- 1. TOURIST MANAGEMENT (With Blockchain Integration)
-- ===============================
CREATE TABLE IF NOT EXISTS tourists (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  
  -- Blockchain Identity
  blockchain_address VARCHAR(42) UNIQUE, -- Ethereum/Polygon wallet address
  blockchain_hash VARCHAR(66) UNIQUE,   -- IPFS hash of identity document
  nft_token_id BIGINT,                  -- Tourist ID NFT token ID
  
  -- Basic Information
  phone VARCHAR(15) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  nationality VARCHAR(50) DEFAULT 'Indian',
  passport_number VARCHAR(20),
  aadhaar_last_4 VARCHAR(4),           -- Privacy compliant
  email VARCHAR(100),
  profile_photo_ipfs VARCHAR(59),      -- IPFS hash
  
  -- Visit Details
  entry_point VARCHAR(100),
  entry_date DATE DEFAULT CURRENT_DATE,
  planned_exit_date DATE,
  visit_purpose VARCHAR(50),
  planned_destinations JSONB,
  
  -- Emergency Contacts
  emergency_contact_1 JSONB, -- {"name": "John", "phone": "+91XXX", "relation": "Brother"}
  emergency_contact_2 JSONB,
  medical_conditions TEXT,
  blood_group VARCHAR(5),
  
  -- Safety Metrics
  safety_score INTEGER DEFAULT 50,
  risk_category VARCHAR(20) DEFAULT 'medium',
  
  -- Status
  status VARCHAR(20) DEFAULT 'active', -- active, inactive, emergency, missing
  last_check_in TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ===============================
-- 2. REAL-TIME LOCATION TRACKING
-- ===============================
CREATE TABLE IF NOT EXISTS location_logs (
  id BIGSERIAL PRIMARY KEY,
  tourist_id UUID REFERENCES tourists(id) ON DELETE CASCADE,
  latitude DECIMAL(10,7) NOT NULL,
  longitude DECIMAL(10,7) NOT NULL,
  altitude DECIMAL(8,2),
  accuracy INTEGER,
  speed DECIMAL(5,2),
  battery_level INTEGER,
  network_type TEXT,
  timestamp TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS "idx_tourist_location" ON location_logs(tourist_id, timestamp DESC);
CREATE INDEX IF NOT EXISTS "idx_location_coords" ON location_logs(latitude, longitude);

-- ===============================
-- 3. GEOFENCING SYSTEM
-- ===============================
CREATE TABLE IF NOT EXISTS geofences (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  type VARCHAR(30) NOT NULL, -- danger, restricted, safe, tourist_zone, emergency, weather, wildlife
  
  -- Geographic Definition (GeoJSON)
  geometry JSONB NOT NULL,
  center_lat DECIMAL(10,7),
  center_lng DECIMAL(10,7),
  
  -- Risk Assessment
  risk_level INTEGER NOT NULL CHECK (risk_level BETWEEN 1 AND 5),
  severity VARCHAR(20) DEFAULT 'medium',
  
  -- Alert Configuration
  entry_alert_message TEXT,
  exit_alert_message TEXT,
  entry_action VARCHAR(30) DEFAULT 'notify',
  
  -- Time-based Rules
  active_hours JSONB,
  seasonal_active BOOLEAN DEFAULT false,
  active_months INTEGER[],
  
  -- Metadata
  created_by UUID,
  weather_dependent BOOLEAN DEFAULT false,
  requires_permit BOOLEAN DEFAULT false,
  
  active BOOLEAN DEFAULT true,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- ===============================
-- 4. UNIFIED ALERTS SYSTEM
-- ===============================
CREATE TABLE IF NOT EXISTS alerts (
  id BIGSERIAL PRIMARY KEY,
  user_id UUID REFERENCES tourists(id) ON DELETE CASCADE,
  
  -- Alert Classification
  type VARCHAR(30) NOT NULL, -- panic, geofence, hazard, anomaly, medical, missing
  category VARCHAR(20), -- emergency, warning, info, system
  
  -- Source References
  geofence_id INTEGER REFERENCES geofences(id),
  
  -- Location Context
  latitude DECIMAL(10,7),
  longitude DECIMAL(10,7),
  location_description TEXT,
  what3words VARCHAR(50),
  
  -- Alert Content
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  severity VARCHAR(20) NOT NULL,
  priority INTEGER DEFAULT 2 CHECK (priority BETWEEN 1 AND 5),
  
  -- Response Tracking
  status VARCHAR(30) DEFAULT 'active', -- active, acknowledged, responding, resolved
  assigned_to UUID, -- Authority user
  response_time_minutes INTEGER,
  resolution_notes TEXT,
  
  -- Metadata
  automated BOOLEAN DEFAULT true,
  source VARCHAR(20) DEFAULT 'system',
  
  -- Timestamps
  created_at TIMESTAMP DEFAULT NOW(),
  acknowledged_at TIMESTAMP,
  resolved_at TIMESTAMP
);

-- Performance indexes
CREATE INDEX IF NOT EXISTS "idx_alerts_active" ON alerts(status, priority, created_at DESC) WHERE status IN ('active', 'acknowledged');
CREATE INDEX IF NOT EXISTS "idx_alerts_tourist" ON alerts(user_id, created_at DESC);

-- ===============================
-- 5. BLOCKCHAIN TRANSACTIONS LOG
-- ===============================
CREATE TABLE IF NOT EXISTS blockchain_transactions (
  id BIGSERIAL PRIMARY KEY,
  tourist_id UUID REFERENCES tourists(id),
  
  -- Transaction Details
  transaction_hash VARCHAR(66) NOT NULL,
  block_number BIGINT,
  network VARCHAR(20) DEFAULT 'polygon', -- ethereum, polygon, bsc
  
  -- Transaction Type
  transaction_type VARCHAR(30), -- mint_id, verify_identity, update_profile, emergency_alert
  contract_address VARCHAR(42),
  gas_used BIGINT,
  gas_price_gwei DECIMAL(10,2),
  
  -- Data
  metadata_ipfs VARCHAR(59), -- IPFS hash of transaction metadata
  on_chain_data JSONB,
  
  -- Status
  status VARCHAR(20) DEFAULT 'pending', -- pending, confirmed, failed
  confirmation_blocks INTEGER DEFAULT 0,
  
  created_at TIMESTAMP DEFAULT NOW(),
  confirmed_at TIMESTAMP
);

-- ===============================
-- 6. SYSTEM CONFIGURATION
-- ===============================
CREATE TABLE IF NOT EXISTS system_settings (
  id SERIAL PRIMARY KEY,
  setting_key VARCHAR(100) UNIQUE NOT NULL,
  setting_value JSONB NOT NULL,
  setting_type VARCHAR(30),
  description TEXT,
  category VARCHAR(50),
  
  -- Blockchain Settings
  blockchain_enabled BOOLEAN DEFAULT true,
  smart_contract_addresses JSONB,
  ipfs_gateway_url TEXT DEFAULT 'https://gateway.pinata.cloud/ipfs/',
  
  editable_by VARCHAR(30) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Insert default blockchain settings
INSERT INTO system_settings (setting_key, setting_value, setting_type, description, category) 
VALUES
('blockchain_network', '"polygon-mumbai"', 'string', 'Default blockchain network for testnet', 'blockchain'),
('tourist_id_contract', '"0x742d35Cc6635C0532925a3b8D1b2F9E8E58E55B4"', 'string', 'Smart contract address for Tourist ID NFTs', 'blockchain'),
('verification_contract', '"0x742d35Cc6635C0532925a3b8D1b2F9E8E58E55B4"', 'string', 'Smart contract for identity verification', 'blockchain'),
('ipfs_api_key', '"your_pinata_api_key"', 'string', 'Pinata IPFS service API key', 'blockchain'),
('gas_limit_mint', '200000', 'number', 'Gas limit for minting Tourist ID NFT', 'blockchain'),
('auto_mint_nft', 'true', 'boolean', 'Automatically mint NFT on registration', 'blockchain')
ON CONFLICT (setting_key) DO NOTHING;

-- ===============================
-- UTILITY FUNCTIONS
-- ===============================

-- Calculate distance between coordinates (Haversine formula)
CREATE OR REPLACE FUNCTION calculate_distance(lat1 DECIMAL, lon1 DECIMAL, lat2 DECIMAL, lon2 DECIMAL)
RETURNS DECIMAL AS $$
DECLARE
    R DECIMAL := 6371000; -- Earth radius in meters
    dLat DECIMAL := RADIANS(lat2 - lat1);
    dLon DECIMAL := RADIANS(lon2 - lon1);
    a DECIMAL;
    c DECIMAL;
BEGIN
    a := SIN(dLat/2) * SIN(dLat/2) + COS(RADIANS(lat1)) * COS(RADIANS(lat2)) * SIN(dLon/2) * SIN(dLon/2);
    c := 2 * ATAN2(SQRT(a), SQRT(1-a));
    RETURN R * c;
END;
$$ LANGUAGE plpgsql;

-- Generate blockchain-ready hash for tourist identity
CREATE OR REPLACE FUNCTION generate_identity_hash(tourist_data JSONB)
RETURNS VARCHAR(66) AS $$
BEGIN
    RETURN '0x' || encode(sha256(tourist_data::text::bytea), 'hex');
END;
$$ LANGUAGE plpgsql;

-- ===============================
-- TRIGGERS FOR AUTO-UPDATES
-- ===============================

-- Update tourist last check-in on location update
CREATE OR REPLACE FUNCTION update_tourist_checkin()
RETURNS TRIGGER AS $$
BEGIN
    UPDATE tourists 
    SET last_check_in = NEW.timestamp,
        updated_at = NOW()
    WHERE id = NEW.tourist_id;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER IF NOT EXISTS trigger_update_checkin
    AFTER INSERT ON location_logs
    FOR EACH ROW
    EXECUTE FUNCTION update_tourist_checkin();

-- ===============================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ===============================

-- Enable RLS on all tables
ALTER TABLE tourists ENABLE ROW LEVEL SECURITY;
ALTER TABLE location_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE geofences ENABLE ROW LEVEL SECURITY;
ALTER TABLE alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE blockchain_transactions ENABLE ROW LEVEL SECURITY;

-- Tourists can only access their own data
CREATE POLICY "Users can view own tourist data" ON tourists
    FOR SELECT USING (auth.uid()::text = id::text);

CREATE POLICY "Users can update own tourist data" ON tourists
    FOR UPDATE USING (auth.uid()::text = id::text);

-- Location logs policies
CREATE POLICY "Users can view own location logs" ON location_logs
    FOR SELECT USING (tourist_id::text = auth.uid()::text);

CREATE POLICY "Users can insert own location logs" ON location_logs
    FOR INSERT WITH CHECK (tourist_id::text = auth.uid()::text);

-- Alerts policies
CREATE POLICY "Users can view own alerts" ON alerts
    FOR SELECT USING (user_id::text = auth.uid()::text);

-- Geofences are public (read-only for authenticated users)
CREATE POLICY "Authenticated users can view geofences" ON geofences
    FOR SELECT USING (auth.role() = 'authenticated');

-- Blockchain transactions policies
CREATE POLICY "Users can view own blockchain transactions" ON blockchain_transactions
    FOR SELECT USING (tourist_id::text = auth.uid()::text);

CREATE POLICY "Users can insert own blockchain transactions" ON blockchain_transactions
    FOR INSERT WITH CHECK (tourist_id::text = auth.uid()::text);