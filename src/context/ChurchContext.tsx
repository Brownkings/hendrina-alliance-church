import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  Role,
  FeatureFlags,
  HeroFormula,
  ImageAsset,
  Sermon,
  ChurchEvent,
  StaffMember,
  Elder,
  MinistryLeaderItem,
  RegularProgram,
  AnnualEvent,
  ChurchValue,
  ChurchBelief,
  Ministry,
  PrayerRequest,
  ContactMessage,
  AuditLog,
  Calendar2027Event,
  Calendar2027Settings
} from '../types';
import {
  initialCalendar2027Events,
  initialCalendar2027Settings
} from '../data/calendar2027Data';
import {
  initialUsers,
  initialFeatureFlags,
  initialImages,
  initialSermons,
  initialEvents,
  initialStaff,
  initialElders,
  initialMinistryLeaders,
  initialRegularPrograms,
  initialAnnualEvents,
  initialValues,
  initialBeliefs,
  initialMinistries,
  initialPrayerRequests,
  initialAuditLogs
} from '../data/initialData';
import { assetUrl } from '../utils/assetUrl';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  fetchPublicChurchData,
  fetchAdminChurchData,
  claimAdminProfile,
  saveSiteSetting,
  upsertMediaAsset,
  deleteMediaAssetDb,
  replaceMediaSlotUrlDb,
  assignMediaSlotDb,
  upsertSermonDb,
  deleteSermonDb,
  upsertEventDb,
  deleteEventDb,
  incrementEventRsvpRpc,
  upsertCalendar2027EventDb,
  deleteCalendar2027EventDb,
  upsertStaffDb,
  deleteStaffDb,
  insertPrayerRequestDb,
  updatePrayerRequestDb,
  insertContactMessageDb,
  upsertAdminProfileDb,
  updateAdminProfileRoleDb,
  updateAdminProfileStatusDb,
  deleteAdminProfileDb,
  deletePrayerRequestDb,
  deleteContactMessageDb,
  updateContactMessageReadDb,
  upsertElderDb,
  deleteElderDb,
  upsertMinistryLeaderDb,
  deleteMinistryLeaderDb,
  createAdminAccountViaApi,
  deleteAdminAccountViaApi,
  insertAuditLogDb
} from '../lib/supabaseData';
import { deleteChurchMediaByUrl } from '../lib/supabaseStorage';

export type Permission =
  | 'manage_users'
  | 'manage_rbac'
  | 'toggle_features'
  | 'manage_images'
  | 'manage_sermons'
  | 'manage_events'
  | 'manage_staff'
  | 'manage_prayers'
  | 'system_settings'
  | 'view_audit_logs';

const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  super_admin: [
    'manage_users',
    'manage_rbac',
    'toggle_features',
    'manage_images',
    'manage_sermons',
    'manage_events',
    'manage_staff',
    'manage_prayers',
    'system_settings',
    'view_audit_logs'
  ],
  pastor_editor: [
    'manage_sermons',
    'manage_events',
    'manage_staff',
    'manage_prayers',
    'view_audit_logs'
  ],
  media_manager: [
    'manage_images',
    'view_audit_logs'
  ],
  ministry_leader: [
    'manage_events'
  ]
};

interface ChurchContextType {
  backendMode: 'supabase' | 'local';
  authLoading: boolean;
  isAdminAuthenticated: boolean;
  authError: string | null;
  signInAdmin: (email: string, password: string) => Promise<{ error: string | null }>;
  signOutAdmin: () => Promise<void>;
  syncError: string | null;
  clearSyncError: () => void;

  currentUser: User;
  setCurrentUser: (user: User) => void;
  users: User[];
  addUser: (user: Omit<User, 'id' | 'lastLogin'>) => void;
  createAdminAccount: (payload: {
    name: string;
    email: string;
    role: Role;
    title: string;
    password: string;
  }) => Promise<{ error: string | null }>;
  updateUserRole: (userId: string, newRole: Role) => void;
  toggleUserStatus: (userId: string) => void;
  deleteUser: (userId: string, useServerApi?: boolean) => Promise<{ error: string | null }>;

  featureFlags: FeatureFlags;
  updateFeatureFlags: (flags: Partial<FeatureFlags>) => void;
  setHeroFormula: (formula: HeroFormula) => void;

  images: ImageAsset[];
  addImage: (image: Omit<ImageAsset, 'id' | 'uploadedAt'>) => void;
  deleteImage: (imageId: string) => void;
  replaceImageSlot: (targetSlot: string, newUrl: string) => void;
  assignImageToSlot: (imageId: string, targetSlot: string) => void;
  getImageBySlot: (slot: string, fallback: string) => string;

  sermons: Sermon[];
  featuredSermon: Sermon;
  addSermon: (sermon: Omit<Sermon, 'id'>) => void;
  updateSermon: (id: string, sermon: Partial<Sermon>) => void;
  deleteSermon: (id: string) => void;

  events: ChurchEvent[];
  addEvent: (event: Omit<ChurchEvent, 'id' | 'rsvpCount'>) => void;
  updateEvent: (id: string, event: Partial<ChurchEvent>) => void;
  deleteEvent: (id: string) => void;
  rsvpEvent: (id: string) => void;

  calendar2027Events: Calendar2027Event[];
  addCalendar2027Event: (event: Omit<Calendar2027Event, 'id'>) => void;
  updateCalendar2027Event: (id: string, event: Partial<Calendar2027Event>) => void;
  deleteCalendar2027Event: (id: string) => void;
  calendar2027Settings: Calendar2027Settings;
  updateCalendar2027Settings: (settings: Partial<Calendar2027Settings>) => void;

  staff: StaffMember[];
  elders: Elder[];
  ministryLeaders: MinistryLeaderItem[];
  regularPrograms: RegularProgram[];
  annualEvents: AnnualEvent[];
  addStaff: (member: Omit<StaffMember, 'id'>) => void;
  updateStaff: (id: string, member: Partial<StaffMember>) => void;
  deleteStaff: (id: string) => void;
  addElder: (elder: Omit<Elder, 'id'>) => void;
  updateElder: (id: string, elder: Partial<Elder>) => void;
  deleteElder: (id: string) => void;
  addMinistryLeader: (leader: Omit<MinistryLeaderItem, 'id'>) => void;
  updateMinistryLeader: (id: string, leader: Partial<MinistryLeaderItem>) => void;
  deleteMinistryLeader: (id: string) => void;

  values: ChurchValue[];
  beliefs: ChurchBelief[];
  ministries: Ministry[];

  prayerRequests: PrayerRequest[];
  submitPrayerRequest: (request: Omit<PrayerRequest, 'id' | 'submittedAt' | 'status'>) => void;
  updatePrayerStatus: (id: string, status: 'new' | 'praying' | 'answered', notes?: string) => void;
  deletePrayerRequest: (id: string) => void;

  contactMessages: ContactMessage[];
  submitContactMessage: (msg: Omit<ContactMessage, 'id' | 'submittedAt'>) => void;
  toggleContactMessageRead: (id: string) => void;
  deleteContactMessage: (id: string) => void;

  refreshAdminData: () => Promise<void>;

  auditLogs: AuditLog[];
  logAction: (action: string, details: string) => void;

  hasPermission: (permission: Permission) => boolean;

  isPlanVisitOpen: boolean;
  planVisitPresetService: string;
  openPlanVisit: (presetService?: string) => void;
  closePlanVisit: () => void;

  sermonNotesAnswers: Record<string, Record<string, string>>;
  setSermonNoteAnswer: (sermonId: string, noteId: string, value: string) => void;
  resetSermonNotes: (sermonId: string) => void;

  isGiveOpen: boolean;
  openGive: () => void;
  closeGive: () => void;

  isPrayerOpen: boolean;
  openPrayer: () => void;
  closePrayer: () => void;

  selectedStaff: StaffMember | null;
  openStaffModal: (member: StaffMember) => void;
  closeStaffModal: () => void;

  resetToDefaults: () => void;
}

const ChurchContext = createContext<ChurchContextType | undefined>(undefined);

const KEYS = {
  users: 'hac_v5_users',
  currentUser: 'hac_v5_current_user',
  features: 'hac_v5_features',
  images: 'hac_v5_images',
  sermons: 'hac_v5_sermons',
  events: 'hac_v5_events',
  staff: 'hac_v5_staff',
  prayers: 'hac_v5_prayers',
  messages: 'hac_v5_messages',
  audit: 'hac_v5_audit',
  sermonNotes: 'hac_v5_sermon_notes',
  cal2027Events: 'hac_v6_cal2027_events',
  cal2027Settings: 'hac_v6_cal2027_settings',
  elders: 'hac_v5_elders',
  ministryLeaders: 'hac_v5_ministry_leaders'
};

export const ChurchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const loadStored = <T,>(key: string, fallback: T): T => {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : fallback;
    } catch {
      return fallback;
    }
  };

  const backendMode: 'supabase' | 'local' = isSupabaseConfigured ? 'supabase' : 'local';
  const [authLoading, setAuthLoading] = useState<boolean>(isSupabaseConfigured);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(!isSupabaseConfigured);
  const [authError, setAuthError] = useState<string | null>(null);
  const [syncError, setSyncError] = useState<string | null>(null);

  const reportSyncError = (label: string, err: unknown) => {
    const message = err instanceof Error ? err.message : String(err);
    setSyncError(`${label}: ${message}`);
    console.error(`[Supabase sync] ${label}:`, err);
  };

  const clearSyncError = () => setSyncError(null);

  const persistAsync = (label: string, task: Promise<unknown>) => {
    if (!isSupabaseConfigured) return;
    void task.catch(err => reportSyncError(label, err));
  };

  const [users, setUsers] = useState<User[]>(() =>
    isSupabaseConfigured ? [] : loadStored(KEYS.users, initialUsers)
  );
  const [currentUser, setCurrentUser] = useState<User>(() => {
    if (isSupabaseConfigured) return initialUsers[0];
    const stored = loadStored(KEYS.currentUser, initialUsers[0]);
    return initialUsers.find(u => u.id === stored.id) || initialUsers[0];
  });
  const [featureFlags, setFeatureFlags] = useState<FeatureFlags>(() =>
    isSupabaseConfigured ? initialFeatureFlags : loadStored(KEYS.features, initialFeatureFlags)
  );
  const [images, setImages] = useState<ImageAsset[]>(() =>
    (isSupabaseConfigured ? initialImages : loadStored<ImageAsset[]>(KEYS.images, initialImages))
      .filter(
        img =>
          img.id !== 'img-old-community' &&
          !img.url.includes('old-community-fellowship')
      )
      .map(img =>
        img.id === 'img-geometric' && img.title.includes('Old Site')
          ? {
              ...img,
              title: 'Blue-to-Crimson Geometric Banner BG',
              description: 'Low-poly blue-to-crimson geometric background for CTA banners.'
            }
          : img
      )
  );
  const [sermons, setSermons] = useState<Sermon[]>(() =>
    isSupabaseConfigured ? initialSermons : loadStored(KEYS.sermons, initialSermons)
  );
  const [events, setEvents] = useState<ChurchEvent[]>(() =>
    isSupabaseConfigured ? initialEvents : loadStored(KEYS.events, initialEvents)
  );
  const [calendar2027Events, setCalendar2027Events] = useState<Calendar2027Event[]>(() =>
    isSupabaseConfigured
      ? initialCalendar2027Events
      : loadStored(KEYS.cal2027Events, initialCalendar2027Events)
  );
  const [calendar2027Settings, setCalendar2027Settings] = useState<Calendar2027Settings>(() =>
    isSupabaseConfigured
      ? initialCalendar2027Settings
      : loadStored(KEYS.cal2027Settings, initialCalendar2027Settings)
  );
  const [staff, setStaff] = useState<StaffMember[]>(() =>
    isSupabaseConfigured ? initialStaff : loadStored(KEYS.staff, initialStaff)
  );
  const [elders, setElders] = useState<Elder[]>(() =>
    isSupabaseConfigured ? initialElders : loadStored(KEYS.elders, initialElders)
  );
  const [ministryLeaders, setMinistryLeaders] = useState<MinistryLeaderItem[]>(() =>
    isSupabaseConfigured
      ? initialMinistryLeaders
      : loadStored(KEYS.ministryLeaders, initialMinistryLeaders)
  );
  const [regularPrograms] = useState<RegularProgram[]>(initialRegularPrograms);
  const [annualEvents] = useState<AnnualEvent[]>(initialAnnualEvents);
  const [values] = useState<ChurchValue[]>(initialValues);
  const [beliefs] = useState<ChurchBelief[]>(initialBeliefs);
  const [ministries] = useState<Ministry[]>(initialMinistries);
  const [prayerRequests, setPrayerRequests] = useState<PrayerRequest[]>(() =>
    isSupabaseConfigured ? [] : loadStored(KEYS.prayers, initialPrayerRequests)
  );
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() =>
    isSupabaseConfigured ? [] : loadStored(KEYS.messages, [])
  );
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() =>
    isSupabaseConfigured ? [] : loadStored(KEYS.audit, initialAuditLogs)
  );

  const [isPlanVisitOpen, setIsPlanVisitOpen] = useState(false);
  const [planVisitPresetService, setPlanVisitPresetService] = useState('9am');
  const [sermonNotesAnswers, setSermonNotesAnswers] = useState<
    Record<string, Record<string, string>>
  >(() => loadStored(KEYS.sermonNotes, {}));
  const [isGiveOpen, setIsGiveOpen] = useState(false);
  const [isPrayerOpen, setIsPrayerOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);

  // Hydrate public data + auth session from Supabase when configured
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    let active = true;

    const loadPublic = async () => {
      try {
        const data = await fetchPublicChurchData();
        if (!active) return;
        if (data.featureFlags) {
          setFeatureFlags(prev => ({ ...prev, ...data.featureFlags }));
        }
        if (data.calendar2027Settings) {
          setCalendar2027Settings(prev => ({ ...prev, ...data.calendar2027Settings }));
        }
        if (data.images.length > 0) setImages(data.images);
        if (data.sermons.length > 0) setSermons(data.sermons);
        if (data.events.length > 0) setEvents(data.events);
        if (data.staff.length > 0) setStaff(data.staff);
        if (data.elders.length > 0) setElders(data.elders);
        if (data.ministryLeaders.length > 0) setMinistryLeaders(data.ministryLeaders);
        if (data.calendar2027Events.length > 0) setCalendar2027Events(data.calendar2027Events);
        if (data.errors.length > 0) {
          setSyncError(`Failed to load some live data (${data.errors.join('; ')})`);
        }
      } catch (err) {
        if (active) reportSyncError('Failed to load site data', err);
      }
    };

    const hydrateAdminSession = async (hasSession: boolean) => {
      if (!hasSession) {
        if (!active) return;
        setIsAdminAuthenticated(false);
        setAuthError(null);
        setPrayerRequests([]);
        setContactMessages([]);
        setAuditLogs([]);
        setUsers([]);
        setAuthLoading(false);
        return;
      }

      const { profile, error } = await claimAdminProfile();
      if (!active) return;
      if (error) {
        setIsAdminAuthenticated(false);
        setAuthError(`Could not verify admin profile: ${error}`);
        setAuthLoading(false);
        return;
      }
      if (!profile) {
        setIsAdminAuthenticated(false);
        setAuthError(
          'Your account is signed in, but is not listed in admin_profiles. Ask a Super Admin to add your email.'
        );
        setAuthLoading(false);
        return;
      }
      if (profile.status !== 'active') {
        setIsAdminAuthenticated(false);
        setAuthError('Your admin account is currently suspended. Contact a Super Admin.');
        setAuthLoading(false);
        return;
      }

      setCurrentUser(profile);
      setAuthError(null);
      setIsAdminAuthenticated(true);
      try {
        const adminData = await fetchAdminChurchData();
        if (!active) return;
        if (adminData.prayerRequests) setPrayerRequests(adminData.prayerRequests);
        if (adminData.contactMessages) setContactMessages(adminData.contactMessages);
        if (adminData.users) setUsers(adminData.users);
        if (adminData.auditLogs) setAuditLogs(adminData.auditLogs);
      } catch (err) {
        if (active) reportSyncError('Failed to load admin records', err);
      } finally {
        if (active) setAuthLoading(false);
      }
    };

    void loadPublic();
    void supabase.auth.getSession().then(({ data }) => {
      void hydrateAdminSession(Boolean(data.session));
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      void hydrateAdminSession(Boolean(session));
    });

    return () => {
      active = false;
      authListener.subscription.unsubscribe();
    };
  }, []);

  const signInAdmin = async (email: string, password: string): Promise<{ error: string | null }> => {
    if (!isSupabaseConfigured || !supabase) {
      return { error: null };
    }
    setAuthError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setAuthError(error.message);
      return { error: error.message };
    }
    return { error: null };
  };

  const signOutAdmin = async () => {
    if (!isSupabaseConfigured || !supabase) return;
    await supabase.auth.signOut();
    setIsAdminAuthenticated(false);
    setAuthError(null);
  };

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEYS.users, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEYS.currentUser, JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEYS.features, JSON.stringify(featureFlags));
  }, [featureFlags]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEYS.images, JSON.stringify(images));
  }, [images]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEYS.sermons, JSON.stringify(sermons));
  }, [sermons]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEYS.events, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEYS.staff, JSON.stringify(staff));
  }, [staff]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEYS.prayers, JSON.stringify(prayerRequests));
  }, [prayerRequests]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEYS.messages, JSON.stringify(contactMessages));
  }, [contactMessages]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEYS.audit, JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem(KEYS.sermonNotes, JSON.stringify(sermonNotesAnswers));
  }, [sermonNotesAnswers]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEYS.cal2027Events, JSON.stringify(calendar2027Events));
  }, [calendar2027Events]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEYS.cal2027Settings, JSON.stringify(calendar2027Settings));
  }, [calendar2027Settings]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEYS.elders, JSON.stringify(elders));
  }, [elders]);

  useEffect(() => {
    if (isSupabaseConfigured) return;
    localStorage.setItem(KEYS.ministryLeaders, JSON.stringify(ministryLeaders));
  }, [ministryLeaders]);

  const refreshAdminData = async () => {
    if (!isSupabaseConfigured || !isAdminAuthenticated) return;
    try {
      const adminData = await fetchAdminChurchData();
      if (adminData.prayerRequests) setPrayerRequests(adminData.prayerRequests);
      if (adminData.contactMessages) setContactMessages(adminData.contactMessages);
      if (adminData.users) setUsers(adminData.users);
      if (adminData.auditLogs) setAuditLogs(adminData.auditLogs);
    } catch (err) {
      reportSyncError('Failed to refresh admin records', err);
    }
  };

  const setSermonNoteAnswer = (sermonId: string, noteId: string, value: string) => {
    setSermonNotesAnswers(prev => ({
      ...prev,
      [sermonId]: {
        ...(prev[sermonId] || {}),
        [noteId]: value
      }
    }));
  };

  const resetSermonNotes = (sermonId: string) => {
    setSermonNotesAnswers(prev => {
      const next = { ...prev };
      delete next[sermonId];
      return next;
    });
  };

  const logAction = (action: string, details: string) => {
    const newLog: AuditLog = {
      id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      timestamp: new Date().toLocaleString(),
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      action,
      details
    };
    setAuditLogs(prev => [newLog, ...prev]);
    if (isAdminAuthenticated) {
      persistAsync('Save audit log', insertAuditLogDb(newLog));
    }
  };

  const hasPermission = (permission: Permission): boolean => {
    const allowed = ROLE_PERMISSIONS[currentUser.role] || [];
    return allowed.includes(permission);
  };

  const addUser = (newUser: Omit<User, 'id' | 'lastLogin'>) => {
    const user: User = {
      ...newUser,
      id: `usr-${Date.now()}`,
      lastLogin: 'Never'
    };
    setUsers(prev => [...prev, user]);
    persistAsync('Create admin profile', upsertAdminProfileDb(user));
    logAction('CREATE_USER', `Created user ${user.name} (${user.email}) with role ${user.role}`);
  };

  const createAdminAccount = async (payload: {
    name: string;
    email: string;
    role: Role;
    title: string;
    password: string;
  }): Promise<{ error: string | null }> => {
    if (!isSupabaseConfigured) {
      addUser({
        name: payload.name,
        email: payload.email,
        role: payload.role,
        title: payload.title,
        avatar: '/images/tacsa-logo.png',
        status: 'active'
      });
      return { error: null };
    }
    const { user, error } = await createAdminAccountViaApi(payload);
    if (error || !user) {
      return { error: error || 'Failed to create Auth user.' };
    }
    setUsers(prev => [...prev.filter(u => u.email !== user.email), user]);
    logAction('CREATE_USER', `Created login account ${user.name} (${user.email}) as ${user.role}`);
    return { error: null };
  };

  const deleteUser = async (
    userId: string,
    useServerApi = false
  ): Promise<{ error: string | null }> => {
    const target = users.find(u => u.id === userId);
    if (!target) return { error: 'User not found.' };
    if (target.id === currentUser.id) return { error: 'Cannot delete your own active account.' };

    if (isSupabaseConfigured && useServerApi) {
      const { ok, error } = await deleteAdminAccountViaApi(userId);
      if (!ok) return { error: error || 'Failed to delete user account.' };
    } else {
      persistAsync('Delete admin profile', deleteAdminProfileDb(userId));
    }

    setUsers(prev => prev.filter(u => u.id !== userId));
    logAction('DELETE_USER', `Deleted user ${target.name} (${target.email})`);
    return { error: null };
  };

  const updateUserRole = (userId: string, newRole: Role) => {
    setUsers(prev => prev.map(u => (u.id === userId ? { ...u, role: newRole } : u)));
    if (currentUser.id === userId) {
      setCurrentUser(prev => ({ ...prev, role: newRole }));
    }
    persistAsync('Update user role', updateAdminProfileRoleDb(userId, newRole));
    const target = users.find(u => u.id === userId);
    logAction('UPDATE_ROLE', `Updated role for ${target?.name || userId} to ${newRole}`);
  };

  const toggleUserStatus = (userId: string) => {
    const target = users.find(u => u.id === userId);
    if (!target) return;
    const nextStatus: 'active' | 'suspended' = target.status === 'active' ? 'suspended' : 'active';
    setUsers(prev =>
      prev.map(u => (u.id === userId ? { ...u, status: nextStatus } : u))
    );
    persistAsync('Toggle user status', updateAdminProfileStatusDb(userId, nextStatus));
    logAction('TOGGLE_USER_STATUS', `Set status of ${target.name} to ${nextStatus}`);
  };

  const updateFeatureFlags = (newFlags: Partial<FeatureFlags>) => {
    const updated: FeatureFlags = { ...featureFlags, ...newFlags };
    setFeatureFlags(updated);
    persistAsync('Save feature flags', saveSiteSetting('feature_flags', updated));
    logAction('UPDATE_FEATURE_FLAGS', `Changed feature flags: ${Object.keys(newFlags).join(', ')}`);
  };

  const setHeroFormula = (formula: HeroFormula) => {
    updateFeatureFlags({ heroFormula: formula });
  };

  const addImage = (newImage: Omit<ImageAsset, 'id' | 'uploadedAt'>) => {
    const img: ImageAsset = {
      ...newImage,
      id: `img-${Date.now()}`,
      uploadedAt: new Date().toISOString().split('T')[0]
    };
    setImages(prev => {
      const cleared = newImage.targetSlot
        ? prev.map(existing =>
            existing.targetSlot === newImage.targetSlot
              ? { ...existing, targetSlot: undefined }
              : existing
          )
        : prev;
      return [img, ...cleared];
    });
    persistAsync('Save media asset', upsertMediaAsset(img));
    logAction('UPLOAD_IMAGE', `Uploaded new image "${img.title}" in category ${img.category}`);
  };

  const deleteImage = (imageId: string) => {
    const img = images.find(i => i.id === imageId);
    setImages(prev => prev.filter(i => i.id !== imageId));
    persistAsync('Delete media asset', deleteMediaAssetDb(imageId));
    if (img?.url) {
      persistAsync('Clean up storage file', deleteChurchMediaByUrl(img.url));
    }
    logAction('DELETE_IMAGE', `Deleted image "${img?.title || imageId}"`);
  };

  const replaceImageSlot = (targetSlot: string, newUrl: string) => {
    setImages(prev =>
      prev.map(img => (img.targetSlot === targetSlot ? { ...img, url: newUrl } : img))
    );
    persistAsync('Replace image slot', replaceMediaSlotUrlDb(targetSlot, newUrl));
    logAction('REPLACE_IMAGE_SLOT', `Replaced slot "${targetSlot}" with ${newUrl}`);
  };

  const assignImageToSlot = (imageId: string, targetSlot: string) => {
    const targetImg = images.find(i => i.id === imageId);
    setImages(prev =>
      prev.map(img => {
        if (img.id === imageId) {
          return { ...img, targetSlot: targetSlot || undefined };
        }
        if (targetSlot && img.targetSlot === targetSlot) {
          return { ...img, targetSlot: undefined };
        }
        return img;
      })
    );
    persistAsync('Assign image slot', assignMediaSlotDb(imageId, targetSlot));
    logAction(
      'ASSIGN_IMAGE_SLOT',
      targetSlot
        ? `Assigned "${targetImg?.title || imageId}" to slot "${targetSlot}"`
        : `Unassigned "${targetImg?.title || imageId}" from its slot`
    );
  };

  const getImageBySlot = (slot: string, fallback: string): string => {
    const match = images.find(img => img.targetSlot === slot);
    return assetUrl(match?.url || fallback);
  };

  const featuredSermon = sermons.find(s => s.isFeatured) || sermons[0];

  const addSermon = (newSermon: Omit<Sermon, 'id'>) => {
    const s: Sermon = { ...newSermon, id: `srm-${Date.now()}` };
    if (s.isFeatured) {
      setSermons(prev => [s, ...prev.map(item => ({ ...item, isFeatured: false }))]);
    } else {
      setSermons(prev => [s, ...prev]);
    }
    persistAsync('Save sermon', upsertSermonDb(s));
    logAction('CREATE_SERMON', `Added sermon "${s.title}" by ${s.speaker}`);
  };

  const updateSermon = (id: string, updated: Partial<Sermon>) => {
    const existing = sermons.find(s => s.id === id);
    if (!existing) return;
    const merged: Sermon = { ...existing, ...updated };
    setSermons(prev =>
      prev.map(s => {
        if (s.id === id) return merged;
        if (updated.isFeatured) return { ...s, isFeatured: false };
        return s;
      })
    );
    persistAsync('Update sermon', upsertSermonDb(merged));
    logAction('UPDATE_SERMON', `Updated sermon id ${id}`);
  };

  const deleteSermon = (id: string) => {
    const s = sermons.find(item => item.id === id);
    setSermons(prev => prev.filter(item => item.id !== id));
    persistAsync('Delete sermon', deleteSermonDb(id));
    logAction('DELETE_SERMON', `Deleted sermon "${s?.title || id}"`);
  };

  const addEvent = (newEvent: Omit<ChurchEvent, 'id' | 'rsvpCount'>) => {
    const ev: ChurchEvent = { ...newEvent, id: `evt-${Date.now()}`, rsvpCount: 0 };
    setEvents(prev => [...prev, ev]);
    persistAsync('Save event', upsertEventDb(ev));
    logAction('CREATE_EVENT', `Created event "${ev.title}"`);
  };

  const updateEvent = (id: string, updated: Partial<ChurchEvent>) => {
    const existing = events.find(e => e.id === id);
    if (!existing) return;
    const merged: ChurchEvent = { ...existing, ...updated };
    setEvents(prev => prev.map(e => (e.id === id ? merged : e)));
    persistAsync('Update event', upsertEventDb(merged));
    logAction('UPDATE_EVENT', `Updated event id ${id}`);
  };

  const deleteEvent = (id: string) => {
    const e = events.find(item => item.id === id);
    setEvents(prev => prev.filter(item => item.id !== id));
    persistAsync('Delete event', deleteEventDb(id));
    logAction('DELETE_EVENT', `Deleted event "${e?.title || id}"`);
  };

  const rsvpEvent = (id: string) => {
    setEvents(prev =>
      prev.map(e => (e.id === id ? { ...e, rsvpCount: (e.rsvpCount || 0) + 1 } : e))
    );
    if (isSupabaseConfigured) {
      void incrementEventRsvpRpc(id)
        .then(newCount => {
          if (typeof newCount === 'number') {
            setEvents(prev =>
              prev.map(e => (e.id === id ? { ...e, rsvpCount: newCount } : e))
            );
          }
        })
        .catch(err => reportSyncError('RSVP update failed', err));
    }
  };

  const addCalendar2027Event = (newEv: Omit<Calendar2027Event, 'id'>) => {
    const entry: Calendar2027Event = { ...newEv, id: `c27-${Date.now()}` };
    setCalendar2027Events(prev => [...prev, entry]);
    persistAsync('Save 2027 calendar event', upsertCalendar2027EventDb(entry));
    logAction('CREATE_CAL2027_EVENT', `Added 2027 calendar event "${entry.title}" (${entry.scope})`);
  };

  const updateCalendar2027Event = (id: string, updated: Partial<Calendar2027Event>) => {
    const existing = calendar2027Events.find(e => e.id === id);
    if (!existing) return;
    const merged: Calendar2027Event = { ...existing, ...updated };
    setCalendar2027Events(prev => prev.map(e => (e.id === id ? merged : e)));
    persistAsync('Update 2027 calendar event', upsertCalendar2027EventDb(merged));
    logAction('UPDATE_CAL2027_EVENT', `Updated 2027 calendar event ${id}`);
  };

  const deleteCalendar2027Event = (id: string) => {
    const target = calendar2027Events.find(e => e.id === id);
    setCalendar2027Events(prev => prev.filter(e => e.id !== id));
    persistAsync('Delete 2027 calendar event', deleteCalendar2027EventDb(id));
    logAction('DELETE_CAL2027_EVENT', `Deleted 2027 calendar event "${target?.title || id}"`);
  };

  const updateCalendar2027Settings = (next: Partial<Calendar2027Settings>) => {
    const updated: Calendar2027Settings = { ...calendar2027Settings, ...next };
    setCalendar2027Settings(updated);
    persistAsync('Save 2027 calendar settings', saveSiteSetting('calendar_2027_settings', updated));
    logAction('UPDATE_CAL2027_SETTINGS', `Updated 2027 calendar settings: ${Object.keys(next).join(', ')}`);
  };

  const addStaff = (member: Omit<StaffMember, 'id'>) => {
    const stf: StaffMember = { ...member, id: `stf-${Date.now()}` };
    const sortOrder = staff.length;
    setStaff(prev => [...prev, stf]);
    persistAsync('Save staff member', upsertStaffDb(stf, sortOrder));
    logAction('CREATE_STAFF', `Added staff member ${stf.name} (${stf.role})`);
  };

  const updateStaff = (id: string, member: Partial<StaffMember>) => {
    const existing = staff.find(s => s.id === id);
    if (!existing) return;
    const merged: StaffMember = { ...existing, ...member };
    setStaff(prev => prev.map(s => (s.id === id ? merged : s)));
    persistAsync('Update staff member', upsertStaffDb(merged));
    if (member.image !== undefined && existing.image && existing.image !== member.image) {
      persistAsync('Clean up old portrait', deleteChurchMediaByUrl(existing.image));
    }
    logAction('UPDATE_STAFF', `Updated staff member ${id}`);
  };

  const deleteStaff = (id: string) => {
    const stf = staff.find(s => s.id === id);
    setStaff(prev => prev.filter(s => s.id !== id));
    persistAsync('Delete staff member', deleteStaffDb(id));
    if (stf?.image) {
      persistAsync('Clean up portrait file', deleteChurchMediaByUrl(stf.image));
    }
    logAction('DELETE_STAFF', `Deleted staff member "${stf?.name || id}"`);
  };

  const addElder = (newElder: Omit<Elder, 'id'>) => {
    const el: Elder = { ...newElder, id: `eld-${Date.now()}` };
    const sortOrder = elders.length;
    setElders(prev => [...prev, el]);
    persistAsync('Save elder', upsertElderDb(el, sortOrder));
    logAction('CREATE_ELDER', `Added elder ${el.name} (${el.title})`);
  };

  const updateElder = (id: string, updated: Partial<Elder>) => {
    const existing = elders.find(e => e.id === id);
    if (!existing) return;
    const merged: Elder = { ...existing, ...updated };
    setElders(prev => prev.map(e => (e.id === id ? merged : e)));
    persistAsync('Update elder', upsertElderDb(merged));
    logAction('UPDATE_ELDER', `Updated elder ${merged.name}`);
  };

  const deleteElder = (id: string) => {
    const target = elders.find(e => e.id === id);
    setElders(prev => prev.filter(e => e.id !== id));
    persistAsync('Delete elder', deleteElderDb(id));
    logAction('DELETE_ELDER', `Deleted elder "${target?.name || id}"`);
  };

  const addMinistryLeader = (newLeader: Omit<MinistryLeaderItem, 'id'>) => {
    const ml: MinistryLeaderItem = { ...newLeader, id: `ml-${Date.now()}` };
    const sortOrder = ministryLeaders.length;
    setMinistryLeaders(prev => [...prev, ml]);
    persistAsync('Save ministry leader', upsertMinistryLeaderDb(ml, sortOrder));
    logAction('CREATE_MINISTRY_LEADER', `Added ministry leader ${ml.leader} (${ml.ministry})`);
  };

  const updateMinistryLeader = (id: string, updated: Partial<MinistryLeaderItem>) => {
    const existing = ministryLeaders.find(m => m.id === id);
    if (!existing) return;
    const merged: MinistryLeaderItem = { ...existing, ...updated };
    setMinistryLeaders(prev => prev.map(m => (m.id === id ? merged : m)));
    persistAsync('Update ministry leader', upsertMinistryLeaderDb(merged));
    logAction('UPDATE_MINISTRY_LEADER', `Updated ministry leader ${merged.leader}`);
  };

  const deleteMinistryLeader = (id: string) => {
    const target = ministryLeaders.find(m => m.id === id);
    setMinistryLeaders(prev => prev.filter(m => m.id !== id));
    persistAsync('Delete ministry leader', deleteMinistryLeaderDb(id));
    logAction('DELETE_MINISTRY_LEADER', `Deleted ministry leader "${target?.leader || id}"`);
  };

  const submitPrayerRequest = (
    req: Omit<PrayerRequest, 'id' | 'submittedAt' | 'status'>
  ) => {
    const p: PrayerRequest = {
      ...req,
      id: `pr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      status: 'new',
      submittedAt: new Date().toLocaleString()
    };
    setPrayerRequests(prev => [p, ...prev]);
    persistAsync('Submit prayer request', insertPrayerRequestDb(p));
  };

  const updatePrayerStatus = (
    id: string,
    status: 'new' | 'praying' | 'answered',
    notes?: string
  ) => {
    const existing = prayerRequests.find(p => p.id === id);
    const nextNotes = notes !== undefined ? notes : existing?.pastorNotes;
    setPrayerRequests(prev =>
      prev.map(p => (p.id === id ? { ...p, status, pastorNotes: nextNotes } : p))
    );
    persistAsync('Update prayer request', updatePrayerRequestDb(id, status, nextNotes));
    logAction('UPDATE_PRAYER', `Marked prayer request ${id} as ${status}`);
  };

  const deletePrayerRequest = (id: string) => {
    const target = prayerRequests.find(p => p.id === id);
    setPrayerRequests(prev => prev.filter(p => p.id !== id));
    persistAsync('Delete prayer request', deletePrayerRequestDb(id));
    logAction('DELETE_PRAYER', `Deleted prayer request from "${target?.requesterName || id}"`);
  };

  const submitContactMessage = (msg: Omit<ContactMessage, 'id' | 'submittedAt'>) => {
    const entry: ContactMessage = {
      ...msg,
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      isRead: false,
      submittedAt: new Date().toLocaleString()
    };
    setContactMessages(prev => [entry, ...prev]);
    persistAsync('Submit contact message', insertContactMessageDb(entry));
    if (msg.subject === 'prayer') {
      submitPrayerRequest({
        requesterName: `${msg.firstName} ${msg.lastName}`.trim() || 'Website Visitor',
        email: msg.email,
        phone: msg.phone,
        category: 'Other',
        requestText: msg.message,
        isConfidential: true
      });
    }
  };

  const toggleContactMessageRead = (id: string) => {
    const target = contactMessages.find(m => m.id === id);
    if (!target) return;
    const nextRead = !target.isRead;
    setContactMessages(prev => prev.map(m => (m.id === id ? { ...m, isRead: nextRead } : m)));
    persistAsync('Update message read state', updateContactMessageReadDb(id, nextRead));
  };

  const deleteContactMessage = (id: string) => {
    const target = contactMessages.find(m => m.id === id);
    setContactMessages(prev => prev.filter(m => m.id !== id));
    persistAsync('Delete contact message', deleteContactMessageDb(id));
    logAction('DELETE_MESSAGE', `Deleted inbox message from "${target?.email || id}"`);
  };

  const resetToDefaults = () => {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k));
    setUsers(initialUsers);
    setCurrentUser(initialUsers[0]);
    setFeatureFlags(initialFeatureFlags);
    setImages(initialImages);
    setSermons(initialSermons);
    setEvents(initialEvents);
    setStaff(initialStaff);
    setElders(initialElders);
    setMinistryLeaders(initialMinistryLeaders);
    setPrayerRequests(initialPrayerRequests);
    setContactMessages([]);
    setAuditLogs(initialAuditLogs);
    setCalendar2027Events(initialCalendar2027Events);
    setCalendar2027Settings(initialCalendar2027Settings);
    alert('System reset to default Hendrina Alliance Church state!');
  };

  const resolvedImages = images.map(img => ({ ...img, url: assetUrl(img.url) }));
  const resolvedSermons = sermons.map(s => ({ ...s, thumbnail: assetUrl(s.thumbnail) }));
  const resolvedEvents = events.map(e => ({ ...e, image: assetUrl(e.image) }));
  const resolvedStaff = staff.map(s => ({ ...s, image: assetUrl(s.image) }));
  const resolvedMinistries = ministries.map(m => ({ ...m, image: assetUrl(m.image) }));
  const resolvedAnnualEvents = annualEvents.map(a => ({ ...a, fallbackImage: assetUrl(a.fallbackImage) }));
  const resolvedFeaturedSermon = resolvedSermons.find(s => s.isFeatured) || resolvedSermons[0];
  const resolvedSelectedStaff = selectedStaff
    ? { ...selectedStaff, image: assetUrl(selectedStaff.image) }
    : null;

  return (
    <ChurchContext.Provider
      value={{
        backendMode,
        authLoading,
        isAdminAuthenticated,
        authError,
        signInAdmin,
        signOutAdmin,
        syncError,
        clearSyncError,
        currentUser,
        setCurrentUser,
        users,
        addUser,
        createAdminAccount,
        updateUserRole,
        toggleUserStatus,
        deleteUser,
        featureFlags,
        updateFeatureFlags,
        setHeroFormula,
        images: resolvedImages,
        addImage,
        deleteImage,
        replaceImageSlot,
        assignImageToSlot,
        getImageBySlot,
        sermons: resolvedSermons,
        featuredSermon: resolvedFeaturedSermon,
        addSermon,
        updateSermon,
        deleteSermon,
        events: resolvedEvents,
        addEvent,
        updateEvent,
        deleteEvent,
        rsvpEvent,
        calendar2027Events,
        addCalendar2027Event,
        updateCalendar2027Event,
        deleteCalendar2027Event,
        calendar2027Settings,
        updateCalendar2027Settings,
        staff: resolvedStaff,
        elders,
        ministryLeaders,
        regularPrograms,
        annualEvents: resolvedAnnualEvents,
        addStaff,
        updateStaff,
        deleteStaff,
        addElder,
        updateElder,
        deleteElder,
        addMinistryLeader,
        updateMinistryLeader,
        deleteMinistryLeader,
        values,
        beliefs,
        ministries: resolvedMinistries,
        prayerRequests,
        submitPrayerRequest,
        updatePrayerStatus,
        deletePrayerRequest,
        contactMessages,
        submitContactMessage,
        toggleContactMessageRead,
        deleteContactMessage,
        refreshAdminData,
        auditLogs,
        logAction,
        hasPermission,
        isPlanVisitOpen,
        planVisitPresetService,
        openPlanVisit: (presetService?: string) => {
          if (presetService) setPlanVisitPresetService(presetService);
          setIsPlanVisitOpen(true);
        },
        closePlanVisit: () => setIsPlanVisitOpen(false),
        sermonNotesAnswers,
        setSermonNoteAnswer,
        resetSermonNotes,
        isGiveOpen,
        openGive: () => setIsGiveOpen(true),
        closeGive: () => setIsGiveOpen(false),
        isPrayerOpen,
        openPrayer: () => setIsPrayerOpen(true),
        closePrayer: () => setIsPrayerOpen(false),
        selectedStaff: resolvedSelectedStaff,
        openStaffModal: member => setSelectedStaff(member),
        closeStaffModal: () => setSelectedStaff(null),
        resetToDefaults
      }}
    >
      {children}
    </ChurchContext.Provider>
  );
};

export const useChurch = () => {
  const context = useContext(ChurchContext);
  if (!context) {
    throw new Error('useChurch must be used within a ChurchProvider');
  }
  return context;
};
