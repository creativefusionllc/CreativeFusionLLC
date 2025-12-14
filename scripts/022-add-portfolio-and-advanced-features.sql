-- Add portfolio upload limits and follower filters
ALTER TABLE talent_profiles 
ADD COLUMN IF NOT EXISTS account_type TEXT DEFAULT 'free' CHECK (account_type IN ('free', 'verified', 'premium')),
ADD COLUMN IF NOT EXISTS portfolio_videos TEXT[],
ADD COLUMN IF NOT EXISTS video_url TEXT,
ADD COLUMN IF NOT EXISTS min_followers_filter INTEGER DEFAULT 0;

-- Update influencer_stats to support follower ranges
ALTER TABLE influencer_stats
ADD COLUMN IF NOT EXISTS youtube_followers INTEGER,
ADD COLUMN IF NOT EXISTS tiktok_followers INTEGER,
ADD COLUMN IF NOT EXISTS total_followers INTEGER GENERATED ALWAYS AS (COALESCE(followers, 0) + COALESCE(youtube_followers, 0) + COALESCE(tiktok_followers, 0)) STORED;

-- Create talent bookings table for tracking
CREATE TABLE IF NOT EXISTS talent_bookings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  talent_id UUID REFERENCES talent_profiles(id) ON DELETE CASCADE,
  client_id UUID,
  booking_date TIMESTAMPTZ DEFAULT NOW(),
  service_type TEXT NOT NULL,
  total_amount DECIMAL(10,2),
  status TEXT DEFAULT 'pending',
  response_time_hours INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Add more sample data with different follower counts
INSERT INTO talent_profiles (
  talent_type, full_name, stage_name, bio, profile_image, 
  portfolio_images, video_url, gender, region, country, city,
  is_verified, travel_ready, modesty_compliant, languages,
  rating, total_bookings, response_time_hours, account_type
) VALUES 
  ('influencer', 'Layla Hassan', '@laylabeauty', 
   'Beauty & skincare influencer specializing in halal and modest beauty products. Creating authentic content for Muslim women worldwide.',
   'https://i.pravatar.cc/400?img=47',
   ARRAY['https://i.pravatar.cc/800?img=47', 'https://i.pravatar.cc/800?img=48', 'https://i.pravatar.cc/800?img=49'],
   'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
   'female', 'GCC', 'Saudi Arabia', 'Riyadh',
   true, true, true, ARRAY['Arabic', 'English'],
   4.9, 89, 12, 'premium'),
   
  ('model', 'Aisha Al Mansoori', '@aisha_model', 
   'Professional fashion model specializing in modest wear and luxury brands. Available for editorial and commercial shoots.',
   'https://i.pravatar.cc/400?img=44',
   ARRAY['https://i.pravatar.cc/800?img=44', 'https://i.pravatar.cc/800?img=45', 'https://i.pravatar.cc/800?img=46', 'https://i.pravatar.cc/800?img=43', 'https://i.pravatar.cc/800?img=42'],
   NULL,
   'female', 'UAE', 'United Arab Emirates', 'Abu Dhabi',
   true, true, true, ARRAY['Arabic', 'English', 'French'],
   4.7, 156, 18, 'verified'),
   
  ('influencer', 'Omar Khalid', '@omartravels', 
   'Travel and lifestyle content creator covering luxury destinations across Middle East and Europe.',
   'https://i.pravatar.cc/400?img=12',
   ARRAY['https://i.pravatar.cc/800?img=12', 'https://i.pravatar.cc/800?img=13', 'https://i.pravatar.cc/800?img=14', 'https://i.pravatar.cc/800?img=15'],
   'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
   'male', 'UAE', 'United Arab Emirates', 'Dubai',
   true, true, false, ARRAY['Arabic', 'English'],
   4.6, 203, 24, 'premium');

-- Add influencer stats for the new profiles
WITH new_talents AS (
  SELECT id, stage_name FROM talent_profiles WHERE stage_name IN ('@laylabeauty', '@omartravels')
)
INSERT INTO influencer_stats (talent_id, platform, followers, engagement_rate, avg_views, niche)
SELECT 
  id,
  'Instagram',
  CASE 
    WHEN stage_name = '@laylabeauty' THEN 850000
    WHEN stage_name = '@omartravels' THEN 320000
  END,
  CASE 
    WHEN stage_name = '@laylabeauty' THEN 7.2
    WHEN stage_name = '@omartravels' THEN 5.1
  END,
  CASE 
    WHEN stage_name = '@laylabeauty' THEN 95000
    WHEN stage_name = '@omartravels' THEN 38000
  END,
  CASE 
    WHEN stage_name = '@laylabeauty' THEN ARRAY['Beauty', 'Skincare', 'Modest Fashion', 'Halal']
    WHEN stage_name = '@omartravels' THEN ARRAY['Travel', 'Lifestyle', 'Luxury', 'Hotels']
  END
FROM new_talents;

-- Add model measurements for Aisha
INSERT INTO model_measurements (talent_id, height_cm, bust_cm, waist_cm, hips_cm, shoe_size, dress_size, hair_color, eye_color)
SELECT id, 175, 86, 61, 91, '38 EU', 'S', 'Black', 'Brown'
FROM talent_profiles WHERE stage_name = '@aisha_model';

SELECT 'Portfolio features and sample talent added successfully!' as message;
