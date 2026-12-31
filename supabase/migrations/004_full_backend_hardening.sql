-- Hendrina Alliance Church - Full Backend Hardening Migration
-- 1. Adds is_read status + UPDATE policy on contact_messages
-- 2. Adds DELETE policy on prayer_requests
-- 3. Adds elders and ministry_leaders tables with RLS and initial rows

-- -----------------------------------------------------------------------------
-- 1. contact_messages: is_read column & UPDATE RLS policy
-- -----------------------------------------------------------------------------
alter table public.contact_messages
  add column if not exists is_read boolean not null default false;

drop policy if exists "contact_messages_admin_update" on public.contact_messages;
create policy "contact_messages_admin_update"
  on public.contact_messages for update
  using (public.has_admin_role(array['super_admin', 'pastor_editor', 'media_manager', 'ministry_leader']))
  with check (public.has_admin_role(array['super_admin', 'pastor_editor', 'media_manager', 'ministry_leader']));

-- -----------------------------------------------------------------------------
-- 2. prayer_requests: DELETE RLS policy (for spam / archived entries)
-- -----------------------------------------------------------------------------
drop policy if exists "prayer_requests_admin_delete" on public.prayer_requests;
create policy "prayer_requests_admin_delete"
  on public.prayer_requests for delete
  using (public.has_admin_role(array['super_admin', 'pastor_editor']));

-- -----------------------------------------------------------------------------
-- 3. elders table + RLS + initial rows
-- -----------------------------------------------------------------------------
create table if not exists public.elders (
  id text primary key,
  name text not null,
  title text not null,
  bio text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.elders enable row level security;

drop policy if exists "elders_public_select" on public.elders;
create policy "elders_public_select"
  on public.elders for select
  using (true);

drop policy if exists "elders_write_admin" on public.elders;
create policy "elders_write_admin"
  on public.elders for all
  using (public.has_admin_role(array['super_admin', 'pastor_editor']))
  with check (public.has_admin_role(array['super_admin', 'pastor_editor']));

insert into public.elders (id, name, title, bio, sort_order) values
  ('eld-1', 'Michael Roberts', 'Chairman of Elders', 'Michael has been serving as an elder for 8 years and brings wisdom from his experience in business and ministry.', 0),
  ('eld-2', 'Robert van der Merwe', 'Elder', 'Robert oversees our missions and outreach programs, with a heart for evangelism and community service.', 1),
  ('eld-3', 'James Nkomo', 'Elder', 'James provides leadership in our discipleship and small group ministries, helping people grow in their faith.', 2),
  ('eld-4', 'Peter Botha', 'Elder', 'Peter serves as our treasurer and oversees the church''s financial stewardship and administrative matters.', 3)
on conflict (id) do nothing;

-- -----------------------------------------------------------------------------
-- 4. ministry_leaders table + RLS + initial rows
-- -----------------------------------------------------------------------------
create table if not exists public.ministry_leaders (
  id text primary key,
  ministry text not null,
  leader text not null,
  description text not null default '',
  icon_name text not null default 'Users' check (icon_name in ('Music', 'Users', 'Layers', 'Heart', 'Sparkles', 'Handshake')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

alter table public.ministry_leaders enable row level security;

drop policy if exists "ministry_leaders_public_select" on public.ministry_leaders;
create policy "ministry_leaders_public_select"
  on public.ministry_leaders for select
  using (true);

drop policy if exists "ministry_leaders_write_admin" on public.ministry_leaders;
create policy "ministry_leaders_write_admin"
  on public.ministry_leaders for all
  using (public.has_admin_role(array['super_admin', 'pastor_editor']))
  with check (public.has_admin_role(array['super_admin', 'pastor_editor']));

insert into public.ministry_leaders (id, ministry, leader, description, icon_name, sort_order) values
  ('ml-1', 'Worship Ministry', 'Mark & Lisa Van Zyl', 'Our worship team leads us in meaningful worship through contemporary and traditional music, creating an atmosphere where hearts can connect with God.', 'Music', 0),
  ('ml-2', 'Outreach Ministry', 'Susan Mthembu', 'Our outreach team coordinates community service projects, food distribution, and evangelistic efforts to reach our neighbors with God''s love.', 'Users', 1),
  ('ml-3', 'Small Groups', 'Tom & Nancy Clarke', 'Our small group coordinators help facilitate home-based Bible studies and fellowship groups throughout the community.', 'Layers', 2),
  ('ml-4', 'Hospitality', 'Marie Steyn', 'Our hospitality team ensures visitors feel welcome and coordinates fellowship meals, coffee services, and special event catering.', 'Heart', 3),
  ('ml-5', 'Prayer Ministry', 'Elizabeth Dlamini', 'Our prayer warriors coordinate prayer chains, organize prayer meetings, and provide support through intercessory prayer.', 'Sparkles', 4),
  ('ml-6', 'Men''s Ministry', 'Paul Johnson', 'Our men''s ministry provides opportunities for fellowship, accountability, and service through monthly breakfasts and special events.', 'Handshake', 5)
on conflict (id) do nothing;
