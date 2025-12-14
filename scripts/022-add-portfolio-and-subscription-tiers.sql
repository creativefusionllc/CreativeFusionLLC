-- Add portfolio management and subscription tiers to talent platform
ALTER TABLE talent_profiles 
ADD COLUMN IF NOT EXISTS subscription_tier TEXT DEFAULT 'free' CHECK (subscription_tier IN ('free', 'paid')),
ADD COLUMN IF NOT EXISTS portfolio_photo_count INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS portfolio_video_count INTEGER DEFAULT 0,
ADD COLUMN IF NOT EXISTS portfolio_photos_limit INTEGER DEFAULT 5,
ADD COLUMN IF NOT EXISTS portfolio_videos_limit INTEGER DEFAULT 1;

-- Update paid tier limits
UPDATE talent_profiles 
SET portfolio_photos_limit = 10, portfolio_videos_limit = 5 
WHERE subscription_tier = 'paid';

-- Add follower verification tiers to influencer_stats
ALTER TABLE influencer_stats
ADD COLUMN IF NOT EXISTS follower_verification_tier TEXT CHECK (follower_verification_tier IN ('10k', '15k', '20k', '50k', '100k', '500k', '1m'));

-- Update existing influencer with verification tier
UPDATE influencer_stats 
SET follower_verification_tier = '500k'
WHERE followers >= 500000;
