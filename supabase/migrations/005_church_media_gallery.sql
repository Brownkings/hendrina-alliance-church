-- 005_church_media_gallery.sql
-- Integrates real Hendrina Alliance Church photography into media_assets and events.
-- Fully idempotent (safe to re-run).

INSERT INTO public.media_assets (id, title, url, category, target_slot, description, uploaded_at, size)
VALUES
  ('img-community', 'Mega Ladies Fellowship', '/images/community-fellowship.jpg', 'collage', 'Community Fellowship', 'Real Hendrina Alliance Church Mega Ladies gathered in our main sanctuary.', '2027-01-01', '4:3 JPG'),
  ('img-youth', 'Youth Holding "GREAT"', '/images/youth-fellowship.jpg', 'ministry', 'Youth Fellowship', 'Hendrina Alliance Church youth celebrating joyfully on the sanctuary stage.', '2027-01-01', '4:3 JPG'),
  ('img-kids', 'Children''s Church Outside Our Sanctuary', '/images/kids-ministry.jpg', 'ministry', 'Kids Ministry', 'Kids ministry gathered in front of the real Hendrina Alliance Church building.', '2027-01-01', '4:3 JPG'),
  ('img-mens-fellowship', 'Mega Men''s Fellowship', '/images/mens-fellowship.jpg', 'collage', NULL, 'Hendrina Alliance Church men gathered in suits inside the main sanctuary.', '2027-01-01', '3:2 JPG'),
  ('img-ladies-celebration', 'Ladies Special Day Celebration', '/images/ladies-celebration.jpg', 'event', 'Special Celebration', 'Colourful hats and floral celebration during Mega Ladies Special Day.', '2027-01-01', '4:3 JPG'),
  ('img-family-soccer', 'Family Fun Day Soccer Teams', '/images/family-fun-soccer.jpg', 'event', NULL, 'Friendly soccer match bringing families and youth together outdoors.', '2027-01-01', '4:3 JPG'),
  ('img-bokaap-trip', 'Bo-Kaap Trip in Red Vision Shirts', '/images/bokaap-vision-trip.jpg', 'collage', NULL, 'Church members wearing red Hendrina Alliance Vision shirts on fellowship trip.', '2027-01-01', '4:3 JPG'),
  ('img-civic-prayer', 'Civic & Community Prayer Gathering', '/images/civic-prayer.jpg', 'event', NULL, 'Standing together in prayer for leaders and families across Hendrina.', '2027-01-01', '4:3 JPG'),
  ('img-sack-race', 'Family Fun Day Sack Race', '/images/family-fun-sack-race.jpg', 'event', 'Church Picnic', 'Laughter and energy during the outdoor Family Fun Day sack race.', '2027-01-01', '3:4 JPG'),
  ('img-jumping-castle', 'Kids Jumping Castle Fun', '/images/kids-jumping-castle.jpg', 'ministry', NULL, 'Children enjoying the jumping castle at Hendrina Alliance Family Fun Day.', '2027-01-01', '3:4 JPG'),
  ('img-kids-thumbs-up', 'Smiling Next Generation', '/images/kids-thumbs-up.jpg', 'ministry', NULL, 'Two joyful boys giving a thumbs-up at church Family Fun Day.', '2027-01-01', '3:4 JPG'),
  ('img-health-outreach', 'Community Health Screening Outreach', '/images/health-outreach.jpg', 'ministry', NULL, 'Practical blood-pressure screening outreach serving our local neighbours.', '2027-01-01', '3:4 JPG'),
  ('img-family-fellowship', 'Outdoor Family Fellowship', '/images/family-fun-fellowship.jpg', 'collage', NULL, 'Generations smiling and connecting outdoors during Family Fun Day.', '2027-01-01', '3:4 JPG')
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  url = EXCLUDED.url,
  category = EXCLUDED.category,
  target_slot = EXCLUDED.target_slot,
  description = EXCLUDED.description,
  uploaded_at = EXCLUDED.uploaded_at,
  size = EXCLUDED.size;

-- Update default seed event photos where still using legacy placeholders
UPDATE public.events
SET image = '/images/health-outreach.jpg'
WHERE id = 'evt-1' AND image = '/images/community-fellowship.jpg';

UPDATE public.events
SET image = '/images/family-fun-soccer.jpg'
WHERE id = 'evt-4' AND image = '/images/kids-ministry.jpg';
