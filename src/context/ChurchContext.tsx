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
  currentUser: User;
  setCurrentUser: (user: User) => void;
  users: User[];
  addUser: (user: Omit<User, 'id' | 'lastLogin'>) => void;
  updateUserRole: (userId: string, newRole: Role) => void;
  toggleUserStatus: (userId: string) => void;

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

  values: ChurchValue[];
  beliefs: ChurchBelief[];
  ministries: Ministry[];

  prayerRequests: PrayerRequest[];
  submitPrayerRequest: (request: Omit<PrayerRequest, 'id' | 'submittedAt' | 'status'>) => void;
  updatePrayerStatus: (id: string, status: 'new' | 'praying' | 'answered', notes?: string) => void;

  contactMessages: ContactMessage[];
  submitContactMessage: (msg: Omit<ContactMessage, 'id' | 'submittedAt'>) => void;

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
  cal2027Events: 'hac_v5_cal2027_events',
  cal2027Settings: 'hac_v5_cal2027_settings'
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

  const [users, setUsers] = useState<User[]>(() => loadStored(KEYS.users, initialUsers));
  const [currentUser, setCurrentUser] = useState<User>(() => {
    const stored = loadStored(KEYS.currentUser, initialUsers[0]);
    return initialUsers.find(u => u.id === stored.id) || initialUsers[0];
  });
  const [featureFlags, setFeatureFlags] = useState<FeatureFlags>(() =>
    loadStored(KEYS.features, initialFeatureFlags)
  );
  const [images, setImages] = useState<ImageAsset[]>(() =>
    loadStored<ImageAsset[]>(KEYS.images, initialImages)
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
  const [sermons, setSermons] = useState<Sermon[]>(() => loadStored(KEYS.sermons, initialSermons));
  const [events, setEvents] = useState<ChurchEvent[]>(() => loadStored(KEYS.events, initialEvents));
  const [calendar2027Events, setCalendar2027Events] = useState<Calendar2027Event[]>(() =>
    loadStored(KEYS.cal2027Events, initialCalendar2027Events)
  );
  const [calendar2027Settings, setCalendar2027Settings] = useState<Calendar2027Settings>(() =>
    loadStored(KEYS.cal2027Settings, initialCalendar2027Settings)
  );
  const [staff, setStaff] = useState<StaffMember[]>(() => loadStored(KEYS.staff, initialStaff));
  const [elders] = useState<Elder[]>(initialElders);
  const [ministryLeaders] = useState<MinistryLeaderItem[]>(initialMinistryLeaders);
  const [regularPrograms] = useState<RegularProgram[]>(initialRegularPrograms);
  const [annualEvents] = useState<AnnualEvent[]>(initialAnnualEvents);
  const [values] = useState<ChurchValue[]>(initialValues);
  const [beliefs] = useState<ChurchBelief[]>(initialBeliefs);
  const [ministries] = useState<Ministry[]>(initialMinistries);
  const [prayerRequests, setPrayerRequests] = useState<PrayerRequest[]>(() =>
    loadStored(KEYS.prayers, initialPrayerRequests)
  );
  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() =>
    loadStored(KEYS.messages, [])
  );
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() =>
    loadStored(KEYS.audit, initialAuditLogs)
  );

  const [isPlanVisitOpen, setIsPlanVisitOpen] = useState(false);
  const [planVisitPresetService, setPlanVisitPresetService] = useState('9am');
  const [sermonNotesAnswers, setSermonNotesAnswers] = useState<
    Record<string, Record<string, string>>
  >(() => loadStored(KEYS.sermonNotes, {}));
  const [isGiveOpen, setIsGiveOpen] = useState(false);
  const [isPrayerOpen, setIsPrayerOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);

  useEffect(() => {
    localStorage.setItem(KEYS.users, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(KEYS.currentUser, JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem(KEYS.features, JSON.stringify(featureFlags));
  }, [featureFlags]);

  useEffect(() => {
    localStorage.setItem(KEYS.images, JSON.stringify(images));
  }, [images]);

  useEffect(() => {
    localStorage.setItem(KEYS.sermons, JSON.stringify(sermons));
  }, [sermons]);

  useEffect(() => {
    localStorage.setItem(KEYS.events, JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem(KEYS.staff, JSON.stringify(staff));
  }, [staff]);

  useEffect(() => {
    localStorage.setItem(KEYS.prayers, JSON.stringify(prayerRequests));
  }, [prayerRequests]);

  useEffect(() => {
    localStorage.setItem(KEYS.messages, JSON.stringify(contactMessages));
  }, [contactMessages]);

  useEffect(() => {
    localStorage.setItem(KEYS.audit, JSON.stringify(auditLogs));
  }, [auditLogs]);

  useEffect(() => {
    localStorage.setItem(KEYS.sermonNotes, JSON.stringify(sermonNotesAnswers));
  }, [sermonNotesAnswers]);

  useEffect(() => {
    localStorage.setItem(KEYS.cal2027Events, JSON.stringify(calendar2027Events));
  }, [calendar2027Events]);

  useEffect(() => {
    localStorage.setItem(KEYS.cal2027Settings, JSON.stringify(calendar2027Settings));
  }, [calendar2027Settings]);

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
      id: `log-${Date.now()}`,
      timestamp: new Date().toLocaleString(),
      userId: currentUser.id,
      userName: currentUser.name,
      userRole: currentUser.role,
      action,
      details
    };
    setAuditLogs(prev => [newLog, ...prev]);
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
    logAction('CREATE_USER', `Created user ${user.name} (${user.email}) with role ${user.role}`);
  };

  const updateUserRole = (userId: string, newRole: Role) => {
    setUsers(prev => prev.map(u => (u.id === userId ? { ...u, role: newRole } : u)));
    if (currentUser.id === userId) {
      setCurrentUser(prev => ({ ...prev, role: newRole }));
    }
    const target = users.find(u => u.id === userId);
    logAction('UPDATE_ROLE', `Updated role for ${target?.name || userId} to ${newRole}`);
  };

  const toggleUserStatus = (userId: string) => {
    setUsers(prev =>
      prev.map(u => {
        if (u.id === userId) {
          const nextStatus = u.status === 'active' ? 'suspended' : 'active';
          logAction('TOGGLE_USER_STATUS', `Set status of ${u.name} to ${nextStatus}`);
          return { ...u, status: nextStatus };
        }
        return u;
      })
    );
  };

  const updateFeatureFlags = (newFlags: Partial<FeatureFlags>) => {
    setFeatureFlags(prev => {
      const updated = { ...prev, ...newFlags };
      logAction('UPDATE_FEATURE_FLAGS', `Changed feature flags: ${Object.keys(newFlags).join(', ')}`);
      return updated;
    });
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
    logAction('UPLOAD_IMAGE', `Uploaded new image "${img.title}" in category ${img.category}`);
  };

  const deleteImage = (imageId: string) => {
    const img = images.find(i => i.id === imageId);
    setImages(prev => prev.filter(i => i.id !== imageId));
    logAction('DELETE_IMAGE', `Deleted image "${img?.title || imageId}"`);
  };

  const replaceImageSlot = (targetSlot: string, newUrl: string) => {
    setImages(prev =>
      prev.map(img => (img.targetSlot === targetSlot ? { ...img, url: newUrl } : img))
    );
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
    logAction('CREATE_SERMON', `Added sermon "${s.title}" by ${s.speaker}`);
  };

  const updateSermon = (id: string, updated: Partial<Sermon>) => {
    setSermons(prev =>
      prev.map(s => {
        if (s.id === id) return { ...s, ...updated };
        if (updated.isFeatured) return { ...s, isFeatured: false };
        return s;
      })
    );
    logAction('UPDATE_SERMON', `Updated sermon id ${id}`);
  };

  const deleteSermon = (id: string) => {
    const s = sermons.find(item => item.id === id);
    setSermons(prev => prev.filter(item => item.id !== id));
    logAction('DELETE_SERMON', `Deleted sermon "${s?.title || id}"`);
  };

  const addEvent = (newEvent: Omit<ChurchEvent, 'id' | 'rsvpCount'>) => {
    const ev: ChurchEvent = { ...newEvent, id: `evt-${Date.now()}`, rsvpCount: 0 };
    setEvents(prev => [...prev, ev]);
    logAction('CREATE_EVENT', `Created event "${ev.title}"`);
  };

  const updateEvent = (id: string, updated: Partial<ChurchEvent>) => {
    setEvents(prev => prev.map(e => (e.id === id ? { ...e, ...updated } : e)));
    logAction('UPDATE_EVENT', `Updated event id ${id}`);
  };

  const deleteEvent = (id: string) => {
    const e = events.find(item => item.id === id);
    setEvents(prev => prev.filter(item => item.id !== id));
    logAction('DELETE_EVENT', `Deleted event "${e?.title || id}"`);
  };

  const rsvpEvent = (id: string) => {
    setEvents(prev =>
      prev.map(e => (e.id === id ? { ...e, rsvpCount: (e.rsvpCount || 0) + 1 } : e))
    );
  };

  const addCalendar2027Event = (newEv: Omit<Calendar2027Event, 'id'>) => {
    const entry: Calendar2027Event = { ...newEv, id: `c27-${Date.now()}` };
    setCalendar2027Events(prev => [...prev, entry]);
    logAction('CREATE_CAL2027_EVENT', `Added 2027 calendar event "${entry.title}" (${entry.scope})`);
  };

  const updateCalendar2027Event = (id: string, updated: Partial<Calendar2027Event>) => {
    setCalendar2027Events(prev => prev.map(e => (e.id === id ? { ...e, ...updated } : e)));
    logAction('UPDATE_CAL2027_EVENT', `Updated 2027 calendar event ${id}`);
  };

  const deleteCalendar2027Event = (id: string) => {
    const target = calendar2027Events.find(e => e.id === id);
    setCalendar2027Events(prev => prev.filter(e => e.id !== id));
    logAction('DELETE_CAL2027_EVENT', `Deleted 2027 calendar event "${target?.title || id}"`);
  };

  const updateCalendar2027Settings = (next: Partial<Calendar2027Settings>) => {
    setCalendar2027Settings(prev => ({ ...prev, ...next }));
    logAction('UPDATE_CAL2027_SETTINGS', `Updated 2027 calendar settings: ${Object.keys(next).join(', ')}`);
  };

  const addStaff = (member: Omit<StaffMember, 'id'>) => {
    const stf: StaffMember = { ...member, id: `stf-${Date.now()}` };
    setStaff(prev => [...prev, stf]);
    logAction('CREATE_STAFF', `Added staff member ${stf.name} (${stf.role})`);
  };

  const updateStaff = (id: string, member: Partial<StaffMember>) => {
    setStaff(prev => prev.map(s => (s.id === id ? { ...s, ...member } : s)));
    logAction('UPDATE_STAFF', `Updated staff member ${id}`);
  };

  const deleteStaff = (id: string) => {
    const stf = staff.find(s => s.id === id);
    setStaff(prev => prev.filter(s => s.id !== id));
    logAction('DELETE_STAFF', `Deleted staff member "${stf?.name || id}"`);
  };

  const submitPrayerRequest = (
    req: Omit<PrayerRequest, 'id' | 'submittedAt' | 'status'>
  ) => {
    const p: PrayerRequest = {
      ...req,
      id: `pr-${Date.now()}`,
      status: 'new',
      submittedAt: new Date().toLocaleString()
    };
    setPrayerRequests(prev => [p, ...prev]);
  };

  const updatePrayerStatus = (
    id: string,
    status: 'new' | 'praying' | 'answered',
    notes?: string
  ) => {
    setPrayerRequests(prev =>
      prev.map(p => (p.id === id ? { ...p, status, pastorNotes: notes || p.pastorNotes } : p))
    );
    logAction('UPDATE_PRAYER', `Marked prayer request ${id} as ${status}`);
  };

  const submitContactMessage = (msg: Omit<ContactMessage, 'id' | 'submittedAt'>) => {
    const entry: ContactMessage = {
      ...msg,
      id: `msg-${Date.now()}`,
      submittedAt: new Date().toLocaleString()
    };
    setContactMessages(prev => [entry, ...prev]);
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

  const resetToDefaults = () => {
    Object.values(KEYS).forEach(k => localStorage.removeItem(k));
    setUsers(initialUsers);
    setCurrentUser(initialUsers[0]);
    setFeatureFlags(initialFeatureFlags);
    setImages(initialImages);
    setSermons(initialSermons);
    setEvents(initialEvents);
    setStaff(initialStaff);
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
        currentUser,
        setCurrentUser,
        users,
        addUser,
        updateUserRole,
        toggleUserStatus,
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
        values,
        beliefs,
        ministries: resolvedMinistries,
        prayerRequests,
        submitPrayerRequest,
        updatePrayerStatus,
        contactMessages,
        submitContactMessage,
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
