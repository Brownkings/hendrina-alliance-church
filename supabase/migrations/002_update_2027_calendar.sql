-- Hendrina Alliance Church - Update 2027 Calendar Events
-- Aligns with voice note color coding & curated events:
--   Local Church (Blue): 33 handwritten Hendrina Alliance Church events
--   National (Red): 6 major TACSA events (7 month entries)
--   District (Green): 4 District events (Passover Prelude, Ladies, Mens, Sunday School Camp)

begin;
delete from public.calendar_2027_events;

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
commit;
