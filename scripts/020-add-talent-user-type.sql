-- Add talent user type and authentication tables

-- Update clients table to support talent accounts
ALTER TABLE clients ADD COLUMN IF NOT EXISTS user_type TEXT DEFAULT 'client' CHECK (user_type IN ('client', 'talent', 'admin'));
ALTER TABLE clients ADD COLUMN IF NOT EXISTS talent_profile_id UUID REFERENCES talent_profiles(id);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_clients_user_type ON clients(user_type);
CREATE INDEX IF NOT EXISTS idx_clients_talent_profile ON clients(talent_profile_id);

-- Add comment
COMMENT ON COLUMN clients.user_type IS 'Type of user account: client (books talent), talent (model/influencer), or admin';
