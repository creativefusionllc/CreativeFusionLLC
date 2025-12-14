-- Update talent_profiles table to only allow models and influencers
ALTER TABLE talent_profiles 
DROP CONSTRAINT IF EXISTS talent_profiles_role_check;

-- Restrict roles to only model and influencer
ALTER TABLE talent_profiles 
ADD CONSTRAINT talent_profiles_role_check 
CHECK (role IN ('model', 'influencer'));

-- Update region constraint to include all GCC countries
ALTER TABLE talent_profiles 
DROP CONSTRAINT IF EXISTS talent_profiles_region_check;

ALTER TABLE talent_profiles 
ADD CONSTRAINT talent_profiles_region_check 
CHECK (region IN ('UAE', 'KSA', 'Kuwait', 'Qatar', 'Bahrain', 'Oman', 'UK', 'Europe', 'USA', 'Global'));

-- Add country field if not exists
ALTER TABLE talent_profiles 
ADD COLUMN IF NOT EXISTS country TEXT;

SELECT 'Talent platform updated to support only Models & Influencers with comprehensive location filtering!' as message;
