import { supabase } from './supabase';
import {
  User,
  Role,
  FeatureFlags,
  ImageAsset,
  Sermon,
  FillBlankItem,
  ChurchEvent,
  StaffMember,
  Elder,
  MinistryLeaderItem,
  PrayerRequest,
  ContactMessage,
  AuditLog,
  Calendar2027Event,
  Calendar2027Settings
} from '../types';

// =============================================================================
// DB ROW TYPES
// =============================================================================

interface AdminProfileRow {
  id: string;
  auth_user_id: string | null;
  email: string;
  name: string;
  role: Role;
  title: string;
  avatar: string;
  status: 'active' | 'suspended';
  last_login: string | null;
}

interface SiteSettingRow {
  key: string;
  value: unknown;
}

interface MediaAssetRow {
  id: string;
  title: string;
  url: string;
  category: ImageAsset['category'];
  target_slot: string | null;
  description: string | null;
  uploaded_at: string;
  size: string | null;
}

interface SermonRow {
  id: string;
  title: string;
  series: string;
  speaker: string;
  speaker_role: string;
  date: string;
  scripture: string;
  topic: string;
  video_url: string;
  audio_url: string;
  thumbnail: string;
  summary: string;
  full_description: string;
  fill_in_the_blank_notes: FillBlankItem[] | null;
  is_featured: boolean;
}

interface EventRow {
  id: string;
  title: string;
  category: ChurchEvent['category'];
  date: string;
  day: string | null;
  month: string | null;
  year: string | null;
  time: string;
  location: string;
  summary: string;
  full_details: string;
  speaker_or_leader: string;
  capacity: number | null;
  rsvp_count: number;
  image: string;
  is_featured: boolean;
}

interface StaffRow {
  id: string;
  name: string;
  role: string;
  department: StaffMember['department'];
  image: string;
  email: string;
  phone: string;
  office_hours: string | null;
  summary: string;
  about: string;
  favorite_scripture: string;
  years_of_service: number;
  is_senior_pastor: boolean;
  sort_order: number;
}

interface Calendar2027EventRow {
  id: string;
  month: number;
  days: number[] | null;
  overflow_next_days: number[] | null;
  date_label: string;
  title: string;
  scope: Calendar2027Event['scope'];
  notes: string | null;
}

interface PrayerRequestRow {
  id: string;
  requester_name: string;
  email: string | null;
  phone: string | null;
  request_text: string;
  category: PrayerRequest['category'];
  is_confidential: boolean;
  status: PrayerRequest['status'];
  submitted_at: string;
  pastor_notes: string | null;
}

interface ContactMessageRow {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  newsletter: boolean;
  is_read?: boolean;
  submitted_at: string;
}

interface ElderRow {
  id: string;
  name: string;
  title: string;
  bio: string;
  sort_order: number;
}

interface MinistryLeaderRow {
  id: string;
  ministry: string;
  leader: string;
  description: string;
  icon_name: MinistryLeaderItem['iconName'];
  sort_order: number;
}

interface AuditLogRow {
  id: string;
  timestamp: string;
  user_id: string;
  user_name: string;
  user_role: Role;
  action: string;
  details: string;
}

// =============================================================================
// MAPPERS
// =============================================================================

const fromAdminProfileRow = (r: AdminProfileRow): User => ({
  id: r.id,
  name: r.name,
  email: r.email,
  role: r.role,
  avatar: r.avatar || '/images/tacsa-logo.png',
  title: r.title || 'Church Leader',
  status: r.status || 'active',
  lastLogin: r.last_login ? new Date(r.last_login).toLocaleString() : 'Never'
});

const toAdminProfileRow = (u: User) => ({
  id: u.id,
  email: u.email.trim().toLowerCase(),
  name: u.name,
  role: u.role,
  title: u.title,
  avatar: u.avatar || '/images/tacsa-logo.png',
  status: u.status
});

const fromMediaRow = (r: MediaAssetRow): ImageAsset => ({
  id: r.id,
  title: r.title,
  url: r.url,
  category: r.category,
  targetSlot: r.target_slot || undefined,
  description: r.description || undefined,
  uploadedAt: r.uploaded_at,
  size: r.size || undefined
});

const toMediaRow = (img: ImageAsset) => ({
  id: img.id,
  title: img.title,
  url: img.url,
  category: img.category,
  target_slot: img.targetSlot || null,
  description: img.description || null,
  uploaded_at: img.uploadedAt,
  size: img.size || null
});

const fromSermonRow = (r: SermonRow): Sermon => ({
  id: r.id,
  title: r.title,
  series: r.series,
  speaker: r.speaker,
  speakerRole: r.speaker_role,
  date: r.date,
  scripture: r.scripture,
  topic: r.topic,
  videoUrl: r.video_url || '',
  audioUrl: r.audio_url || '',
  thumbnail: r.thumbnail || '/images/worship-service.jpg',
  summary: r.summary || '',
  fullDescription: r.full_description || '',
  fillInTheBlankNotes: Array.isArray(r.fill_in_the_blank_notes) ? r.fill_in_the_blank_notes : [],
  isFeatured: Boolean(r.is_featured)
});

const toSermonRow = (s: Sermon) => ({
  id: s.id,
  title: s.title,
  series: s.series,
  speaker: s.speaker,
  speaker_role: s.speakerRole,
  date: s.date,
  scripture: s.scripture,
  topic: s.topic,
  video_url: s.videoUrl || '',
  audio_url: s.audioUrl || '',
  thumbnail: s.thumbnail || '/images/worship-service.jpg',
  summary: s.summary || '',
  full_description: s.fullDescription || '',
  fill_in_the_blank_notes: s.fillInTheBlankNotes || [],
  is_featured: Boolean(s.isFeatured)
});

const fromEventRow = (r: EventRow): ChurchEvent => ({
  id: r.id,
  title: r.title,
  category: r.category,
  date: r.date,
  day: r.day || undefined,
  month: r.month || undefined,
  year: r.year || undefined,
  time: r.time,
  location: r.location,
  summary: r.summary || '',
  fullDetails: r.full_details || '',
  speakerOrLeader: r.speaker_or_leader || '',
  capacity: r.capacity ?? undefined,
  rsvpCount: r.rsvp_count || 0,
  image: r.image || '/images/community-fellowship.jpg',
  isFeatured: Boolean(r.is_featured)
});

const toEventRow = (e: ChurchEvent) => ({
  id: e.id,
  title: e.title,
  category: e.category,
  date: e.date,
  day: e.day || null,
  month: e.month || null,
  year: e.year || null,
  time: e.time,
  location: e.location,
  summary: e.summary || '',
  full_details: e.fullDetails || '',
  speaker_or_leader: e.speakerOrLeader || '',
  capacity: e.capacity ?? null,
  rsvp_count: e.rsvpCount || 0,
  image: e.image || '/images/community-fellowship.jpg',
  is_featured: Boolean(e.isFeatured)
});

const fromStaffRow = (r: StaffRow): StaffMember => ({
  id: r.id,
  name: r.name,
  role: r.role,
  department: r.department,
  image: r.image || '/images/tacsa-logo.png',
  email: r.email || '',
  phone: r.phone || '',
  officeHours: r.office_hours || undefined,
  summary: r.summary || '',
  about: r.about || '',
  favoriteScripture: r.favorite_scripture || '',
  yearsOfService: r.years_of_service || 0,
  isSeniorPastor: Boolean(r.is_senior_pastor)
});

const toStaffRow = (m: StaffMember, sortOrder?: number) => ({
  id: m.id,
  name: m.name,
  role: m.role,
  department: m.department,
  image: m.image || '/images/tacsa-logo.png',
  email: m.email || '',
  phone: m.phone || '',
  office_hours: m.officeHours || null,
  summary: m.summary || '',
  about: m.about || '',
  favorite_scripture: m.favoriteScripture || '',
  years_of_service: m.yearsOfService || 0,
  is_senior_pastor: Boolean(m.isSeniorPastor),
  ...(sortOrder !== undefined ? { sort_order: sortOrder } : {})
});

const fromCalendar2027Row = (r: Calendar2027EventRow): Calendar2027Event => ({
  id: r.id,
  month: r.month,
  days: r.days || [],
  overflowNextDays: r.overflow_next_days || undefined,
  dateLabel: r.date_label,
  title: r.title,
  scope: r.scope,
  notes: r.notes || undefined
});

const toCalendar2027Row = (e: Calendar2027Event) => ({
  id: e.id,
  month: e.month,
  days: e.days || [],
  overflow_next_days: e.overflowNextDays && e.overflowNextDays.length > 0 ? e.overflowNextDays : null,
  date_label: e.dateLabel,
  title: e.title,
  scope: e.scope,
  notes: e.notes || null
});

const fromPrayerRow = (r: PrayerRequestRow): PrayerRequest => ({
  id: r.id,
  requesterName: r.requester_name,
  email: r.email || undefined,
  phone: r.phone || undefined,
  requestText: r.request_text,
  category: r.category,
  isConfidential: Boolean(r.is_confidential),
  status: r.status,
  submittedAt: r.submitted_at,
  pastorNotes: r.pastor_notes || undefined
});

const toPrayerRow = (p: PrayerRequest) => ({
  id: p.id,
  requester_name: p.requesterName,
  email: p.email || null,
  phone: p.phone || null,
  request_text: p.requestText,
  category: p.category,
  is_confidential: Boolean(p.isConfidential),
  status: p.status,
  submitted_at: p.submittedAt,
  pastor_notes: p.pastorNotes || null
});

const fromMessageRow = (r: ContactMessageRow): ContactMessage => ({
  id: r.id,
  firstName: r.first_name,
  lastName: r.last_name,
  email: r.email,
  phone: r.phone || undefined,
  subject: r.subject,
  message: r.message,
  newsletter: Boolean(r.newsletter),
  isRead: Boolean(r.is_read),
  submittedAt: r.submitted_at
});

const toMessageRow = (m: ContactMessage) => ({
  id: m.id,
  first_name: m.firstName,
  last_name: m.lastName,
  email: m.email,
  phone: m.phone || null,
  subject: m.subject,
  message: m.message,
  newsletter: Boolean(m.newsletter),
  is_read: Boolean(m.isRead),
  submitted_at: m.submittedAt
});

const fromElderRow = (r: ElderRow): Elder => ({
  id: r.id,
  name: r.name,
  title: r.title,
  bio: r.bio || ''
});

const toElderRow = (e: Elder, sortOrder?: number) => ({
  id: e.id,
  name: e.name,
  title: e.title,
  bio: e.bio || '',
  ...(sortOrder !== undefined ? { sort_order: sortOrder } : {})
});

const fromMinistryLeaderRow = (r: MinistryLeaderRow): MinistryLeaderItem => ({
  id: r.id,
  ministry: r.ministry,
  leader: r.leader,
  description: r.description || '',
  iconName: r.icon_name || 'Users'
});

const toMinistryLeaderRow = (m: MinistryLeaderItem, sortOrder?: number) => ({
  id: m.id,
  ministry: m.ministry,
  leader: m.leader,
  description: m.description || '',
  icon_name: m.iconName || 'Users',
  ...(sortOrder !== undefined ? { sort_order: sortOrder } : {})
});

const fromAuditRow = (r: AuditLogRow): AuditLog => ({
  id: r.id,
  timestamp: r.timestamp,
  userId: r.user_id,
  userName: r.user_name,
  userRole: r.user_role,
  action: r.action,
  details: r.details
});

const toAuditRow = (l: AuditLog) => ({
  id: l.id,
  timestamp: l.timestamp,
  user_id: l.userId,
  user_name: l.userName,
  user_role: l.userRole,
  action: l.action,
  details: l.details
});

function requireClient() {
  if (!supabase) throw new Error('Supabase client is not configured.');
  return supabase;
}

// =============================================================================
// FETCHERS
// =============================================================================

export interface PublicChurchPayload {
  featureFlags: FeatureFlags | null;
  calendar2027Settings: Calendar2027Settings | null;
  images: ImageAsset[];
  sermons: Sermon[];
  events: ChurchEvent[];
  staff: StaffMember[];
  elders: Elder[];
  ministryLeaders: MinistryLeaderItem[];
  calendar2027Events: Calendar2027Event[];
  errors: string[];
}

export async function fetchPublicChurchData(): Promise<PublicChurchPayload> {
  const client = requireClient();
  const [settingsRes, mediaRes, sermonsRes, eventsRes, staffRes, calRes, eldersRes, leadersRes] =
    await Promise.all([
      client.from('site_settings').select('key, value'),
      client.from('media_assets').select('*').order('created_at', { ascending: false }),
      client.from('sermons').select('*').order('date', { ascending: false }),
      client.from('events').select('*').order('date', { ascending: true }),
      client.from('staff_members').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true }),
      client.from('calendar_2027_events').select('*').order('month', { ascending: true }).order('created_at', { ascending: true }),
      client.from('elders').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true }),
      client.from('ministry_leaders').select('*').order('sort_order', { ascending: true }).order('created_at', { ascending: true })
    ]);

  const errors: string[] = [];
  if (settingsRes.error) errors.push(`Settings: ${settingsRes.error.message}`);
  if (mediaRes.error) errors.push(`Media: ${mediaRes.error.message}`);
  if (sermonsRes.error) errors.push(`Sermons: ${sermonsRes.error.message}`);
  if (eventsRes.error) errors.push(`Events: ${eventsRes.error.message}`);
  if (staffRes.error) errors.push(`Staff: ${staffRes.error.message}`);
  if (calRes.error) errors.push(`2027 Calendar: ${calRes.error.message}`);
  // Elders / Ministry leaders tables may not exist until migration 004 runs
  const eldersData = eldersRes.error ? [] : ((eldersRes.data || []) as ElderRow[]).map(fromElderRow);
  const leadersData = leadersRes.error
    ? []
    : ((leadersRes.data || []) as MinistryLeaderRow[]).map(fromMinistryLeaderRow);

  const settingsRows = (settingsRes.data || []) as SiteSettingRow[];
  const featureRow = settingsRows.find(r => r.key === 'feature_flags');
  const calSettingsRow = settingsRows.find(r => r.key === 'calendar_2027_settings');

  return {
    featureFlags: (featureRow?.value as FeatureFlags) || null,
    calendar2027Settings: (calSettingsRow?.value as Calendar2027Settings) || null,
    images: ((mediaRes.data || []) as MediaAssetRow[]).map(fromMediaRow),
    sermons: ((sermonsRes.data || []) as SermonRow[]).map(fromSermonRow),
    events: ((eventsRes.data || []) as EventRow[]).map(fromEventRow),
    staff: ((staffRes.data || []) as StaffRow[]).map(fromStaffRow),
    elders: eldersData,
    ministryLeaders: leadersData,
    calendar2027Events: ((calRes.data || []) as Calendar2027EventRow[]).map(fromCalendar2027Row),
    errors
  };
}

export interface AdminChurchPayload {
  prayerRequests: PrayerRequest[] | null;
  contactMessages: ContactMessage[] | null;
  users: User[] | null;
  auditLogs: AuditLog[] | null;
}

export async function fetchAdminChurchData(): Promise<AdminChurchPayload> {
  const client = requireClient();
  const [prayersRes, messagesRes, usersRes, logsRes] = await Promise.all([
    client.from('prayer_requests').select('*').order('created_at', { ascending: false }),
    client.from('contact_messages').select('*').order('created_at', { ascending: false }),
    client.from('admin_profiles').select('*').order('created_at', { ascending: true }),
    client.from('audit_logs').select('*').order('created_at', { ascending: false }).limit(200)
  ]);

  return {
    prayerRequests: prayersRes.error
      ? null
      : ((prayersRes.data || []) as PrayerRequestRow[]).map(fromPrayerRow),
    contactMessages: messagesRes.error
      ? null
      : ((messagesRes.data || []) as ContactMessageRow[]).map(fromMessageRow),
    users: usersRes.error
      ? null
      : ((usersRes.data || []) as AdminProfileRow[]).map(fromAdminProfileRow),
    auditLogs: logsRes.error
      ? null
      : ((logsRes.data || []) as AuditLogRow[]).map(fromAuditRow)
  };
}

export async function claimAdminProfile(): Promise<{ profile: User | null; error: string | null }> {
  const client = requireClient();
  const { data, error } = await client.rpc('claim_admin_profile');
  if (error) {
    return { profile: null, error: error.message };
  }
  const rows = (Array.isArray(data) ? data : data ? [data] : []) as AdminProfileRow[];
  if (rows.length === 0) {
    return { profile: null, error: null };
  }
  return { profile: fromAdminProfileRow(rows[0]), error: null };
}

// =============================================================================
// MUTATIONS
// =============================================================================

export async function saveSiteSetting(key: string, value: unknown) {
  const { error } = await requireClient()
    .from('site_settings')
    .upsert({ key, value, updated_at: new Date().toISOString() }, { onConflict: 'key' });
  if (error) throw new Error(error.message);
}

export async function upsertMediaAsset(img: ImageAsset) {
  const client = requireClient();
  if (img.targetSlot) {
    const { error: clearErr } = await client
      .from('media_assets')
      .update({ target_slot: null })
      .eq('target_slot', img.targetSlot)
      .neq('id', img.id);
    if (clearErr) throw new Error(clearErr.message);
  }
  const { error } = await client.from('media_assets').upsert(toMediaRow(img), { onConflict: 'id' });
  if (error) throw new Error(error.message);
}

export async function deleteMediaAssetDb(imageId: string) {
  const { error } = await requireClient().from('media_assets').delete().eq('id', imageId);
  if (error) throw new Error(error.message);
}

export async function replaceMediaSlotUrlDb(targetSlot: string, newUrl: string) {
  const { error } = await requireClient()
    .from('media_assets')
    .update({ url: newUrl })
    .eq('target_slot', targetSlot);
  if (error) throw new Error(error.message);
}

export async function assignMediaSlotDb(imageId: string, targetSlot: string) {
  const client = requireClient();
  if (targetSlot) {
    const { error: clearErr } = await client
      .from('media_assets')
      .update({ target_slot: null })
      .eq('target_slot', targetSlot)
      .neq('id', imageId);
    if (clearErr) throw new Error(clearErr.message);
  }
  const { error } = await client
    .from('media_assets')
    .update({ target_slot: targetSlot || null })
    .eq('id', imageId);
  if (error) throw new Error(error.message);
}

export async function upsertSermonDb(sermon: Sermon) {
  const client = requireClient();
  if (sermon.isFeatured) {
    const { error: clearErr } = await client
      .from('sermons')
      .update({ is_featured: false })
      .neq('id', sermon.id);
    if (clearErr) throw new Error(clearErr.message);
  }
  const { error } = await client.from('sermons').upsert(toSermonRow(sermon), { onConflict: 'id' });
  if (error) throw new Error(error.message);
}

export async function deleteSermonDb(id: string) {
  const { error } = await requireClient().from('sermons').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function upsertEventDb(event: ChurchEvent) {
  const { error } = await requireClient().from('events').upsert(toEventRow(event), { onConflict: 'id' });
  if (error) throw new Error(error.message);
}

export async function deleteEventDb(id: string) {
  const { error } = await requireClient().from('events').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function incrementEventRsvpRpc(eventId: string): Promise<number | null> {
  const { data, error } = await requireClient().rpc('increment_event_rsvp', { p_event_id: eventId });
  if (error) throw new Error(error.message);
  return typeof data === 'number' ? data : null;
}

export async function upsertCalendar2027EventDb(event: Calendar2027Event) {
  const { error } = await requireClient()
    .from('calendar_2027_events')
    .upsert(toCalendar2027Row(event), { onConflict: 'id' });
  if (error) throw new Error(error.message);
}

export async function deleteCalendar2027EventDb(id: string) {
  const { error } = await requireClient().from('calendar_2027_events').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function upsertStaffDb(member: StaffMember, sortOrder?: number) {
  const { error } = await requireClient()
    .from('staff_members')
    .upsert(toStaffRow(member, sortOrder), { onConflict: 'id' });
  if (error) throw new Error(error.message);
}

export async function deleteStaffDb(id: string) {
  const { error } = await requireClient().from('staff_members').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function insertPrayerRequestDb(req: PrayerRequest) {
  const { error } = await requireClient().from('prayer_requests').insert(toPrayerRow(req));
  if (error) throw new Error(error.message);
}

export async function updatePrayerRequestDb(
  id: string,
  status: PrayerRequest['status'],
  pastorNotes?: string
) {
  const patch: Record<string, unknown> = { status };
  if (pastorNotes !== undefined) patch.pastor_notes = pastorNotes;
  const { error } = await requireClient().from('prayer_requests').update(patch).eq('id', id);
  if (error) throw new Error(error.message);
}

export async function insertContactMessageDb(msg: ContactMessage) {
  const { error } = await requireClient().from('contact_messages').insert(toMessageRow(msg));
  if (error) throw new Error(error.message);
}

export async function upsertAdminProfileDb(user: User) {
  const { error } = await requireClient()
    .from('admin_profiles')
    .upsert(toAdminProfileRow(user), { onConflict: 'id' });
  if (error) throw new Error(error.message);
}

export async function updateAdminProfileRoleDb(userId: string, role: Role) {
  const { error } = await requireClient()
    .from('admin_profiles')
    .update({ role })
    .eq('id', userId);
  if (error) throw new Error(error.message);
}

export async function updateAdminProfileStatusDb(userId: string, status: 'active' | 'suspended') {
  const { error } = await requireClient()
    .from('admin_profiles')
    .update({ status })
    .eq('id', userId);
  if (error) throw new Error(error.message);
}

export async function insertAuditLogDb(log: AuditLog) {
  const { error } = await requireClient().from('audit_logs').insert(toAuditRow(log));
  if (error) throw new Error(error.message);
}

export async function deletePrayerRequestDb(id: string) {
  const { error } = await requireClient().from('prayer_requests').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function deleteContactMessageDb(id: string) {
  const { error } = await requireClient().from('contact_messages').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function updateContactMessageReadDb(id: string, isRead: boolean) {
  const { error } = await requireClient()
    .from('contact_messages')
    .update({ is_read: isRead })
    .eq('id', id);
  if (error) throw new Error(error.message);
}

export async function deleteAdminProfileDb(userId: string) {
  const { error } = await requireClient().from('admin_profiles').delete().eq('id', userId);
  if (error) throw new Error(error.message);
}

export async function upsertElderDb(elder: Elder, sortOrder?: number) {
  const { error } = await requireClient()
    .from('elders')
    .upsert(toElderRow(elder, sortOrder), { onConflict: 'id' });
  if (error) throw new Error(error.message);
}

export async function deleteElderDb(id: string) {
  const { error } = await requireClient().from('elders').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function upsertMinistryLeaderDb(leader: MinistryLeaderItem, sortOrder?: number) {
  const { error } = await requireClient()
    .from('ministry_leaders')
    .upsert(toMinistryLeaderRow(leader, sortOrder), { onConflict: 'id' });
  if (error) throw new Error(error.message);
}

export async function deleteMinistryLeaderDb(id: string) {
  const { error } = await requireClient().from('ministry_leaders').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

// =============================================================================
// SERVER-SIDE AUTH ADMIN API (server.mjs -> /api/admin/*)
// =============================================================================

async function getAccessToken(): Promise<string | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.access_token || null;
}

export async function checkAdminApiStatus(): Promise<boolean> {
  try {
    const token = await getAccessToken();
    if (!token) return false;
    const res = await fetch('/api/admin/status', {
      headers: { Authorization: `Bearer ${token}` }
    });
    if (!res.ok) return false;
    const json = (await res.json()) as { authApiConfigured?: boolean };
    return Boolean(json.authApiConfigured);
  } catch {
    return false;
  }
}

export async function createAdminAccountViaApi(payload: {
  name: string;
  email: string;
  role: Role;
  title: string;
  password: string;
}): Promise<{ user: User | null; error: string | null }> {
  try {
    const token = await getAccessToken();
    if (!token) return { user: null, error: 'You must be signed in as Super Admin.' };
    const res = await fetch('/api/admin/users', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify(payload)
    });
    const json = (await res.json().catch(() => ({}))) as { user?: User; error?: string };
    if (!res.ok || !json.user) {
      return { user: null, error: json.error || `Request failed (${res.status}).` };
    }
    return { user: json.user, error: null };
  } catch (err) {
    return { user: null, error: err instanceof Error ? err.message : String(err) };
  }
}

export async function deleteAdminAccountViaApi(
  userId: string
): Promise<{ ok: boolean; error: string | null }> {
  try {
    const token = await getAccessToken();
    if (!token) return { ok: false, error: 'You must be signed in as Super Admin.' };
    const res = await fetch(`/api/admin/users/${encodeURIComponent(userId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` }
    });
    const json = (await res.json().catch(() => ({}))) as { deleted?: boolean; error?: string };
    if (!res.ok) {
      return { ok: false, error: json.error || `Request failed (${res.status}).` };
    }
    return { ok: true, error: null };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
