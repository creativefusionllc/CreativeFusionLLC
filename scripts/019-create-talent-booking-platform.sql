-- Global Influencer & Model Booking Platform Database Schema

-- 1. Talent Profiles (Models & Influencers)
CREATE TABLE IF NOT EXISTS talent_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  role TEXT NOT NULL CHECK (role IN ('model', 'influencer', 'photographer', 'videographer', 'makeup_artist')),
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  stage_name TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  whatsapp TEXT,
  
  -- Location & Travel
  region TEXT NOT NULL CHECK (region IN ('UAE', 'KSA', 'Kuwait', 'Qatar', 'Bahrain', 'Oman', 'UK', 'Europe', 'USA', 'Global')),
  city TEXT,
  country TEXT,
  travel_ready BOOLEAN DEFAULT false,
  passport_country TEXT,
  
  -- Profile & Portfolio
  profile_image_url TEXT,
  portfolio_images TEXT[],
  bio TEXT,
  video_intro_url TEXT,
  
  -- Verification & Compliance
  is_verified BOOLEAN DEFAULT false,
  verification_status TEXT DEFAULT 'pending' CHECK (verification_status IN ('pending', 'verified', 'rejected')),
  compliance_tags TEXT[] DEFAULT '{}', -- ['Modest', 'Swimwear', 'Hijab-Friendly', 'KSA-Compliant']
  
  -- Model-Specific Fields
  height_cm NUMERIC,
  bust_cm NUMERIC,
  waist_cm NUMERIC,
  hips_cm NUMERIC,
  shoe_size TEXT,
  dress_size TEXT,
  hair_color TEXT,
  eye_color TEXT,
  
  -- Social Media Stats (Influencers)
  instagram_handle TEXT,
  instagram_followers INTEGER DEFAULT 0,
  tiktok_handle TEXT,
  tiktok_followers INTEGER DEFAULT 0,
  youtube_handle TEXT,
  youtube_subscribers INTEGER DEFAULT 0,
  snapchat_handle TEXT,
  snapchat_followers INTEGER DEFAULT 0,
  total_reach INTEGER DEFAULT 0,
  avg_engagement_rate NUMERIC DEFAULT 0,
  
  -- Availability
  is_available BOOLEAN DEFAULT true,
  unavailable_dates DATE[],
  
  -- Status
  status TEXT DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'suspended')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Pricing Modules (Time-Based vs Deliverable-Based)
CREATE TABLE IF NOT EXISTS talent_pricing (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  talent_id UUID REFERENCES talent_profiles(id) ON DELETE CASCADE,
  pricing_type TEXT NOT NULL CHECK (pricing_type IN ('time_based', 'deliverable_based')),
  
  -- Time-Based Pricing (Models, Photographers, Staff)
  hourly_rate NUMERIC,
  half_day_rate NUMERIC, -- 4 hours
  full_day_rate NUMERIC, -- 8 hours
  overtime_multiplier NUMERIC DEFAULT 1.5,
  
  -- Deliverable-Based Pricing (Influencers)
  creation_fee NUMERIC, -- Fee to create content
  posting_fee NUMERIC, -- Fee to post on their feed
  story_fee NUMERIC, -- Fee per story
  reel_fee NUMERIC, -- Fee per reel
  
  -- Usage Rights Multipliers
  whitelisting_multiplier NUMERIC DEFAULT 0.20, -- +20%
  paid_ads_multiplier NUMERIC DEFAULT 0.50, -- +50%
  offline_billboards_multiplier NUMERIC DEFAULT 2.00, -- +200%
  
  -- Currency
  currency TEXT DEFAULT 'AED',
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Talent Bookings
CREATE TABLE IF NOT EXISTS talent_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_number TEXT UNIQUE NOT NULL,
  client_id UUID REFERENCES clients(id),
  booking_type TEXT NOT NULL CHECK (booking_type IN ('single_talent', 'team_bundle')),
  
  -- Project Details
  project_title TEXT NOT NULL,
  project_description TEXT,
  shoot_date DATE,
  shoot_start_time TIME,
  shoot_duration_hours NUMERIC,
  shoot_location TEXT,
  shoot_location_address TEXT,
  
  -- Pricing Breakdown
  subtotal NUMERIC DEFAULT 0,
  usage_rights_fee NUMERIC DEFAULT 0,
  logistics_fee NUMERIC DEFAULT 0,
  platform_fee NUMERIC DEFAULT 0,
  discount_amount NUMERIC DEFAULT 0,
  total_amount NUMERIC DEFAULT 0,
  
  -- Payment
  payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'deposit_paid', 'fully_paid', 'refunded')),
  payment_method TEXT,
  payment_reference TEXT,
  
  -- Status
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'contract_sent', 'contract_signed', 'in_progress', 'completed', 'cancelled')),
  
  -- Metadata
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. Booking Line Items (Multi-Talent Support)
CREATE TABLE IF NOT EXISTS talent_booking_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES talent_bookings(id) ON DELETE CASCADE,
  talent_id UUID REFERENCES talent_profiles(id),
  
  -- Service Details
  service_type TEXT NOT NULL, -- 'modeling', 'content_creation', 'photography'
  deliverables JSONB, -- {"reels": 3, "stories": 5, "feed_posts": 1}
  
  -- Pricing
  base_rate NUMERIC NOT NULL,
  quantity NUMERIC DEFAULT 1,
  duration_hours NUMERIC,
  usage_rights TEXT[], -- ['whitelisting', 'paid_ads', 'billboards']
  usage_rights_fee NUMERIC DEFAULT 0,
  line_total NUMERIC NOT NULL,
  
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. Smart Contracts
CREATE TABLE IF NOT EXISTS talent_contracts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES talent_bookings(id) ON DELETE CASCADE,
  
  -- Contract Details
  contract_number TEXT UNIQUE NOT NULL,
  contract_pdf_url TEXT,
  terms_conditions TEXT,
  usage_rights_description TEXT,
  exclusivity_clause TEXT,
  
  -- Deliverables Tracking
  expected_deliverables JSONB,
  delivered_assets JSONB,
  
  -- Digital Signatures
  client_signed BOOLEAN DEFAULT false,
  client_signed_at TIMESTAMPTZ,
  client_signature_url TEXT,
  talent_signed BOOLEAN DEFAULT false,
  talent_signed_at TIMESTAMPTZ,
  talent_signature_url TEXT,
  
  -- Status
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'signed', 'completed', 'cancelled')),
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Logistics (GCC/Global Travel)
CREATE TABLE IF NOT EXISTS talent_logistics (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id UUID REFERENCES talent_bookings(id) ON DELETE CASCADE,
  talent_id UUID REFERENCES talent_profiles(id),
  
  -- Travel Details
  requires_travel BOOLEAN DEFAULT false,
  origin_city TEXT,
  destination_city TEXT,
  travel_date DATE,
  return_date DATE,
  
  -- Flight
  flight_booking_reference TEXT,
  flight_cost NUMERIC DEFAULT 0,
  airline TEXT,
  flight_details JSONB,
  
  -- Accommodation
  hotel_name TEXT,
  hotel_booking_reference TEXT,
  hotel_cost NUMERIC DEFAULT 0,
  check_in_date DATE,
  check_out_date DATE,
  hotel_details JSONB,
  
  -- Ground Transportation
  transport_type TEXT, -- 'car_rental', 'driver', 'taxi_allowance'
  transport_cost NUMERIC DEFAULT 0,
  
  -- Total Logistics Cost
  total_logistics_cost NUMERIC DEFAULT 0,
  
  -- Status
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'booked', 'confirmed', 'completed')),
  
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 7. Bundle Discounts
CREATE TABLE IF NOT EXISTS talent_bundle_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  rule_name TEXT NOT NULL,
  min_services INTEGER DEFAULT 2,
  discount_percentage NUMERIC DEFAULT 10,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert default bundle rule
INSERT INTO talent_bundle_rules (rule_name, min_services, discount_percentage)
VALUES ('Team Booking Discount', 2, 10)
ON CONFLICT DO NOTHING;

-- 8. Create indexes for performance
CREATE INDEX IF NOT EXISTS idx_talent_profiles_role ON talent_profiles(role);
CREATE INDEX IF NOT EXISTS idx_talent_profiles_region ON talent_profiles(region);
CREATE INDEX IF NOT EXISTS idx_talent_profiles_status ON talent_profiles(status);
CREATE INDEX IF NOT EXISTS idx_talent_bookings_client_id ON talent_bookings(client_id);
CREATE INDEX IF NOT EXISTS idx_talent_bookings_status ON talent_bookings(status);
CREATE INDEX IF NOT EXISTS idx_talent_bookings_shoot_date ON talent_bookings(shoot_date);
CREATE INDEX IF NOT EXISTS idx_talent_booking_items_booking_id ON talent_booking_items(booking_id);
CREATE INDEX IF NOT EXISTS idx_talent_booking_items_talent_id ON talent_booking_items(talent_id);
CREATE INDEX IF NOT EXISTS idx_talent_contracts_booking_id ON talent_contracts(booking_id);

SELECT 'Global Influencer & Model Booking Platform database schema created successfully! Ready for talent marketplace.' as message;
