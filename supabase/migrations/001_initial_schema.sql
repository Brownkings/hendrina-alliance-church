-- Hendrina Alliance Church - Initial Supabase Schema & RLS Policies
-- Run this migration first in the Supabase SQL Editor, followed by supabase/seed.sql.

-- =============================================================================
-- 1. TABLES
-- =============================================================================

create table if not exists public.admin_profiles (
  id text primary key,
  auth_user_id uuid unique references auth.users(id) on delete set null,
  email text unique not null,
  name text not null,
  role text not null check (role in ('super_admin', 'pastor_editor', 'media_manager', 'ministry_leader')),
  title text not null default 'Church Leader',
  avatar text not null default '/images/tacsa-logo.png',
  status text not null default 'active' check (status in ('active', 'suspended')),
  last_login timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.media_assets (
  id text primary key,
  title text not null,
  url text not null,
  category text not null,
  target_slot text,
  description text,
  uploaded_at text not null,
  size text,
  created_at timestamptz not null default now()
);

create table if not exists public.sermons (
  id text primary key,
  title text not null,
  series text not null,
  speaker text not null,
  speaker_role text not null,
  date text not null,
  scripture text not null,
  topic text not null,
  video_url text not null default '',
  audio_url text not null default '',
  thumbnail text not null default '/images/worship-service.jpg',
  summary text not null default '',
  full_description text not null default '',
  fill_in_the_blank_notes jsonb not null default '[]'::jsonb,
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id text primary key,
  title text not null,
  category text not null,
  date text not null,
  day text,
  month text,
  year text,
  time text not null,
  location text not null,
  summary text not null default '',
  full_details text not null default '',
  speaker_or_leader text not null default '',
  capacity integer,
  rsvp_count integer not null default 0,
  image text not null default '/images/community-fellowship.jpg',
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.staff_members (
  id text primary key,
  name text not null,
  role text not null,
  department text not null,
  image text not null default '/images/tacsa-logo.png',
  email text not null default '',
  phone text not null default '',
  office_hours text,
  summary text not null default '',
  about text not null default '',
  favorite_scripture text not null default '',
  years_of_service integer not null default 1,
  is_senior_pastor boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.calendar_2027_events (
  id text primary key,
  month integer not null check (month >= 0 and month <= 11),
  days integer[] not null default '{}',
  overflow_next_days integer[],
  date_label text not null,
  title text not null,
  scope text not null check (scope in ('district', 'national', 'local')),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.prayer_requests (
  id text primary key,
  requester_name text not null,
  email text,
  phone text,
  request_text text not null,
  category text not null,
  is_confidential boolean not null default true,
  status text not null default 'new' check (status in ('new', 'praying', 'answered')),
  submitted_at text not null,
  pastor_notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id text primary key,
  first_name text not null,
  last_name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  newsletter boolean not null default false,
  submitted_at text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id text primary key,
  timestamp text not null,
  user_id text not null,
  user_name text not null,
  user_role text not null,
  action text not null,
  details text not null,
  created_at timestamptz not null default now()
);

-- =============================================================================
-- 2. INDEXES
-- =============================================================================

create index if not exists idx_media_assets_target_slot on public.media_assets (target_slot);
create index if not exists idx_calendar_2027_events_month on public.calendar_2027_events (month);
create index if not exists idx_prayer_requests_status on public.prayer_requests (status);
create index if not exists idx_contact_messages_created_at on public.contact_messages (created_at desc);
create index if not exists idx_audit_logs_created_at on public.audit_logs (created_at desc);

-- =============================================================================
-- 3. SECURITY DEFINER HELPERS & RPCs
-- =============================================================================

create or replace function public.current_admin_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select ap.role
  from public.admin_profiles ap
  where ap.auth_user_id = auth.uid()
    and ap.status = 'active'
  limit 1;
$$;

create or replace function public.has_admin_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(public.current_admin_role() = any(allowed_roles), false);
$$;

create or replace function public.claim_admin_profile()
returns setof public.admin_profiles
language plpgsql
security definer
set search_path = public
as $$
declare
  v_uid uuid := auth.uid();
  v_email text := lower(coalesce(auth.jwt() ->> 'email', ''));
begin
  if v_uid is null or v_email = '' then
    return;
  end if;

  update public.admin_profiles
  set auth_user_id = v_uid,
      last_login = now()
  where lower(email) = v_email
    and (auth_user_id is null or auth_user_id = v_uid);

  return query
  select *
  from public.admin_profiles
  where auth_user_id = v_uid
  limit 1;
end;
$$;

create or replace function public.increment_event_rsvp(p_event_id text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  v_new_count integer;
begin
  update public.events
  set rsvp_count = coalesce(rsvp_count, 0) + 1
  where id = p_event_id
  returning rsvp_count into v_new_count;

  return v_new_count;
end;
$$;

revoke all on function public.current_admin_role() from public;
grant execute on function public.current_admin_role() to authenticated, anon;

revoke all on function public.has_admin_role(text[]) from public;
grant execute on function public.has_admin_role(text[]) to authenticated, anon;

revoke all on function public.claim_admin_profile() from public;
grant execute on function public.claim_admin_profile() to authenticated;

revoke all on function public.increment_event_rsvp(text) from public;
grant execute on function public.increment_event_rsvp(text) to anon, authenticated;

-- =============================================================================
-- 4. ROW LEVEL SECURITY (RLS)
-- =============================================================================

alter table public.admin_profiles enable row level security;
alter table public.site_settings enable row level security;
alter table public.media_assets enable row level security;
alter table public.sermons enable row level security;
alter table public.events enable row level security;
alter table public.staff_members enable row level security;
alter table public.calendar_2027_events enable row level security;
alter table public.prayer_requests enable row level security;
alter table public.contact_messages enable row level security;
alter table public.audit_logs enable row level security;

-- admin_profiles
drop policy if exists "admin_profiles_select_own_or_super" on public.admin_profiles;
create policy "admin_profiles_select_own_or_super"
  on public.admin_profiles for select
  using (auth_user_id = auth.uid() or public.has_admin_role(array['super_admin']));

drop policy if exists "admin_profiles_insert_super" on public.admin_profiles;
create policy "admin_profiles_insert_super"
  on public.admin_profiles for insert
  with check (public.has_admin_role(array['super_admin']));

drop policy if exists "admin_profiles_update_super" on public.admin_profiles;
create policy "admin_profiles_update_super"
  on public.admin_profiles for update
  using (public.has_admin_role(array['super_admin']))
  with check (public.has_admin_role(array['super_admin']));

drop policy if exists "admin_profiles_delete_super" on public.admin_profiles;
create policy "admin_profiles_delete_super"
  on public.admin_profiles for delete
  using (public.has_admin_role(array['super_admin']));

-- site_settings (public read; super_admin writes all, pastor/ministry_leader can edit calendar_2027_settings)
drop policy if exists "site_settings_public_select" on public.site_settings;
create policy "site_settings_public_select"
  on public.site_settings for select
  using (true);

drop policy if exists "site_settings_write_super_or_calendar" on public.site_settings;
create policy "site_settings_write_super_or_calendar"
  on public.site_settings for insert
  with check (
    public.has_admin_role(array['super_admin'])
    or (key = 'calendar_2027_settings' and public.has_admin_role(array['pastor_editor', 'ministry_leader']))
  );

drop policy if exists "site_settings_update_super_or_calendar" on public.site_settings;
create policy "site_settings_update_super_or_calendar"
  on public.site_settings for update
  using (
    public.has_admin_role(array['super_admin'])
    or (key = 'calendar_2027_settings' and public.has_admin_role(array['pastor_editor', 'ministry_leader']))
  )
  with check (
    public.has_admin_role(array['super_admin'])
    or (key = 'calendar_2027_settings' and public.has_admin_role(array['pastor_editor', 'ministry_leader']))
  );

drop policy if exists "site_settings_delete_super" on public.site_settings;
create policy "site_settings_delete_super"
  on public.site_settings for delete
  using (public.has_admin_role(array['super_admin']));

-- media_assets (public read; super_admin & media_manager write)
drop policy if exists "media_assets_public_select" on public.media_assets;
create policy "media_assets_public_select"
  on public.media_assets for select
  using (true);

drop policy if exists "media_assets_write_admin" on public.media_assets;
create policy "media_assets_write_admin"
  on public.media_assets for all
  using (public.has_admin_role(array['super_admin', 'media_manager']))
  with check (public.has_admin_role(array['super_admin', 'media_manager']));

-- sermons (public read; super_admin & pastor_editor write)
drop policy if exists "sermons_public_select" on public.sermons;
create policy "sermons_public_select"
  on public.sermons for select
  using (true);

drop policy if exists "sermons_write_admin" on public.sermons;
create policy "sermons_write_admin"
  on public.sermons for all
  using (public.has_admin_role(array['super_admin', 'pastor_editor']))
  with check (public.has_admin_role(array['super_admin', 'pastor_editor']));

-- events (public read; super_admin, pastor_editor, ministry_leader write)
drop policy if exists "events_public_select" on public.events;
create policy "events_public_select"
  on public.events for select
  using (true);

drop policy if exists "events_write_admin" on public.events;
create policy "events_write_admin"
  on public.events for all
  using (public.has_admin_role(array['super_admin', 'pastor_editor', 'ministry_leader']))
  with check (public.has_admin_role(array['super_admin', 'pastor_editor', 'ministry_leader']));

-- calendar_2027_events (public read; super_admin, pastor_editor, ministry_leader write)
drop policy if exists "calendar_2027_events_public_select" on public.calendar_2027_events;
create policy "calendar_2027_events_public_select"
  on public.calendar_2027_events for select
  using (true);

drop policy if exists "calendar_2027_events_write_admin" on public.calendar_2027_events;
create policy "calendar_2027_events_write_admin"
  on public.calendar_2027_events for all
  using (public.has_admin_role(array['super_admin', 'pastor_editor', 'ministry_leader']))
  with check (public.has_admin_role(array['super_admin', 'pastor_editor', 'ministry_leader']));

-- staff_members (public read; super_admin & pastor_editor write)
drop policy if exists "staff_members_public_select" on public.staff_members;
create policy "staff_members_public_select"
  on public.staff_members for select
  using (true);

drop policy if exists "staff_members_write_admin" on public.staff_members;
create policy "staff_members_write_admin"
  on public.staff_members for all
  using (public.has_admin_role(array['super_admin', 'pastor_editor']))
  with check (public.has_admin_role(array['super_admin', 'pastor_editor']));

-- prayer_requests (public insert ONLY; super_admin & pastor_editor select/update)
drop policy if exists "prayer_requests_public_insert" on public.prayer_requests;
create policy "prayer_requests_public_insert"
  on public.prayer_requests for insert
  with check (true);

drop policy if exists "prayer_requests_admin_select" on public.prayer_requests;
create policy "prayer_requests_admin_select"
  on public.prayer_requests for select
  using (public.has_admin_role(array['super_admin', 'pastor_editor']));

drop policy if exists "prayer_requests_admin_update" on public.prayer_requests;
create policy "prayer_requests_admin_update"
  on public.prayer_requests for update
  using (public.has_admin_role(array['super_admin', 'pastor_editor']))
  with check (public.has_admin_role(array['super_admin', 'pastor_editor']));

-- contact_messages (public insert ONLY; any active admin select/delete)
drop policy if exists "contact_messages_public_insert" on public.contact_messages;
create policy "contact_messages_public_insert"
  on public.contact_messages for insert
  with check (true);

drop policy if exists "contact_messages_admin_select" on public.contact_messages;
create policy "contact_messages_admin_select"
  on public.contact_messages for select
  using (public.has_admin_role(array['super_admin', 'pastor_editor', 'media_manager', 'ministry_leader']));

drop policy if exists "contact_messages_admin_delete" on public.contact_messages;
create policy "contact_messages_admin_delete"
  on public.contact_messages for delete
  using (public.has_admin_role(array['super_admin', 'pastor_editor', 'media_manager', 'ministry_leader']));

-- audit_logs (admin read for permitted roles; any active admin insert)
drop policy if exists "audit_logs_admin_select" on public.audit_logs;
create policy "audit_logs_admin_select"
  on public.audit_logs for select
  using (public.has_admin_role(array['super_admin', 'pastor_editor', 'media_manager']));

drop policy if exists "audit_logs_admin_insert" on public.audit_logs;
create policy "audit_logs_admin_insert"
  on public.audit_logs for insert
  with check (public.has_admin_role(array['super_admin', 'pastor_editor', 'media_manager', 'ministry_leader']));

-- =============================================================================
-- 5. STORAGE BUCKET & POLICIES
-- =============================================================================

insert into storage.buckets (id, name, public)
values ('church-media', 'church-media', true)
on conflict (id) do nothing;

drop policy if exists "church_media_public_read" on storage.objects;
create policy "church_media_public_read"
  on storage.objects for select
  using (bucket_id = 'church-media');

drop policy if exists "church_media_admin_insert" on storage.objects;
create policy "church_media_admin_insert"
  on storage.objects for insert
  with check (
    bucket_id = 'church-media'
    and public.has_admin_role(array['super_admin', 'media_manager', 'pastor_editor'])
  );

drop policy if exists "church_media_admin_update" on storage.objects;
create policy "church_media_admin_update"
  on storage.objects for update
  using (
    bucket_id = 'church-media'
    and public.has_admin_role(array['super_admin', 'media_manager', 'pastor_editor'])
  )
  with check (
    bucket_id = 'church-media'
    and public.has_admin_role(array['super_admin', 'media_manager', 'pastor_editor'])
  );

drop policy if exists "church_media_admin_delete" on storage.objects;
create policy "church_media_admin_delete"
  on storage.objects for delete
  using (
    bucket_id = 'church-media'
    and public.has_admin_role(array['super_admin', 'media_manager', 'pastor_editor'])
  );
