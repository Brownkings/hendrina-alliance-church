export type Role = 'super_admin' | 'pastor_editor' | 'media_manager' | 'ministry_leader';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar: string;
  title: string;
  status: 'active' | 'suspended';
  lastLogin: string;
}

export type HeroFormula = 'formula-1' | 'formula-2' | 'formula-3' | 'formula-4';

export interface FeatureFlags {
  heroFormula: HeroFormula;
  enableFillInTheBlankNotes: boolean;
  enableOnlineGiving: boolean;
  enableLiveStreamBanner: boolean;
  enableEventRSVP: boolean;
  enablePublicPrayerForm: boolean;
  valuesDisplayMode: 'horizontal-scroll' | 'grid';
  showAnnouncementBar: boolean;
  announcementText: string;
  announcementLinkText: string;
  announcementUrl: string;
  enableKidsCheckinHighlight: boolean;
  enableMaintenanceBanner: boolean;
}

export interface ImageAsset {
  id: string;
  title: string;
  url: string;
  category: 'hero' | 'collage' | 'staff' | 'sermon' | 'ministry' | 'event' | 'general';
  targetSlot?: string;
  description?: string;
  uploadedAt: string;
  size?: string;
}

export interface FillBlankItem {
  id: string;
  prefixText: string;
  blankAnswer: string;
  suffixText: string;
  scriptureReference?: string;
}

export interface Sermon {
  id: string;
  title: string;
  series: string;
  speaker: string;
  speakerRole: string;
  date: string;
  scripture: string;
  topic: string;
  videoUrl: string;
  audioUrl: string;
  thumbnail: string;
  summary: string;
  fullDescription: string;
  fillInTheBlankNotes: FillBlankItem[];
  isFeatured?: boolean;
}

export interface ChurchEvent {
  id: string;
  title: string;
  category: 'Sunday Service' | 'Prayer & Intercession' | 'Outreach' | 'Youth' | 'Women' | 'Men' | 'Family' | 'Leadership';
  date: string;
  day?: string;
  month?: string;
  year?: string;
  time: string;
  location: string;
  summary: string;
  fullDetails: string;
  speakerOrLeader: string;
  capacity?: number;
  rsvpCount: number;
  image: string;
  isFeatured?: boolean;
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  department: 'Pastoral' | 'Youth' | 'Kids' | 'Women' | 'Worship' | 'Outreach' | 'Operations';
  image: string;
  email: string;
  phone: string;
  officeHours?: string;
  summary: string;
  about: string;
  favoriteScripture: string;
  yearsOfService: number;
  isSeniorPastor?: boolean;
}

export interface Elder {
  id: string;
  name: string;
  title: string;
  bio: string;
}

export interface MinistryLeaderItem {
  id: string;
  ministry: string;
  leader: string;
  description: string;
  iconName: 'Music' | 'Users' | 'Layers' | 'Heart' | 'Sparkles' | 'Handshake';
}

export interface RegularProgram {
  id: string;
  title: string;
  schedule: string;
  description: string;
  location: string;
  extra: string;
}

export interface AnnualEvent {
  id: string;
  title: string;
  description: string;
  timing: string;
  imageSlot: string;
  fallbackImage: string;
}

export interface ChurchValue {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
}

export interface ChurchBelief {
  id: string;
  title: string;
  summary: string;
  scriptureReferences: string[];
  fullExplanation: string;
}

export interface Ministry {
  id: string;
  name: string;
  tagline: string;
  meetingTime: string;
  leader: string;
  description: string;
  image: string;
  category: string;
}

export interface PrayerRequest {
  id: string;
  requesterName: string;
  email?: string;
  phone?: string;
  requestText: string;
  category: 'Health & Healing' | 'Family & Marriage' | 'Spiritual Growth' | 'Financial & Jobs' | 'Praise & Thanksgiving' | 'Other';
  isConfidential: boolean;
  status: 'new' | 'praying' | 'answered';
  submittedAt: string;
  pastorNotes?: string;
}

export interface ContactMessage {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  newsletter: boolean;
  isRead?: boolean;
  submittedAt: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: Role;
  action: string;
  details: string;
}

export type CalendarScope = 'district' | 'national' | 'local';

export interface Calendar2027Event {
  id: string;
  month: number; // 0..11 (Jan..Dec 2027)
  days: number[]; // highlighted day numbers in this month
  overflowNextDays?: number[]; // e.g. [1, 2] shown as 1/7, 2/7
  dateLabel: string; // e.g. '6', '12 - 14', '6, 13, 20', '28 - 2'
  title: string;
  scope: CalendarScope;
  notes?: string;
}

export interface Calendar2027Settings {
  year: number;
  theme: string;
  scripture: string;
  npoReg: string;
  districtName: string;
  churchName: string;
}
