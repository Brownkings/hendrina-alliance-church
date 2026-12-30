-- Hendrina Alliance Church - Idempotent Seed Data for Supabase
-- Generated from src/data/initialData.ts and src/data/calendar2027Data.ts
-- Safe to re-run: uses ON CONFLICT DO NOTHING on every insert.

-- 1. Site Settings
insert into public.site_settings (key, value) values
  ('feature_flags', '{"heroFormula":"formula-1","enableFillInTheBlankNotes":true,"enableOnlineGiving":true,"enableLiveStreamBanner":true,"enableEventRSVP":true,"enablePublicPrayerForm":true,"valuesDisplayMode":"grid","showAnnouncementBar":false,"announcementText":"Join us this Sunday at 9:00 AM & 11:00 AM for Worship at Hendrina Alliance Church!","announcementLinkText":"Plan Your Visit","announcementUrl":"#services","enableKidsCheckinHighlight":true,"enableMaintenanceBanner":false}'::jsonb),
  ('calendar_2027_settings', '{"year":2027,"theme":"Resting on His unlimited Power","scripture":"EPHESIANS 3:20","npoReg":"NPO Reg: 145-380","districtName":"eMalahleni Central District","churchName":"Hendrina Alliance Church"}'::jsonb)
on conflict (key) do nothing;

-- 2. Media Assets (9 rows)
insert into public.media_assets (id, title, url, category, target_slot, description, uploaded_at, size) values
  ('img-logo', 'TACSA Official Church Logo', '/images/tacsa-logo.png', 'general', 'Church Logo', 'Official Hendrina Alliance Church / TACSA cross and fourfold diamond emblem.', '2026-12-25', 'PNG (Official)'),
  ('img-vision', 'Vision Statement Poster (Vector)', '/images/vision-poster.svg', 'general', 'Vision Poster', 'Clean vector recreation: Follow Jesus • Find Freedom • Discover Purpose • Make a Difference and Share the same.', '2026-12-26', '600x600 SVG'),
  ('img-hero-1', 'Sunday Worship Community', '/images/hero-worship.jpg', 'hero', 'Hero Background', 'Hendrina Alliance Church sanctuary congregation gathered for worship.', '2026-12-27', '4:3 JPG'),
  ('img-community', 'Community Fellowship Gathering', '/images/community-fellowship.jpg', 'collage', 'Community Fellowship', 'Church family smiling and sharing fellowship after Sunday worship.', '2026-12-25', '4:3 JPG'),
  ('img-geometric', 'Blue-to-Crimson Geometric Banner BG', '/images/geometric-bg.jpg', 'general', null, 'Low-poly blue-to-crimson geometric background for CTA banners.', '2026-12-25', 'Original JPG'),
  ('img-worship', 'Worship Service Team', '/images/worship-service.jpg', 'sermon', 'Worship Service', 'Worship team leading praise in a warm sanctuary atmosphere.', '2026-12-25', '16:9 JPG'),
  ('img-youth', 'Youth Fellowship Circle', '/images/youth-fellowship.jpg', 'ministry', 'Youth Fellowship', 'Youth and young adults growing together in Bible study and laughter.', '2026-12-25', '16:9 JPG'),
  ('img-prayer', 'Hands in Prayer & Open Bible', '/images/prayer-hands.jpg', 'general', 'Prayer Hands', 'Peaceful hands joined in prayer beside an open Bible in morning light.', '2026-12-25', '4:3 JPG'),
  ('img-kids', 'Children''s Church Classroom', '/images/kids-ministry.jpg', 'ministry', 'Kids Ministry', 'Warm, welcoming children''s ministry classroom with crafts and Bible stories.', '2026-12-25', '4:3 JPG')
on conflict (id) do nothing;

-- 3. Sermons (4 rows)
insert into public.sermons (id, title, series, speaker, speaker_role, date, scripture, topic, video_url, audio_url, thumbnail, summary, full_description, fill_in_the_blank_notes, is_featured) values
  ('srm-1', 'Follow Jesus: Anchored in Hope', 'Follow Jesus • Find Freedom', 'Prophet Mfundo Masuku', 'Prophet & Senior Pastor', 'Sunday, 20 December 2026', 'Hebrews 6:18-20 & Hebrews 11:1-6', 'Faith, Hope & Spiritual Purpose', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', '/images/worship-service.jpg', 'When life shakes everything around us, what keeps our soul secure? Scripture reminds us that we have an anchor for the soul, firm and secure in Christ Jesus.', 'In this uplifting message, Prophet Mfundo Masuku unpacks what it truly means to follow Jesus, find lasting freedom, and discover God-given purpose. Learn practical steps to anchor your home, decisions, and prayer life in the unwavering promises of God.', '[{"id":"note-1","prefixText":"1. Biblical faith is confidence in what we ","blankAnswer":"hope","suffixText":" for and assurance about what we do not see (Hebrews 11:1)."},{"id":"note-2","prefixText":"2. God gave both His promise and His oath so that we might be greatly ","blankAnswer":"encouraged","suffixText":" to take hold of the hope set before us (Hebrews 6:18)."},{"id":"note-3","prefixText":"3. An anchor does not stop the storm from blowing; it keeps us from ","blankAnswer":"drifting","suffixText":" away from God."},{"id":"note-4","prefixText":"4. Jesus has entered heaven ahead of us as our eternal ","blankAnswer":"High Priest","suffixText":", securing direct access to the Father."},{"id":"note-5","prefixText":"5. When doubts rise, fix your eyes on ","blankAnswer":"Jesus","suffixText":", the author and perfecter of our faith (Hebrews 12:2)."}]'::jsonb, true),
  ('srm-2', 'One Family, One Mission', 'Follow Jesus • Find Freedom', 'Pastor Sarah Mitchell', 'Associate Pastor / Youth Ministry', 'Sunday, 13 December 2026', '1 Corinthians 12:12-27 & Ephesians 4:11-16', 'Unity, Community & Serving Together', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', '/images/community-fellowship.jpg', 'No believer is meant to walk alone. In Christ, every person has a unique gift to encourage our church family and bless Hendrina.', 'Pastor Sarah shares a warm, practical teaching on belonging to the body of Christ. Discover how fellowship, hospitality, and active service transform lives and build lasting community in KwaZamokuhle and Hendrina.', '[{"id":"note-2-1","prefixText":"1. You are not just a visitor in the church; you are a ","blankAnswer":"member","suffixText":" of the living body of Christ."},{"id":"note-2-2","prefixText":"2. Spiritual gifts are given for the ","blankAnswer":"common good","suffixText":" of all believers (1 Cor 12:7)."}]'::jsonb, false),
  ('srm-3', 'The Power of Persistent Prayer', 'Living in Grace', 'Prophet Mfundo Masuku', 'Prophet & Senior Pastor', 'Sunday, 6 December 2026', 'Philippians 4:6-7 & James 5:16', 'Prayer, Intercession & Peace', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', '/images/prayer-hands.jpg', 'Discover how fervent, trusting prayer invites God’s peace into every family, workplace, and burden.', 'Prayer is the lifeline of Hendrina Alliance Church. In this sermon, Prophet Mfundo Masuku walks through Philippians 4:6-7, showing how bringing every concern to God with thanksgiving guards our hearts and minds in Christ Jesus.', '[{"id":"note-3-1","prefixText":"1. The prayer of a righteous person is ","blankAnswer":"powerful","suffixText":" and effective (James 5:16)."}]'::jsonb, false),
  ('srm-4', 'Discovering Purpose in Every Season', 'Next Generation Faith', 'Pastor Sarah Mitchell', 'Associate Pastor / Youth Ministry', 'Sunday, 29 November 2026', '1 Timothy 4:12 & Jeremiah 29:11', 'Youth, Calling & Bold Witness', 'https://www.youtube.com/embed/dQw4w9WgXcQ', 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', '/images/youth-fellowship.jpg', 'God calls believers of every age to make a difference and share the hope of Jesus right where they are.', 'An encouraging message for young people, parents, and elders alike on walking boldly in your God-given calling and shining Christ’s light across schools, homes, and workplaces.', '[{"id":"note-4-1","prefixText":"1. Set an example for believers in speech, conduct, love, faith, and ","blankAnswer":"purity","suffixText":" (1 Timothy 4:12)."}]'::jsonb, false)
on conflict (id) do nothing;

-- 4. Events (4 rows)
insert into public.events (id, title, category, date, day, month, year, time, location, summary, full_details, speaker_or_leader, capacity, rsvp_count, image, is_featured) values
  ('evt-1', 'Community Outreach Day', 'Outreach', 'Saturday, 05 July', '05', 'JUL', '2026', '10:00 AM - 2:00 PM', 'Church Grounds & Community', 'Join us as we serve our local community with food distribution and fellowship.', 'Join us as we serve our local community with food distribution, clothing drive, and fellowship. We''ll be providing meals to families in need and offering prayer and support to anyone who needs it.', 'Susan Mthembu & Outreach Ministry', 200, 68, '/images/community-fellowship.jpg', true),
  ('evt-2', 'Youth Group Fellowship Evening', 'Youth', 'Saturday, 12 July', '12', 'JUL', '2026', '6:00 PM - 8:00 PM', 'Youth Hall', 'An evening of games, worship, and connection for our young people.', 'An evening of games, worship, and connection for our young people ages 13-18. We''ll have refreshments, fellowship time, and a special message about living boldly for Christ.', 'Pastor Sarah Mitchell', 120, 45, '/images/youth-fellowship.jpg', false),
  ('evt-3', 'Prayer & Worship Night', 'Prayer & Intercession', 'Saturday, 19 July', '19', 'JUL', '2026', '7:00 PM - 9:00 PM', 'Main Sanctuary', 'A special evening dedicated to prayer, worship, and spiritual renewal.', 'A special evening dedicated to prayer, worship, and spiritual renewal. Come seeking God''s presence and join us as we pray for our church, community, and world.', 'Prophet Mfundo Masuku & Worship Team', 300, 112, '/images/worship-service.jpg', true),
  ('evt-4', 'Family Fun Day', 'Family', 'Saturday, 26 July', '26', 'JUL', '2026', '2:00 PM - 6:00 PM', 'Church Grounds', 'Bring the whole family for an afternoon of games, food, and fellowship.', 'Bring the whole family for an afternoon of games, food, and fellowship. We''ll have activities for all ages, including face painting, children''s games, and a shared braai dinner.', 'Pastor David Thompson & Hospitality Team', 250, 84, '/images/kids-ministry.jpg', false)
on conflict (id) do nothing;

-- 5. Staff & Leaders (4 rows)
insert into public.staff_members (id, name, role, department, image, email, phone, office_hours, summary, about, favorite_scripture, years_of_service, is_senior_pastor, sort_order) values
  ('stf-1', 'Prophet Mfundo Masuku', 'Prophet & Senior Pastor', 'Pastoral', '/images/tacsa-logo.png', 'pastor@hendrinachurch.org', '(+27) 79 222 5255', 'Monday–Thursday, 9:00 AM - 3:00 PM', 'Prophet Mfundo Masuku faithfully serves as the Senior Pastor of Hendrina Alliance Church with a powerful calling to ministry and a heart for the people of Hendrina.', 'Prophet Mfundo Masuku faithfully serves as the Senior Pastor of Hendrina Alliance Church. With a powerful calling to ministry and a heart for the people of Hendrina, he leads with wisdom, compassion, and a commitment to biblical truth. His prophetic gifting and pastoral care have helped shape our church into a thriving community of faith.

Under his leadership, our church has grown spiritually and numerically, reaching families throughout KwaZamokuhle and surrounding areas. Prophet Masuku''s vision is to see lives transformed by the power of God''s Word and to build a church that impacts the community with the love of Christ.', 'Jeremiah 29:11 — "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future."', 10, true, 0),
  ('stf-2', 'Pastor Sarah Mitchell', 'Associate Pastor / Youth Ministry', 'Youth', '/images/youth-fellowship.jpg', 'sarah@hendrinachurch.org', '(013) 205-1234', null, 'Pastor Sarah joined our team in 2018 and leads our youth ministry and young adult programs.', 'Pastor Sarah joined our team in 2018 and leads our youth ministry and young adult programs. She has a heart for reaching the next generation and helping young people discover their purpose in Christ.', '1 Timothy 4:12 — "Don’t let anyone look down on you because you are young, but set an example for the believers."', 8, false, 1),
  ('stf-3', 'Pastor David Thompson', 'Children''s Pastor', 'Kids', '/images/kids-ministry.jpg', 'children@hendrinachurch.org', '(013) 205-1234', null, 'Pastor David oversees all children''s ministries from nursery through elementary age.', 'Pastor David oversees all children''s ministries from nursery through elementary age. His creative approach to teaching and genuine love for kids makes him a favorite among our church families.', 'Proverbs 22:6 — "Start children off on the way they should go, and even when they are old they will not turn from it."', 6, false, 2),
  ('stf-4', 'Pastor Grace Williams', 'Women''s Ministry / Counseling', 'Women', '/images/community-fellowship.jpg', 'women@hendrinachurch.org', '(013) 205-1234', null, 'Pastor Grace leads our women''s ministry and provides biblical counseling services.', 'Pastor Grace leads our women''s ministry and provides biblical counseling services. She has a gift for encouragement and helps women grow in their faith through various programs and Bible studies.', 'Proverbs 31:25 — "She is clothed with strength and dignity; she can laugh at the days to come."', 7, false, 3)
on conflict (id) do nothing;

-- 6. 2027 Church Calendar Events (70 rows)
insert into public.calendar_2027_events (id, month, days, overflow_next_days, date_label, title, scope, notes) values
  ('c27-jan-1', 0, ARRAY[6]::integer[], null, '6', 'MINISTERS'' COUNCIL', 'district', null),
  ('c27-jan-2', 0, ARRAY[9]::integer[], null, '9', 'DCC & DISTRICT CONFERENCE', 'district', null),
  ('c27-jan-3', 0, ARRAY[10]::integer[], null, '10', 'NATIONAL PRAYER & FASTING DAY', 'national', null),
  ('c27-jan-4', 0, ARRAY[16]::integer[], null, '16', 'ROADSHOW', 'national', null),
  ('c27-jan-5', 0, ARRAY[30]::integer[], null, '30', 'LEADERSHIP WORKSHOP', 'district', null),
  ('c27-jan-l1', 0, ARRAY[3]::integer[], null, '3', 'Holy Communion Sunday', 'local', null),
  ('c27-jan-l2', 0, ARRAY[17]::integer[], null, '17', '2027 Vision & Prayer Launch', 'local', null),
  ('c27-feb-1', 1, ARRAY[12, 13, 14]::integer[], null, '12 - 14', 'SUNDAY SCHOOL SEMINAR', 'national', null),
  ('c27-feb-2', 1, ARRAY[27]::integer[], null, '27', 'PASSOVER PRELUDE', 'district', null),
  ('c27-feb-3', 1, ARRAY[28]::integer[], null, '28', 'OFFICE, PRAYER & OFFERING DAY', 'national', null),
  ('c27-feb-l1', 1, ARRAY[7]::integer[], null, '7', 'Holy Communion Sunday', 'local', null),
  ('c27-feb-l2', 1, ARRAY[20]::integer[], null, '20', 'Couples & Family Fellowship', 'local', null),
  ('c27-mar-1', 2, ARRAY[4]::integer[], null, '4', 'OVERSEERS'' MEETING', 'national', null),
  ('c27-mar-2', 2, ARRAY[13]::integer[], null, '13', 'PBC GRADUATION', 'national', null),
  ('c27-mar-3', 2, ARRAY[26, 27, 28]::integer[], null, '26 - 28', 'NATIONAL PASSOVER', 'national', null),
  ('c27-mar-l1', 2, ARRAY[7]::integer[], null, '7', 'Holy Communion Sunday', 'local', null),
  ('c27-mar-l2', 2, ARRAY[28]::integer[], null, '28', 'Easter Sunrise & Celebration', 'local', null),
  ('c27-apr-1', 3, ARRAY[3]::integer[], null, '3', 'S. SCHOOL & YOUTH PLANNING', 'district', null),
  ('c27-apr-2', 3, ARRAY[7]::integer[], null, '7', 'MINISTERS'' COUNCIL', 'district', null),
  ('c27-apr-3', 3, ARRAY[11]::integer[], null, '11', 'PBC PRAYER & OFFERING DAY', 'national', null),
  ('c27-apr-4', 3, ARRAY[24]::integer[], null, '24', 'DISTRICT LADIES CONVENTION', 'district', null),
  ('c27-apr-l1', 3, ARRAY[4]::integer[], null, '4', 'Holy Communion Sunday', 'local', null),
  ('c27-apr-l2', 3, ARRAY[17]::integer[], null, '17', 'KwaZamokuhle Community Outreach', 'local', null),
  ('c27-may-1', 4, ARRAY[1]::integer[], null, '1', 'MEN''S CONVENTION', 'district', null),
  ('c27-may-2', 4, ARRAY[14, 15, 16]::integer[], null, '14 - 16', 'MINISTERS'' WIVES CONVENTION', 'national', null),
  ('c27-may-l1', 4, ARRAY[2]::integer[], null, '2', 'Holy Communion Sunday', 'local', null),
  ('c27-may-l2', 4, ARRAY[9]::integer[], null, '9', 'Mother''s Day Thanksgiving', 'local', null),
  ('c27-jun-1', 5, ARRAY[5]::integer[], null, '5', 'DISTRICT PRAYER REVIVAL', 'district', null),
  ('c27-jun-2', 5, ARRAY[6, 13, 20]::integer[], null, '6, 13, 20', 'PULPIT EXCHANGE', 'district', null),
  ('c27-jun-3', 5, ARRAY[10]::integer[], null, '10', 'OVERSEERS'' MEETING', 'national', null),
  ('c27-jun-4', 5, ARRAY[16]::integer[], null, '16', 'YOUTH PULL TOGETHER', 'national', null),
  ('c27-jun-5', 5, ARRAY[19]::integer[], null, '19', 'GROUP A & B WORKSHOP', 'district', null),
  ('c27-jun-6', 5, ARRAY[26]::integer[], null, '26', 'BUSINESS SYMPOSIUM', 'national', null),
  ('c27-jun-7', 5, ARRAY[28, 29, 30]::integer[], ARRAY[1, 2]::integer[], '28 - 2', 'MINISTERS'' CONVENTION', 'national', null),
  ('c27-jun-l1', 5, ARRAY[6]::integer[], null, '6', 'Holy Communion Sunday', 'local', null),
  ('c27-jun-l2', 5, ARRAY[19]::integer[], null, '19', 'Winter Warmth Outreach Drive', 'local', null),
  ('c27-jul-1', 6, ARRAY[1, 2]::integer[], null, '28 - 2', 'MINISTERS'' CONVENTION', 'national', null),
  ('c27-jul-2', 6, ARRAY[3]::integer[], null, '3', 'YOUTH SPORTS DAY', 'district', null),
  ('c27-jul-3', 6, ARRAY[16, 17, 18]::integer[], null, '16 - 18', 'FEMALE MINISTERS'' OUTING', 'national', null),
  ('c27-jul-4', 6, ARRAY[24]::integer[], null, '24', 'LADIES'' CONVENTION', 'district', null),
  ('c27-jul-5', 6, ARRAY[31]::integer[], null, '31', 'SPECIAL CONFERENCE', 'national', null),
  ('c27-jul-l1', 6, ARRAY[4]::integer[], null, '4', 'Holy Communion Sunday', 'local', null),
  ('c27-jul-l2', 6, ARRAY[25]::integer[], null, '25', 'Mid-Year Revival & Baptism', 'local', null),
  ('c27-aug-1', 7, ARRAY[6, 7]::integer[], null, '6 - 7', 'NATIONAL MENS'' CONVENTION', 'national', null),
  ('c27-aug-2', 7, ARRAY[7]::integer[], null, '7', 'KWAMHLANGA LADIES CONVENTION', 'district', null),
  ('c27-aug-3', 7, ARRAY[13]::integer[], null, '13', 'MINISTERS'' COUNCIL', 'district', null),
  ('c27-aug-4', 7, ARRAY[27, 28, 29]::integer[], null, '27 - 29', 'SUNDAY SCHOOL CAMP', 'district', null),
  ('c27-aug-l1', 7, ARRAY[1]::integer[], null, '1', 'Holy Communion Sunday', 'local', null),
  ('c27-aug-l2', 7, ARRAY[15]::integer[], null, '15', 'Women''s & Youth Local Imbizo', 'local', null),
  ('c27-sep-1', 8, ARRAY[2]::integer[], null, '2', 'OVERSEERS'' MEETING', 'national', null),
  ('c27-sep-2', 8, ARRAY[15, 16]::integer[], null, '15 - 16', 'INDUCTION', 'national', null),
  ('c27-sep-3', 8, ARRAY[27, 28, 29, 30]::integer[], ARRAY[1]::integer[], '27 - 1', 'LADIES CONVENTION', 'national', null),
  ('c27-sep-l1', 8, ARRAY[5]::integer[], null, '5', 'Holy Communion Sunday', 'local', null),
  ('c27-sep-l2', 8, ARRAY[26]::integer[], null, '26', 'Heritage Family Sunday', 'local', null),
  ('c27-oct-1', 9, ARRAY[1]::integer[], null, '27 - 1', 'LADIES CONVENTION', 'national', null),
  ('c27-oct-2', 9, ARRAY[10]::integer[], null, '10', 'PBC PRAYER & OFFERING DAY', 'national', null),
  ('c27-oct-3', 9, ARRAY[24, 25, 26, 27]::integer[], null, '24 - 27', 'MINISTERS PRAYER RETREAT', 'district', null),
  ('c27-oct-4', 9, ARRAY[28]::integer[], null, '28', 'OVERSEERS'' MEETING', 'national', null),
  ('c27-oct-l1', 9, ARRAY[3]::integer[], null, '3', 'Holy Communion Sunday', 'local', null),
  ('c27-oct-l2', 9, ARRAY[17]::integer[], null, '17', 'Harvest & Missions Thanksgiving', 'local', null),
  ('c27-nov-1', 10, ARRAY[4, 5, 6, 7]::integer[], null, '4 - 7', 'SENIOR CITIZENS'' TOUR', 'national', null),
  ('c27-nov-2', 10, ARRAY[10]::integer[], null, '10', 'MINISTERS'' COUNCIL', 'district', null),
  ('c27-nov-3', 10, ARRAY[20]::integer[], null, '20', 'DCC & DISTRICT CONFERENCE', 'district', null),
  ('c27-nov-l1', 10, ARRAY[7]::integer[], null, '7', 'Holy Communion Sunday', 'local', null),
  ('c27-nov-l2', 10, ARRAY[21]::integer[], null, '21', 'Church Appreciation & Awards', 'local', null),
  ('c27-dec-1', 11, ARRAY[2, 3, 4]::integer[], null, '2 - 4', 'NATIONAL CONFERENCE', 'national', null),
  ('c27-dec-2', 11, ARRAY[10, 11, 12]::integer[], null, '10 - 12', 'SUMMER YOUTH CAMP', 'national', null),
  ('c27-dec-l1', 11, ARRAY[5]::integer[], null, '5', 'Holy Communion Sunday', 'local', null),
  ('c27-dec-l2', 11, ARRAY[24]::integer[], null, '24', 'Christmas Eve Candlelight Service', 'local', null),
  ('c27-dec-l3', 11, ARRAY[31]::integer[], null, '31', 'Watchnight Crossover Service', 'local', null)
on conflict (id) do nothing;

-- =============================================================================
-- 7. FIRST SUPER ADMIN BOOTSTRAP
-- After creating your church admin account in Supabase Dashboard:
--   Authentication -> Users -> Add user (enable Auto Confirm User)
-- Uncomment and run this SQL with your real church admin email & name:
--
-- insert into public.admin_profiles (id, email, name, role, title, status)
-- values (
--   'usr-owner',
--   'your-church-admin@gmail.com',
--   'Prophet Mfundo Masuku',
--   'super_admin',
--   'Senior Pastor / Super Admin',
--   'active'
-- )
-- on conflict (email) do nothing;
-- =============================================================================
