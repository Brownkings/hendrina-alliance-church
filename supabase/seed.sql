-- Hendrina Alliance Church - Idempotent Seed Data for Supabase
-- Generated from src/data/initialData.ts and src/data/calendar2027Data.ts
-- Safe to re-run: uses ON CONFLICT DO NOTHING on every insert.

-- 1. Site Settings
insert into public.site_settings (key, value) values
  ('feature_flags', '{"heroFormula":"formula-1","enableFillInTheBlankNotes":true,"enableOnlineGiving":true,"enableLiveStreamBanner":true,"enableEventRSVP":true,"enablePublicPrayerForm":true,"valuesDisplayMode":"grid","showAnnouncementBar":false,"announcementText":"Join us this Sunday at 9:00 AM & 11:00 AM for Worship at Hendrina Alliance Church!","announcementLinkText":"Plan Your Visit","announcementUrl":"#services","enableKidsCheckinHighlight":true,"enableMaintenanceBanner":false}'::jsonb),
  ('calendar_2027_settings', '{"year":2027,"theme":"Revival and Breaking Hard Grounds","scripture":"Shaping Your World Through the Word","npoReg":"NPO Reg: 145-380","districtName":"","churchName":"Hendrina Alliance Church"}'::jsonb)
on conflict (key) do nothing;

-- 2. Media Assets (19 rows)
insert into public.media_assets (id, title, url, category, target_slot, description, uploaded_at, size) values
  ('img-logo', 'TACSA Official Church Logo', '/images/tacsa-logo.png', 'general', 'Church Logo', 'Official Hendrina Alliance Church / TACSA cross and fourfold diamond emblem.', '2026-12-25', 'PNG (Official)'),
  ('img-vision', 'Vision Statement Poster (Vector)', '/images/vision-poster.svg', 'general', 'Vision Poster', 'Clean vector recreation: Follow Jesus • Find Freedom • Discover Purpose • Make a Difference and Share the same.', '2026-12-26', '600x600 SVG'),
  ('img-hero-1', 'Sunday Worship Community', '/images/hero-worship.jpg', 'hero', 'Hero Background', 'Hendrina Alliance Church sanctuary congregation gathered for worship.', '2026-12-27', '4:3 JPG'),
  ('img-community', 'Mega Ladies Fellowship', '/images/community-fellowship.jpg', 'collage', 'Community Fellowship', 'Real Hendrina Alliance Church Mega Ladies gathered in our main sanctuary.', '2027-01-01', '4:3 JPG'),
  ('img-geometric', 'Blue-to-Crimson Geometric Banner BG', '/images/geometric-bg.jpg', 'general', null, 'Low-poly blue-to-crimson geometric background for CTA banners.', '2026-12-25', 'Original JPG'),
  ('img-worship', 'Worship Service Team', '/images/worship-service.jpg', 'sermon', 'Worship Service', 'Worship team leading praise in a warm sanctuary atmosphere.', '2026-12-25', '16:9 JPG'),
  ('img-youth', 'Youth Holding "GREAT"', '/images/youth-fellowship.jpg', 'ministry', 'Youth Fellowship', 'Hendrina Alliance Church youth celebrating joyfully on the sanctuary stage.', '2027-01-01', '4:3 JPG'),
  ('img-prayer', 'Hands in Prayer & Open Bible', '/images/prayer-hands.jpg', 'general', 'Prayer Hands', 'Peaceful hands joined in prayer beside an open Bible in morning light.', '2026-12-25', '4:3 JPG'),
  ('img-kids', 'Children''s Church Outside Our Sanctuary', '/images/kids-ministry.jpg', 'ministry', 'Kids Ministry', 'Kids ministry gathered in front of the real Hendrina Alliance Church building.', '2027-01-01', '4:3 JPG'),
  ('img-mens-fellowship', 'Mega Men''s Fellowship', '/images/mens-fellowship.jpg', 'collage', null, 'Hendrina Alliance Church men gathered in suits inside the main sanctuary.', '2027-01-01', '3:2 JPG'),
  ('img-ladies-celebration', 'Ladies Special Day Celebration', '/images/ladies-celebration.jpg', 'event', 'Special Celebration', 'Colourful hats and floral celebration during Mega Ladies Special Day.', '2027-01-01', '4:3 JPG'),
  ('img-family-soccer', 'Family Fun Day Soccer Teams', '/images/family-fun-soccer.jpg', 'event', null, 'Friendly soccer match bringing families and youth together outdoors.', '2027-01-01', '4:3 JPG'),
  ('img-bokaap-trip', 'Bo-Kaap Trip in Red Vision Shirts', '/images/bokaap-vision-trip.jpg', 'collage', null, 'Church members wearing red Hendrina Alliance Vision shirts on fellowship trip.', '2027-01-01', '4:3 JPG'),
  ('img-civic-prayer', 'Civic & Community Prayer Gathering', '/images/civic-prayer.jpg', 'event', null, 'Standing together in prayer for leaders and families across Hendrina.', '2027-01-01', '4:3 JPG'),
  ('img-sack-race', 'Family Fun Day Sack Race', '/images/family-fun-sack-race.jpg', 'event', 'Church Picnic', 'Laughter and energy during the outdoor Family Fun Day sack race.', '2027-01-01', '3:4 JPG'),
  ('img-jumping-castle', 'Kids Jumping Castle Fun', '/images/kids-jumping-castle.jpg', 'ministry', null, 'Children enjoying the jumping castle at Hendrina Alliance Family Fun Day.', '2027-01-01', '3:4 JPG'),
  ('img-kids-thumbs-up', 'Smiling Next Generation', '/images/kids-thumbs-up.jpg', 'ministry', null, 'Two joyful boys giving a thumbs-up at church Family Fun Day.', '2027-01-01', '3:4 JPG'),
  ('img-health-outreach', 'Community Health Screening Outreach', '/images/health-outreach.jpg', 'ministry', null, 'Practical blood-pressure screening outreach serving our local neighbours.', '2027-01-01', '3:4 JPG'),
  ('img-family-fellowship', 'Outdoor Family Fellowship', '/images/family-fun-fellowship.jpg', 'collage', null, 'Generations smiling and connecting outdoors during Family Fun Day.', '2027-01-01', '3:4 JPG')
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
  ('evt-1', 'Community Outreach Day', 'Outreach', 'Saturday, 05 July', '05', 'JUL', '2026', '10:00 AM - 2:00 PM', 'Church Grounds & Community', 'Join us as we serve our local community with food distribution and fellowship.', 'Join us as we serve our local community with food distribution, clothing drive, and fellowship. We''ll be providing meals to families in need and offering prayer and support to anyone who needs it.', 'Susan Mthembu & Outreach Ministry', 200, 68, '/images/health-outreach.jpg', true),
  ('evt-2', 'Youth Group Fellowship Evening', 'Youth', 'Saturday, 12 July', '12', 'JUL', '2026', '6:00 PM - 8:00 PM', 'Youth Hall', 'An evening of games, worship, and connection for our young people.', 'An evening of games, worship, and connection for our young people ages 13-18. We''ll have refreshments, fellowship time, and a special message about living boldly for Christ.', 'Pastor Sarah Mitchell', 120, 45, '/images/youth-fellowship.jpg', false),
  ('evt-3', 'Prayer & Worship Night', 'Prayer & Intercession', 'Saturday, 19 July', '19', 'JUL', '2026', '7:00 PM - 9:00 PM', 'Main Sanctuary', 'A special evening dedicated to prayer, worship, and spiritual renewal.', 'A special evening dedicated to prayer, worship, and spiritual renewal. Come seeking God''s presence and join us as we pray for our church, community, and world.', 'Prophet Mfundo Masuku & Worship Team', 300, 112, '/images/worship-service.jpg', true),
  ('evt-4', 'Family Fun Day', 'Family', 'Saturday, 26 July', '26', 'JUL', '2026', '2:00 PM - 6:00 PM', 'Church Grounds', 'Bring the whole family for an afternoon of games, food, and fellowship.', 'Bring the whole family for an afternoon of games, food, and fellowship. We''ll have activities for all ages, including face painting, children''s games, and a shared braai dinner.', 'Pastor David Thompson & Hospitality Team', 250, 84, '/images/family-fun-soccer.jpg', false)
on conflict (id) do nothing;

-- 5. Staff & Leaders (4 rows)
insert into public.staff_members (id, name, role, department, image, email, phone, office_hours, summary, about, favorite_scripture, years_of_service, is_senior_pastor, sort_order) values
  ('stf-1', 'Prophet Mfundo Masuku', 'Prophet & Senior Pastor', 'Pastoral', '/images/tacsa-logo.png', 'pastor@hendrinachurch.org', '(+27) 79 222 5255', 'Monday–Thursday, 9:00 AM - 3:00 PM', 'Prophet Mfundo Masuku faithfully serves as the Senior Pastor of Hendrina Alliance Church with a powerful calling to ministry and a heart for the people of Hendrina.', 'Prophet Mfundo Masuku faithfully serves as the Senior Pastor of Hendrina Alliance Church. With a powerful calling to ministry and a heart for the people of Hendrina, he leads with wisdom, compassion, and a commitment to biblical truth. His prophetic gifting and pastoral care have helped shape our church into a thriving community of faith.

Under his leadership, our church has grown spiritually and numerically, reaching families throughout KwaZamokuhle and surrounding areas. Prophet Masuku''s vision is to see lives transformed by the power of God''s Word and to build a church that impacts the community with the love of Christ.', 'Jeremiah 29:11 — "For I know the plans I have for you, declares the Lord, plans to prosper you and not to harm you, plans to give you hope and a future."', 10, true, 0),
  ('stf-2', 'Pastor Sarah Mitchell', 'Associate Pastor / Youth Ministry', 'Youth', '/images/youth-fellowship.jpg', 'sarah@hendrinachurch.org', '(013) 205-1234', null, 'Pastor Sarah joined our team in 2018 and leads our youth ministry and young adult programs.', 'Pastor Sarah joined our team in 2018 and leads our youth ministry and young adult programs. She has a heart for reaching the next generation and helping young people discover their purpose in Christ.', '1 Timothy 4:12 — "Don’t let anyone look down on you because you are young, but set an example for the believers."', 8, false, 1),
  ('stf-3', 'Pastor David Thompson', 'Children''s Pastor', 'Kids', '/images/kids-ministry.jpg', 'children@hendrinachurch.org', '(013) 205-1234', null, 'Pastor David oversees all children''s ministries from nursery through elementary age.', 'Pastor David oversees all children''s ministries from nursery through elementary age. His creative approach to teaching and genuine love for kids makes him a favorite among our church families.', 'Proverbs 22:6 — "Start children off on the way they should go, and even when they are old they will not turn from it."', 6, false, 2),
  ('stf-4', 'Pastor Grace Williams', 'Women''s Ministry / Counseling', 'Women', '/images/community-fellowship.jpg', 'women@hendrinachurch.org', '(013) 205-1234', null, 'Pastor Grace leads our women''s ministry and provides biblical counseling services.', 'Pastor Grace leads our women''s ministry and provides biblical counseling services. She has a gift for encouragement and helps women grow in their faith through various programs and Bible studies.', 'Proverbs 31:25 — "She is clothed with strength and dignity; she can laugh at the days to come."', 7, false, 3)
on conflict (id) do nothing;

-- 6. Elders (4 rows)
insert into public.elders (id, name, title, bio, sort_order) values
  ('eld-1', 'Michael Roberts', 'Chairman of Elders', 'Michael has been serving as an elder for 8 years and brings wisdom from his experience in business and ministry.', 0),
  ('eld-2', 'Robert van der Merwe', 'Elder', 'Robert oversees our missions and outreach programs, with a heart for evangelism and community service.', 1),
  ('eld-3', 'James Nkomo', 'Elder', 'James provides leadership in our discipleship and small group ministries, helping people grow in their faith.', 2),
  ('eld-4', 'Peter Botha', 'Elder', 'Peter serves as our treasurer and oversees the church''s financial stewardship and administrative matters.', 3)
on conflict (id) do nothing;

-- 7. Ministry Leaders (6 rows)
insert into public.ministry_leaders (id, ministry, leader, description, icon_name, sort_order) values
  ('ml-1', 'Worship Ministry', 'Mark & Lisa Van Zyl', 'Our worship team leads us in meaningful worship through contemporary and traditional music, creating an atmosphere where hearts can connect with God.', 'Music', 0),
  ('ml-2', 'Outreach Ministry', 'Susan Mthembu', 'Our outreach team coordinates community service projects, food distribution, and evangelistic efforts to reach our neighbors with God''s love.', 'Users', 1),
  ('ml-3', 'Small Groups', 'Tom & Nancy Clarke', 'Our small group coordinators help facilitate home-based Bible studies and fellowship groups throughout the community.', 'Layers', 2),
  ('ml-4', 'Hospitality', 'Marie Steyn', 'Our hospitality team ensures visitors feel welcome and coordinates fellowship meals, coffee services, and special event catering.', 'Heart', 3),
  ('ml-5', 'Prayer Ministry', 'Elizabeth Dlamini', 'Our prayer warriors coordinate prayer chains, organize prayer meetings, and provide support through intercessory prayer.', 'Sparkles', 4),
  ('ml-6', 'Men''s Ministry', 'Paul Johnson', 'Our men''s ministry provides opportunities for fellowship, accountability, and service through monthly breakfasts and special events.', 'Handshake', 5)
on conflict (id) do nothing;

-- 8. 2027 Church Calendar Events (44 rows)
insert into public.calendar_2027_events (id, month, days, overflow_next_days, date_label, title, scope, notes) values
  ('c27-jan-l1', 0, ARRAY[11, 12, 13, 14, 15]::integer[], null, '11 - 15', 'Fasting and Prayer Revival', 'local', null),
  ('c27-jan-l2', 0, ARRAY[26]::integer[], null, '26', 'Deaconate & In-house Pastors Empowerment', 'local', null),
  ('c27-jan-l3', 0, ARRAY[29]::integer[], null, '29', 'Half Night Prayer Service', 'local', null),
  ('c27-feb-d1', 1, ARRAY[27]::integer[], null, '27', 'PASSOVER PRELUDE', 'district', 'Provisional ECD 2027 date — date TBC'),
  ('c27-feb-l1', 1, ARRAY[6]::integer[], null, '6', 'Local Ministers Workshop', 'local', null),
  ('c27-feb-l2', 1, ARRAY[7]::integer[], null, '7', 'Kids Church Re-opens', 'local', null),
  ('c27-feb-l3', 1, ARRAY[10]::integer[], null, '10', 'Pastor Mathapelo''s Birthday', 'local', null),
  ('c27-feb-l4', 1, ARRAY[13]::integer[], null, '13', 'Mega Youth Fellowship Re-opens', 'local', null),
  ('c27-feb-l5', 1, ARRAY[20]::integer[], null, '20', 'Mega Ladies Fellowship Re-opens', 'local', null),
  ('c27-feb-l6', 1, ARRAY[21]::integer[], null, '21', 'Mega Men''s Fellowship Re-opens', 'local', null),
  ('c27-feb-l7', 1, ARRAY[22]::integer[], null, '22', 'Deaconate & In-house Pastors Empowerment', 'local', null),
  ('c27-mar-n1', 2, ARRAY[26, 27, 28]::integer[], null, '26 - 28', 'NATIONAL PASSOVER', 'national', null),
  ('c27-mar-l1', 2, ARRAY[13]::integer[], null, '13', 'Pensioners Breakfast Prayer', 'local', null),
  ('c27-mar-l2', 2, ARRAY[20]::integer[], null, '20', 'Mega Ladies Fellowship', 'local', null),
  ('c27-mar-l3', 2, ARRAY[21]::integer[], null, '21', 'Mega Men''s Fellowship', 'local', null),
  ('c27-mar-l4', 2, ARRAY[21]::integer[], null, '21', 'Mega Youth Fellowship', 'local', null),
  ('c27-mar-l5', 2, ARRAY[23]::integer[], null, '23', 'Deaconate & In-house Pastors Empowerment', 'local', null),
  ('c27-mar-l6', 2, ARRAY[24]::integer[], null, '24', 'Holy Communion Service', 'local', null),
  ('c27-apr-d1', 3, ARRAY[24]::integer[], null, '24', 'DISTRICT LADIES CONVENTION', 'district', 'Provisional ECD 2027 date — date TBC'),
  ('c27-apr-l1', 3, ARRAY[10]::integer[], null, '10', 'Mega Ladies Outreach', 'local', null),
  ('c27-apr-l2', 3, ARRAY[17]::integer[], null, '17', 'Mega Business Expo ''27', 'local', null),
  ('c27-apr-l3', 3, ARRAY[25]::integer[], null, '25', 'Welcoming New Members & Child Dedication', 'local', null),
  ('c27-apr-l4', 3, ARRAY[27]::integer[], null, '27', 'Deaconate & In-house Pastors Empowerment', 'local', null),
  ('c27-apr-l5', 3, ARRAY[28]::integer[], null, '28', 'Holy Communion Service', 'local', null),
  ('c27-may-d1', 4, ARRAY[1]::integer[], null, '1', 'DISTRICT MEN''S CONVENTION', 'district', 'Provisional ECD 2027 date — date TBC'),
  ('c27-may-l1', 4, ARRAY[2]::integer[], null, '2', 'Mega Family Fun Day', 'local', 'Confirm 1 May vs 2 May in Admin if needed'),
  ('c27-may-l2', 4, ARRAY[9]::integer[], null, '9', 'Mother''s Day Special Service', 'local', null),
  ('c27-may-l3', 4, ARRAY[28]::integer[], null, '28', 'Mega Ladies Prayer Service', 'local', null),
  ('c27-may-l4', 4, ARRAY[29]::integer[], null, '29', 'Mega Youth Service with Prophet', 'local', null),
  ('c27-jun-n1', 5, ARRAY[16]::integer[], null, '16', 'YOUTH PULL TOGETHER', 'national', null),
  ('c27-jun-l1', 5, ARRAY[6]::integer[], null, '6', 'Deaconate & In-house Pastors Empowerment', 'local', null),
  ('c27-jun-l2', 5, ARRAY[12]::integer[], null, '12', 'Local Ministers Workshop', 'local', null),
  ('c27-jun-l3', 5, ARRAY[20]::integer[], null, '20', 'Prophet''s 50th Birthday', 'local', null),
  ('c27-jul-l1', 6, ARRAY[16, 17, 18]::integer[], null, '16 - 18', 'Mega Men''s Prayer Camp', 'local', null),
  ('c27-aug-n1', 7, ARRAY[6, 7]::integer[], null, '6 - 7', 'NATIONAL MEN''S CONVENTION', 'national', null),
  ('c27-aug-d1', 7, ARRAY[27, 28, 29]::integer[], null, '27 - 29', 'SUNDAY SCHOOL CAMP', 'district', 'Provisional ECD 2027 date — date TBC'),
  ('c27-aug-l1', 7, ARRAY[9]::integer[], null, '9', 'Mega Ladies Special Day', 'local', null),
  ('c27-sep-n1', 8, ARRAY[27, 28, 29, 30]::integer[], ARRAY[1]::integer[], '27 - 1', 'NATIONAL LADIES CONVENTION', 'national', null),
  ('c27-sep-l1', 8, ARRAY[10, 11, 12]::integer[], null, '10 - 12', 'Itende Lama 2K', 'local', null),
  ('c27-oct-n1', 9, ARRAY[1]::integer[], null, '27 - 1', 'NATIONAL LADIES CONVENTION', 'national', null),
  ('c27-nov-n1', 10, ARRAY[4, 5, 6, 7]::integer[], null, '4 - 7', 'NATIONAL SENIOR CITIZENS'' TOUR', 'national', null),
  ('c27-nov-l1', 10, ARRAY[17, 18, 19, 20]::integer[], null, '17 - 20', 'Power House 27', 'local', null),
  ('c27-nov-l2', 10, ARRAY[21]::integer[], null, '21', 'Thanksgiving / Prophet''s Appreciation Day', 'local', null),
  ('c27-dec-n1', 11, ARRAY[10, 11, 12]::integer[], null, '10 - 12', 'SUMMER YOUTH CAMP', 'national', null)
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
