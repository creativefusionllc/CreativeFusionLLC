-- Seed Sample Data for Agency CRM
-- This script adds sample clients, companies, social accounts, content, and bookings

-- 1. Insert Companies
INSERT INTO companies (id, name, industry, website, city, country, contact_person, contact_email, contact_phone, is_active) VALUES
('11111111-1111-1111-1111-111111111111', 'Creative Fusion', 'Marketing & Advertising', 'https://creativefusion.ae', 'Dubai', 'UAE', 'Ahmed Al Maktoum', 'ahmed@creativefusion.ae', '+971501234567', true),
('22222222-2222-2222-2222-222222222222', 'Umrah Taxi', 'Transportation', 'https://umrahtaxi.com', 'Jeddah', 'Saudi Arabia', 'Mohammed Hassan', 'mohammed@umrahtaxi.com', '+966501234567', true),
('33333333-3333-3333-3333-333333333333', 'Gulf Tech Solutions', 'Technology', 'https://gulftechsolutions.ae', 'Abu Dhabi', 'UAE', 'Sara Ali', 'sara@gulftechsolutions.ae', '+971509876543', true)
ON CONFLICT (id) DO NOTHING;

-- 2. Insert Clients (linked to companies)
INSERT INTO clients (id, name, email, phone, company_name, company_id, wallet_balance, points_balance, is_active, client_number, referral_code) VALUES
('aaaa1111-aaaa-1111-aaaa-111111111111', 'Ahmed Al Maktoum', 'ahmed@creativefusion.ae', '+971501234567', 'Creative Fusion', '11111111-1111-1111-1111-111111111111', 5000.00, 1500, true, 'CLT-001', 'CF2024'),
('bbbb2222-bbbb-2222-bbbb-222222222222', 'Mohammed Hassan', 'mohammed@umrahtaxi.com', '+966501234567', 'Umrah Taxi', '22222222-2222-2222-2222-222222222222', 8500.00, 2200, true, 'CLT-002', 'UT2024'),
('cccc3333-cccc-3333-cccc-333333333333', 'Sara Ali', 'sara@gulftechsolutions.ae', '+971509876543', 'Gulf Tech Solutions', '33333333-3333-3333-3333-333333333333', 3200.00, 800, true, 'CLT-003', 'GT2024')
ON CONFLICT (id) DO NOTHING;

-- 3. Insert Social Accounts for Creative Fusion (6 accounts)
INSERT INTO social_accounts (id, client_id, platform, account_name, account_handle, profile_url, followers_count, following_count, posts_count, engagement_rate, is_active, api_connected) VALUES
('sa-cf-01', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'instagram', 'Creative Fusion', '@creativefusion.ae', 'https://instagram.com/creativefusion.ae', 45000, 1200, 890, 4.5, true, false),
('sa-cf-02', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'facebook', 'Creative Fusion Agency', 'creativefusionagency', 'https://facebook.com/creativefusionagency', 32000, 500, 650, 3.2, true, false),
('sa-cf-03', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'twitter', 'Creative Fusion', '@creativefusion', 'https://twitter.com/creativefusion', 18500, 800, 2100, 2.8, true, false),
('sa-cf-04', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'linkedin', 'Creative Fusion Marketing', 'creative-fusion-marketing', 'https://linkedin.com/company/creative-fusion-marketing', 12000, 350, 420, 5.1, true, false),
('sa-cf-05', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'tiktok', 'Creative Fusion', '@creativefusion', 'https://tiktok.com/@creativefusion', 85000, 200, 180, 8.2, true, false),
('sa-cf-06', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'youtube', 'Creative Fusion Channel', 'creativefusionchannel', 'https://youtube.com/@creativefusionchannel', 28000, 150, 95, 6.5, true, false)
ON CONFLICT (id) DO NOTHING;

-- 4. Insert Social Accounts for Umrah Taxi (6 accounts)
INSERT INTO social_accounts (id, client_id, platform, account_name, account_handle, profile_url, followers_count, following_count, posts_count, engagement_rate, is_active, api_connected) VALUES
('sa-ut-01', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'instagram', 'Umrah Taxi', '@umrahtaxi', 'https://instagram.com/umrahtaxi', 62000, 800, 720, 5.8, true, false),
('sa-ut-02', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'facebook', 'Umrah Taxi Official', 'umrahtaxiofficial', 'https://facebook.com/umrahtaxiofficial', 48000, 600, 580, 4.1, true, false),
('sa-ut-03', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'twitter', 'Umrah Taxi', '@umrahtaxi', 'https://twitter.com/umrahtaxi', 22000, 450, 1800, 3.5, true, false),
('sa-ut-04', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'linkedin', 'Umrah Taxi Services', 'umrah-taxi-services', 'https://linkedin.com/company/umrah-taxi-services', 8500, 200, 280, 4.8, true, false),
('sa-ut-05', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'tiktok', 'Umrah Taxi', '@umrahtaxi', 'https://tiktok.com/@umrahtaxi', 120000, 150, 250, 12.5, true, false),
('sa-ut-06', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'youtube', 'Umrah Taxi Channel', 'umrahtaxichannel', 'https://youtube.com/@umrahtaxichannel', 35000, 100, 120, 7.2, true, false)
ON CONFLICT (id) DO NOTHING;

-- 5. Insert Social Accounts for Gulf Tech Solutions (4 accounts)
INSERT INTO social_accounts (id, client_id, platform, account_name, account_handle, profile_url, followers_count, following_count, posts_count, engagement_rate, is_active, api_connected) VALUES
('sa-gt-01', 'cccc3333-cccc-3333-cccc-333333333333', 'instagram', 'Gulf Tech Solutions', '@gulftechsolutions', 'https://instagram.com/gulftechsolutions', 15000, 500, 320, 3.8, true, false),
('sa-gt-02', 'cccc3333-cccc-3333-cccc-333333333333', 'facebook', 'Gulf Tech Solutions', 'gulftechsolutions', 'https://facebook.com/gulftechsolutions', 12000, 300, 280, 2.9, true, false),
('sa-gt-03', 'cccc3333-cccc-3333-cccc-333333333333', 'linkedin', 'Gulf Tech Solutions', 'gulf-tech-solutions', 'https://linkedin.com/company/gulf-tech-solutions', 25000, 450, 380, 6.2, true, false),
('sa-gt-04', 'cccc3333-cccc-3333-cccc-333333333333', 'twitter', 'Gulf Tech', '@gulftech_ae', 'https://twitter.com/gulftech_ae', 8500, 600, 950, 2.5, true, false)
ON CONFLICT (id) DO NOTHING;

-- 6. Insert SMM Subscriptions
INSERT INTO smm_subscriptions (id, client_id, package_id, status, start_date, end_date, auto_renew, posts_used, reels_used, stories_used) 
SELECT 
  'sub-cf-001',
  'aaaa1111-aaaa-1111-aaaa-111111111111',
  (SELECT id FROM smm_packages WHERE name = 'Enterprise' LIMIT 1),
  'active',
  '2024-01-01',
  '2024-12-31',
  true,
  18,
  8,
  35
WHERE EXISTS (SELECT 1 FROM smm_packages WHERE name = 'Enterprise')
ON CONFLICT (id) DO NOTHING;

INSERT INTO smm_subscriptions (id, client_id, package_id, status, start_date, end_date, auto_renew, posts_used, reels_used, stories_used) 
SELECT 
  'sub-ut-001',
  'bbbb2222-bbbb-2222-bbbb-222222222222',
  (SELECT id FROM smm_packages WHERE name = 'Growth' LIMIT 1),
  'active',
  '2024-02-01',
  '2025-01-31',
  true,
  12,
  5,
  28
WHERE EXISTS (SELECT 1 FROM smm_packages WHERE name = 'Growth')
ON CONFLICT (id) DO NOTHING;

INSERT INTO smm_subscriptions (id, client_id, package_id, status, start_date, end_date, auto_renew, posts_used, reels_used, stories_used) 
SELECT 
  'sub-gt-001',
  'cccc3333-cccc-3333-cccc-333333333333',
  (SELECT id FROM smm_packages WHERE name = 'Starter' LIMIT 1),
  'active',
  '2024-03-01',
  '2025-02-28',
  true,
  8,
  2,
  15
WHERE EXISTS (SELECT 1 FROM smm_packages WHERE name = 'Starter')
ON CONFLICT (id) DO NOTHING;

-- 7. Insert Content Calendar items
INSERT INTO content_calendar (id, client_id, social_account_id, title, content_type, caption, scheduled_date, scheduled_time, status, hashtags) VALUES
('cc-001', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'sa-cf-01', 'New Year Campaign Launch', 'post', 'Kick off 2024 with our exciting new campaign! Stay tuned for amazing content.', '2024-12-15', '10:00:00', 'scheduled', ARRAY['#creativefusion', '#marketing', '#dubai']),
('cc-002', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'sa-cf-05', 'Behind the Scenes Reel', 'reel', 'Take a look at how we create magic behind the scenes!', '2024-12-16', '14:00:00', 'draft', ARRAY['#bts', '#creativeteam', '#agencylife']),
('cc-003', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'sa-cf-01', 'Client Success Story', 'carousel', 'Check out our latest client success story featuring amazing results!', '2024-12-18', '11:00:00', 'pending_approval', ARRAY['#success', '#clientwork', '#results']),
('cc-004', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'sa-ut-01', 'Hajj Season Prep', 'post', 'Getting ready for the upcoming Hajj season with premium services.', '2024-12-20', '09:00:00', 'approved', ARRAY['#hajj', '#umrah', '#transport']),
('cc-005', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'sa-ut-05', 'Customer Testimonial', 'video', 'Hear what our satisfied customers have to say about Umrah Taxi!', '2024-12-22', '16:00:00', 'scheduled', ARRAY['#testimonial', '#umrahtaxi', '#happy']),
('cc-006', 'cccc3333-cccc-3333-cccc-333333333333', 'sa-gt-03', 'Tech Innovation Post', 'post', 'Discover how our latest tech solutions are transforming businesses in the Gulf.', '2024-12-25', '12:00:00', 'draft', ARRAY['#technology', '#innovation', '#gulftech'])
ON CONFLICT (id) DO NOTHING;

-- 8. Insert Sample Bookings
INSERT INTO bookings (id, booking_number, name, email, phone, company_name, service_category, service_subcategory, project_description, budget_range, scheduled_date, scheduled_time, status, project_status) VALUES
('bk-001', 'BK-2024-001', 'Ahmed Al Maktoum', 'ahmed@creativefusion.ae', '+971501234567', 'Creative Fusion', 'Social Media Management', 'Full Package', 'Complete social media management for all platforms', '2000-5000', '2024-12-20', '10:00:00', 'confirmed', 'in_progress'),
('bk-002', 'BK-2024-002', 'Mohammed Hassan', 'mohammed@umrahtaxi.com', '+966501234567', 'Umrah Taxi', 'Video Production', 'Corporate Video', 'Promotional video for Hajj season campaign', '5000-10000', '2024-12-22', '14:00:00', 'confirmed', 'pending'),
('bk-003', 'BK-2024-003', 'Sara Ali', 'sara@gulftechsolutions.ae', '+971509876543', 'Gulf Tech Solutions', 'Web Development', 'E-commerce', 'New e-commerce platform development', '10000-25000', '2024-12-25', '11:00:00', 'pending', 'pending'),
('bk-004', 'BK-2024-004', 'Fatima Khan', 'fatima@startup.ae', '+971507654321', 'Startup UAE', 'Branding', 'Logo Design', 'Complete brand identity for new startup', '1000-2000', '2024-12-28', '09:00:00', 'pending', 'pending')
ON CONFLICT (id) DO NOTHING;

-- 9. Insert Sample Invoices
INSERT INTO invoices (id, invoice_number, client_id, booking_id, amount, tax_amount, total_amount, status, due_date, items) VALUES
('inv-001', 'INV-2024-001', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'bk-001', 3500.00, 175.00, 3675.00, 'paid', '2024-12-30', '[{"description": "Social Media Management - December", "quantity": 1, "rate": 3500, "amount": 3500}]'::jsonb),
('inv-002', 'INV-2024-002', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'bk-002', 7500.00, 375.00, 7875.00, 'pending', '2025-01-15', '[{"description": "Corporate Video Production", "quantity": 1, "rate": 7500, "amount": 7500}]'::jsonb),
('inv-003', 'INV-2024-003', 'cccc3333-cccc-3333-cccc-333333333333', 'bk-003', 15000.00, 750.00, 15750.00, 'draft', '2025-01-30', '[{"description": "E-commerce Development", "quantity": 1, "rate": 15000, "amount": 15000}]'::jsonb)
ON CONFLICT (id) DO NOTHING;

-- 10. Insert Wallet Transactions
INSERT INTO wallet_transactions (id, client_id, type, amount, balance_after, description, verification_status, payment_method) VALUES
('wt-001', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'deposit', 5000.00, 5000.00, 'Initial deposit', 'verified', 'bank_transfer'),
('wt-002', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'deposit', 10000.00, 10000.00, 'Initial deposit', 'verified', 'bank_transfer'),
('wt-003', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'payment', -1500.00, 8500.00, 'Payment for services', 'verified', 'wallet'),
('wt-004', 'cccc3333-cccc-3333-cccc-333333333333', 'deposit', 3200.00, 3200.00, 'Initial deposit', 'verified', 'credit_card')
ON CONFLICT (id) DO NOTHING;

-- 11. Insert Points Transactions
INSERT INTO points_transactions (id, client_id, type, points, balance_after, description) VALUES
('pt-001', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'earned', 500, 500, 'Welcome bonus'),
('pt-002', 'aaaa1111-aaaa-1111-aaaa-111111111111', 'earned', 1000, 1500, 'Referral bonus'),
('pt-003', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'earned', 500, 500, 'Welcome bonus'),
('pt-004', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'earned', 1200, 1700, 'Project completion bonus'),
('pt-005', 'bbbb2222-bbbb-2222-bbbb-222222222222', 'earned', 500, 2200, 'Referral bonus'),
('pt-006', 'cccc3333-cccc-3333-cccc-333333333333', 'earned', 500, 500, 'Welcome bonus'),
('pt-007', 'cccc3333-cccc-3333-cccc-333333333333', 'earned', 300, 800, 'Early payment bonus')
ON CONFLICT (id) DO NOTHING;

-- 12. Insert SMM Analytics
INSERT INTO smm_analytics (social_account_id, date, followers_count, following_count, posts_count, engagement_rate, impressions, reach, profile_views, website_clicks) VALUES
('sa-cf-01', '2024-12-01', 44500, 1200, 885, 4.3, 125000, 85000, 3200, 450),
('sa-cf-01', '2024-12-08', 45000, 1200, 890, 4.5, 135000, 92000, 3500, 520),
('sa-ut-01', '2024-12-01', 61000, 800, 715, 5.5, 180000, 120000, 4800, 680),
('sa-ut-01', '2024-12-08', 62000, 800, 720, 5.8, 195000, 130000, 5100, 750),
('sa-gt-01', '2024-12-01', 14500, 500, 318, 3.6, 45000, 32000, 1200, 180),
('sa-gt-01', '2024-12-08', 15000, 500, 320, 3.8, 48000, 35000, 1350, 210)
ON CONFLICT DO NOTHING;

-- 13. Update Agency Settings
INSERT INTO agency_settings (id, agency_name, agency_number) VALUES
('settings-001', 'Your Creative Agency', 'AGN-2024-001')
ON CONFLICT (id) DO UPDATE SET agency_name = EXCLUDED.agency_name;
