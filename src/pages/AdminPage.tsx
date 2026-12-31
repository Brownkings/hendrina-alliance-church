import React, { useEffect, useState } from 'react';
import {
  ToggleLeft,
  ToggleRight,
  Image as ImageIcon,
  Users,
  UserCheck,
  Video,
  Calendar,
  CalendarDays,
  Heart,
  Mail,
  Upload,
  Trash2,
  Plus,
  X,
  CheckCircle,
  Lock,
  Eye,
  Activity,
  RotateCcw,
  ExternalLink,
  Shield,
  ChevronRight,
  Sparkles,
  Layers,
  Clock,
  Music,
  Star,
  Pencil,
  Search,
  MessageSquarePlus,
  Save,
  LogOut,
  AlertCircle,
  Loader2,
  RefreshCw,
  MailOpen
} from 'lucide-react';
import { useChurch, Permission } from '../context/ChurchContext';
import { uploadChurchMedia } from '../lib/supabaseStorage';
import { checkAdminApiStatus } from '../lib/supabaseData';
import { AdminAuthGate } from '../components/admin/AdminAuthGate';
import {
  Role,
  HeroFormula,
  ImageAsset,
  ChurchEvent,
  StaffMember,
  Elder,
  MinistryLeaderItem,
  Sermon,
  FillBlankItem
} from '../types';
import { IMAGE_SLOTS } from '../data/initialData';
import { ChurchLogo } from '../components/common/ChurchLogo';
import { ChurchCalendar2027Studio } from '../components/admin/ChurchCalendar2027';
import { LeaderAvatar, isRealPortrait } from '../components/common/LeaderAvatar';
import { OptimizedImage } from '../components/ui/OptimizedImage';
import { DirectionalButton } from '../components/ui/DirectionalButton';
import { SplitButton } from '../components/ui/SplitButton';
import { SelectableCard } from '../components/ui/SelectableCard';
import { DrawnInput, DrawnSelect, ResizingTextarea } from '../components/ui/FormFields';
import { ExpandableSurface } from '../components/ui/ExpandableSurface';
import { BlurIconSwap } from '../components/ui/BlurIconSwap';
import { SuccessPulse } from '../components/ui/SuccessPulse';
import { RubberBandStrip } from '../components/ui/RubberBandStrip';
import { AssembledLink } from '../components/ui/AssembledLink';
import { useInteractionFrequency } from '../hooks/useInteractionFrequency';

interface AdminPageProps {
  onNavigateHome: () => void;
}

type AdminTab =
  | 'features'
  | 'images'
  | 'sermons'
  | 'events'
  | 'calendar2027'
  | 'staff'
  | 'prayers'
  | 'messages'
  | 'rbac'
  | 'logs';

interface NavItemConfig {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  reqPerm?: Permission;
  badge?: number;
  badgeTone?: 'alliance' | 'crimson';
}

interface NavGroupConfig {
  label: string;
  items: NavItemConfig[];
}

const ROLE_LABELS: Record<Role, string> = {
  super_admin: 'Super Admin',
  pastor_editor: 'Pastor / Editor',
  media_manager: 'Media Manager',
  ministry_leader: 'Ministry Leader'
};

const EVENT_CATEGORIES: ChurchEvent['category'][] = [
  'Sunday Service',
  'Prayer & Intercession',
  'Outreach',
  'Youth',
  'Women',
  'Men',
  'Family',
  'Leadership'
];

const STAFF_DEPARTMENTS: StaffMember['department'][] = [
  'Pastoral',
  'Youth',
  'Kids',
  'Women',
  'Worship',
  'Outreach',
  'Operations'
];

const EMPTY_SERMON_FORM = {
  title: '',
  series: '',
  speaker: '',
  speakerRole: 'Pastor',
  date: new Date().toISOString().split('T')[0],
  scripture: '',
  topic: '',
  videoUrl: '',
  audioUrl: '',
  thumbnail: '/images/worship-service.jpg',
  summary: '',
  isFeatured: false,
  fillInTheBlankNotes: [] as FillBlankItem[]
};

const EMPTY_EVENT_FORM = {
  title: '',
  category: 'Sunday Service' as ChurchEvent['category'],
  date: new Date().toISOString().split('T')[0],
  time: '09:00',
  location: 'Main Sanctuary',
  speakerOrLeader: '',
  capacity: '',
  image: '/images/community-fellowship.jpg',
  summary: '',
  isFeatured: false
};

const EMPTY_ELDER_FORM = {
  name: '',
  title: 'Elder',
  bio: ''
};

const EMPTY_MINISTRY_LEADER_FORM = {
  ministry: '',
  leader: '',
  iconName: 'Users' as MinistryLeaderItem['iconName'],
  description: ''
};

const MONTH_SHORT_LABELS = [
  'JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN',
  'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'
];

function deriveDateParts(isoDate: string): { day?: string; month?: string; year?: string } {
  const m = isoDate.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return {};
  const monthIdx = Number(m[2]) - 1;
  return {
    year: m[1],
    month: MONTH_SHORT_LABELS[monthIdx] || undefined,
    day: String(Number(m[3]))
  };
}

const EMPTY_STAFF_FORM = {
  name: '',
  role: '',
  department: 'Pastoral' as StaffMember['department'],
  image: '',
  email: '',
  phone: '',
  officeHours: '',
  favoriteScripture: '',
  yearsOfService: '1',
  summary: '',
  isSeniorPastor: false
};

function resizePortraitFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = () => {
      const dataUrl = reader.result as string;
      const img = new Image();
      img.onerror = () => resolve(dataUrl);
      img.onload = () => {
        try {
          const maxDim = 480;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(dataUrl);
            return;
          }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        } catch {
          resolve(dataUrl);
        }
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

export const AdminPage: React.FC<AdminPageProps> = ({ onNavigateHome }) => {
  const {
    backendMode,
    authLoading,
    isAdminAuthenticated,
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
    images,
    addImage,
    deleteImage,
    assignImageToSlot,
    sermons,
    addSermon,
    updateSermon,
    deleteSermon,
    events,
    addEvent,
    updateEvent,
    deleteEvent,
    calendar2027Events,
    staff,
    elders,
    ministryLeaders,
    addStaff,
    updateStaff,
    deleteStaff,
    addElder,
    updateElder,
    deleteElder,
    addMinistryLeader,
    updateMinistryLeader,
    deleteMinistryLeader,
    prayerRequests,
    updatePrayerStatus,
    deletePrayerRequest,
    contactMessages,
    toggleContactMessageRead,
    deleteContactMessage,
    refreshAdminData,
    auditLogs,
    hasPermission,
    resetToDefaults,
    getImageBySlot
  } = useChurch();

  const logoUrl = getImageBySlot('Church Logo', '/images/tacsa-logo.png');
  const navFreq = useInteractionFrequency('admin-nav');

  const [activeTab, setActiveTab] = useState<AdminTab>('features');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastPulseKey, setToastPulseKey] = useState(0);

  // Media state
  const [showUploadPanel, setShowUploadPanel] = useState(false);
  const [newImageTitle, setNewImageTitle] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newImageSize, setNewImageSize] = useState('Custom');
  const [uploadingMedia, setUploadingMedia] = useState(false);
  const [uploadingPortrait, setUploadingPortrait] = useState(false);
  const [newImageCategory, setNewImageCategory] = useState<ImageAsset['category']>('hero');
  const [newImageSlot, setNewImageSlot] = useState('');
  const [imageCategoryFilter, setImageCategoryFilter] = useState('all');
  const [imageSearch, setImageSearch] = useState('');

  // Sermons state
  const [showSermonForm, setShowSermonForm] = useState(false);
  const [editingSermonId, setEditingSermonId] = useState<string | null>(null);
  const [sermonForm, setSermonForm] = useState(EMPTY_SERMON_FORM);
  const [sermonSearch, setSermonSearch] = useState('');

  // Events state
  const [showEventForm, setShowEventForm] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [eventForm, setEventForm] = useState(EMPTY_EVENT_FORM);
  const [eventSearch, setEventSearch] = useState('');

  // Staff & Leadership sub-tabs state
  const [leadershipSubTab, setLeadershipSubTab] = useState<'staff' | 'elders' | 'ministries'>('staff');
  const [showStaffForm, setShowStaffForm] = useState(false);
  const [editingStaffId, setEditingStaffId] = useState<string | null>(null);
  const [staffForm, setStaffForm] = useState(EMPTY_STAFF_FORM);
  const [staffSearch, setStaffSearch] = useState('');

  const [showElderForm, setShowElderForm] = useState(false);
  const [editingElderId, setEditingElderId] = useState<string | null>(null);
  const [elderForm, setElderForm] = useState(EMPTY_ELDER_FORM);

  const [showMinistryForm, setShowMinistryForm] = useState(false);
  const [editingMinistryId, setEditingMinistryId] = useState<string | null>(null);
  const [ministryForm, setMinistryForm] = useState(EMPTY_MINISTRY_LEADER_FORM);

  // Media upload helpers for sermon & event forms
  const [uploadingSermonThumb, setUploadingSermonThumb] = useState(false);
  const [uploadingEventImg, setUploadingEventImg] = useState(false);

  // Announcement bar draft state (saves explicitly instead of on every keystroke)
  const [annDraft, setAnnDraft] = useState({
    announcementText: featureFlags.announcementText,
    announcementLinkText: featureFlags.announcementLinkText,
    announcementUrl: featureFlags.announcementUrl
  });

  useEffect(() => {
    setAnnDraft({
      announcementText: featureFlags.announcementText,
      announcementLinkText: featureFlags.announcementLinkText,
      announcementUrl: featureFlags.announcementUrl
    });
  }, [
    featureFlags.announcementText,
    featureFlags.announcementLinkText,
    featureFlags.announcementUrl
  ]);

  // Prayers & Inbox state
  const [prayerFilter, setPrayerFilter] = useState<'all' | 'new' | 'praying' | 'answered'>('all');
  const [openNoteId, setOpenNoteId] = useState<string | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [confirmPrayerDeleteId, setConfirmPrayerDeleteId] = useState<string | null>(null);
  const [confirmMessageDeleteId, setConfirmMessageDeleteId] = useState<string | null>(null);
  const [refreshingInbox, setRefreshingInbox] = useState(false);

  // Users / RBAC state
  const [authApiConfigured, setAuthApiConfigured] = useState<boolean>(false);
  const [showUserForm, setShowUserForm] = useState(false);
  const [creatingUser, setCreatingUser] = useState(false);
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserPassword, setNewUserPassword] = useState('');
  const [newUserTitle, setNewUserTitle] = useState('Church Leader');
  const [newUserRole, setNewUserRole] = useState<Role>('pastor_editor');
  const [confirmUserDeleteId, setConfirmUserDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (backendMode !== 'supabase' || !isAdminAuthenticated) return;
    void checkAdminApiStatus().then(setAuthApiConfigured);
  }, [backendMode, isAdminAuthenticated]);

  // Logs state
  const [logSearch, setLogSearch] = useState('');

  const notify = (msg: string) => {
    setToastMessage(msg);
    setToastPulseKey(k => k + 1);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(t);
  }, [toastMessage, toastPulseKey]);

  useEffect(() => {
    if (!sidebarOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [sidebarOpen]);

  const newPrayerCount = prayerRequests.filter(p => p.status === 'new').length;
  const unreadMessageCount = contactMessages.filter(m => !m.isRead).length;
  const totalRsvps = events.reduce((sum, ev) => sum + (ev.rsvpCount || 0), 0);

  const navGroups: NavGroupConfig[] = [
    {
      label: 'Site & Experience',
      items: [
        {
          id: 'features',
          label: 'Features & Layout',
          icon: ToggleRight,
          reqPerm: 'toggle_features'
        },
        {
          id: 'images',
          label: 'Media & Images',
          icon: ImageIcon,
          reqPerm: 'manage_images',
          badge: images.length,
          badgeTone: 'alliance'
        }
      ]
    },
    {
      label: 'Ministry & Content',
      items: [
        {
          id: 'sermons',
          label: 'Sermons',
          icon: Video,
          reqPerm: 'manage_sermons',
          badge: sermons.length,
          badgeTone: 'alliance'
        },
        {
          id: 'events',
          label: 'Events',
          icon: Calendar,
          reqPerm: 'manage_events',
          badge: events.length,
          badgeTone: 'alliance'
        },
        {
          id: 'calendar2027',
          label: '2027 Calendar',
          icon: CalendarDays,
          reqPerm: 'manage_events',
          badge: calendar2027Events.length,
          badgeTone: 'alliance'
        },
        {
          id: 'staff',
          label: 'Staff & Leaders',
          icon: UserCheck,
          reqPerm: 'manage_staff',
          badge: staff.length,
          badgeTone: 'alliance'
        },
        {
          id: 'prayers',
          label: 'Prayer Queue',
          icon: Heart,
          reqPerm: 'manage_prayers',
          badge: newPrayerCount > 0 ? newPrayerCount : prayerRequests.length,
          badgeTone: newPrayerCount > 0 ? 'crimson' : 'alliance'
        },
        {
          id: 'messages',
          label: 'Inbox Messages',
          icon: Mail,
          badge: unreadMessageCount > 0 ? unreadMessageCount : contactMessages.length,
          badgeTone: unreadMessageCount > 0 ? 'crimson' : 'alliance'
        }
      ]
    },
    {
      label: 'Access & System',
      items: [
        {
          id: 'rbac',
          label: 'Roles & Users',
          icon: Users,
          reqPerm: 'manage_users',
          badge: users.length,
          badgeTone: 'alliance'
        },
        {
          id: 'logs',
          label: 'Audit Log',
          icon: Activity,
          reqPerm: 'view_audit_logs',
          badge: auditLogs.length,
          badgeTone: 'alliance'
        }
      ]
    }
  ];

  const allItems = navGroups.flatMap(g => g.items.map(item => ({ ...item, group: g.label })));
  const currentMeta = allItems.find(i => i.id === activeTab) || allItems[0];

  const handleSelectTab = (tab: AdminTab) => {
    navFreq.record();
    setActiveTab(tab);
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // --- Media handlers ---
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (backendMode === 'supabase') {
      setUploadingMedia(true);
      try {
        const { url, sizeLabel } = await uploadChurchMedia(file, 'media');
        setNewImageUrl(url);
        setNewImageSize(sizeLabel);
        notify(`Uploaded "${file.name}" (${sizeLabel})`);
      } catch (err) {
        notify(`Upload failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
      } finally {
        setUploadingMedia(false);
      }
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setNewImageUrl(reader.result as string);
      setNewImageSize(`${Math.max(1, Math.round(file.size / 1024))} KB`);
    };
    reader.readAsDataURL(file);
  };

  const handleAddImage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImageTitle || !newImageUrl) return;
    addImage({
      title: newImageTitle,
      url: newImageUrl,
      category: newImageCategory,
      targetSlot: newImageSlot || undefined,
      description: `Uploaded via Admin Console by ${currentUser.name}`,
      size: newImageSize || 'Custom'
    });
    notify(`Added "${newImageTitle}"`);
    setNewImageTitle('');
    setNewImageUrl('');
    setNewImageSize('Custom');
    setNewImageSlot('');
    setShowUploadPanel(false);
  };

  // --- Sermon handlers ---
  const handleStartEditSermon = (s: Sermon) => {
    setEditingSermonId(s.id);
    setSermonForm({
      title: s.title,
      series: s.series,
      speaker: s.speaker,
      speakerRole: s.speakerRole,
      date: s.date,
      scripture: s.scripture,
      topic: s.topic,
      videoUrl: s.videoUrl,
      audioUrl: s.audioUrl,
      thumbnail: s.thumbnail || '/images/worship-service.jpg',
      summary: s.summary,
      isFeatured: Boolean(s.isFeatured),
      fillInTheBlankNotes: s.fillInTheBlankNotes ? [...s.fillInTheBlankNotes] : []
    });
    setShowSermonForm(true);
  };

  const handleSaveSermon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sermonForm.title.trim() || !sermonForm.speaker.trim()) return;
    const cleanedNotes = sermonForm.fillInTheBlankNotes.filter(
      n => n.prefixText.trim() || n.blankAnswer.trim() || n.suffixText.trim()
    );
    const thumb = sermonForm.thumbnail.trim() || '/images/worship-service.jpg';
    if (editingSermonId) {
      updateSermon(editingSermonId, {
        ...sermonForm,
        thumbnail: thumb,
        fullDescription: sermonForm.summary,
        fillInTheBlankNotes: cleanedNotes
      });
      notify(`Updated sermon "${sermonForm.title}"`);
    } else {
      addSermon({
        ...sermonForm,
        thumbnail: thumb,
        fullDescription: sermonForm.summary,
        fillInTheBlankNotes: cleanedNotes
      });
      notify(`Added sermon "${sermonForm.title}"`);
    }
    setSermonForm(EMPTY_SERMON_FORM);
    setEditingSermonId(null);
    setShowSermonForm(false);
  };

  // --- Event handlers ---
  const handleStartEditEvent = (ev: ChurchEvent) => {
    setEditingEventId(ev.id);
    setEventForm({
      title: ev.title,
      category: ev.category,
      date: ev.date,
      time: ev.time,
      location: ev.location,
      speakerOrLeader: ev.speakerOrLeader,
      capacity: ev.capacity ? String(ev.capacity) : '',
      image: ev.image || '/images/community-fellowship.jpg',
      summary: ev.summary,
      isFeatured: Boolean(ev.isFeatured)
    });
    setShowEventForm(true);
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eventForm.title.trim()) return;
    const cap = eventForm.capacity ? Number(eventForm.capacity) : undefined;
    const dateParts = deriveDateParts(eventForm.date);
    const eventImg = eventForm.image.trim() || '/images/community-fellowship.jpg';
    if (editingEventId) {
      updateEvent(editingEventId, {
        title: eventForm.title,
        category: eventForm.category,
        date: eventForm.date,
        ...dateParts,
        time: eventForm.time,
        location: eventForm.location,
        speakerOrLeader: eventForm.speakerOrLeader,
        capacity: cap,
        image: eventImg,
        summary: eventForm.summary,
        fullDetails: eventForm.summary,
        isFeatured: eventForm.isFeatured
      });
      notify(`Updated event "${eventForm.title}"`);
    } else {
      addEvent({
        title: eventForm.title,
        category: eventForm.category,
        date: eventForm.date,
        ...dateParts,
        time: eventForm.time,
        location: eventForm.location,
        speakerOrLeader: eventForm.speakerOrLeader || currentUser.name,
        capacity: cap,
        summary: eventForm.summary,
        fullDetails: eventForm.summary,
        image: eventImg,
        isFeatured: eventForm.isFeatured
      });
      notify(`Added event "${eventForm.title}"`);
    }
    setEventForm(EMPTY_EVENT_FORM);
    setEditingEventId(null);
    setShowEventForm(false);
  };

  // --- Staff handlers ---
  const handleStartEditStaff = (m: StaffMember) => {
    setEditingStaffId(m.id);
    setStaffForm({
      name: m.name,
      role: m.role,
      department: m.department,
      image: isRealPortrait(m.image) ? m.image : '',
      email: m.email,
      phone: m.phone,
      officeHours: m.officeHours || '',
      favoriteScripture: m.favoriteScripture,
      yearsOfService: String(m.yearsOfService || 1),
      summary: m.summary,
      isSeniorPastor: Boolean(m.isSeniorPastor)
    });
    setShowStaffForm(true);
  };

  const handleSaveStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffForm.name.trim() || !staffForm.role.trim()) return;
    const years = Math.max(0, Number(staffForm.yearsOfService) || 0);
    const portraitUrl = staffForm.image.trim() || '/images/tacsa-logo.png';
    if (editingStaffId) {
      updateStaff(editingStaffId, {
        name: staffForm.name,
        role: staffForm.role,
        department: staffForm.department,
        image: portraitUrl,
        email: staffForm.email,
        phone: staffForm.phone,
        officeHours: staffForm.officeHours || undefined,
        favoriteScripture: staffForm.favoriteScripture,
        yearsOfService: years,
        summary: staffForm.summary,
        about: staffForm.summary,
        isSeniorPastor: staffForm.isSeniorPastor
      });
      notify(`Updated "${staffForm.name}"`);
    } else {
      addStaff({
        name: staffForm.name,
        role: staffForm.role,
        department: staffForm.department,
        image: portraitUrl,
        email: staffForm.email,
        phone: staffForm.phone,
        officeHours: staffForm.officeHours || undefined,
        summary: staffForm.summary,
        about: staffForm.summary,
        favoriteScripture: staffForm.favoriteScripture,
        yearsOfService: years,
        isSeniorPastor: staffForm.isSeniorPastor
      });
      notify(`Added leader "${staffForm.name}"`);
    }
    setStaffForm(EMPTY_STAFF_FORM);
    setEditingStaffId(null);
    setShowStaffForm(false);
  };

  // --- Elder & Ministry Leader handlers ---
  const handleSaveElder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!elderForm.name.trim()) return;
    if (editingElderId) {
      updateElder(editingElderId, {
        name: elderForm.name.trim(),
        title: elderForm.title.trim() || 'Elder',
        bio: elderForm.bio.trim()
      });
      notify(`Updated elder "${elderForm.name.trim()}"`);
    } else {
      addElder({
        name: elderForm.name.trim(),
        title: elderForm.title.trim() || 'Elder',
        bio: elderForm.bio.trim()
      });
      notify(`Added elder "${elderForm.name.trim()}"`);
    }
    setElderForm(EMPTY_ELDER_FORM);
    setEditingElderId(null);
    setShowElderForm(false);
  };

  const handleSaveMinistryLeader = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ministryForm.ministry.trim() || !ministryForm.leader.trim()) return;
    if (editingMinistryId) {
      updateMinistryLeader(editingMinistryId, {
        ministry: ministryForm.ministry.trim(),
        leader: ministryForm.leader.trim(),
        iconName: ministryForm.iconName,
        description: ministryForm.description.trim()
      });
      notify(`Updated "${ministryForm.ministry.trim()}"`);
    } else {
      addMinistryLeader({
        ministry: ministryForm.ministry.trim(),
        leader: ministryForm.leader.trim(),
        iconName: ministryForm.iconName,
        description: ministryForm.description.trim()
      });
      notify(`Added "${ministryForm.ministry.trim()}"`);
    }
    setMinistryForm(EMPTY_MINISTRY_LEADER_FORM);
    setEditingMinistryId(null);
    setShowMinistryForm(false);
  };

  // --- User handlers ---
  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName.trim() || !newUserEmail.trim()) return;

    if (backendMode === 'supabase' && authApiConfigured) {
      if (newUserPassword.length < 8) {
        notify('Password must be at least 8 characters');
        return;
      }
      setCreatingUser(true);
      const { error } = await createAdminAccount({
        name: newUserName.trim(),
        email: newUserEmail.trim(),
        role: newUserRole,
        title: newUserTitle.trim() || 'Church Leader',
        password: newUserPassword
      });
      setCreatingUser(false);
      if (error) {
        notify(`Could not create account: ${error}`);
        return;
      }
      notify(`Created login for ${newUserName.trim()} (${ROLE_LABELS[newUserRole]})`);
    } else {
      addUser({
        name: newUserName.trim(),
        email: newUserEmail.trim(),
        role: newUserRole,
        title: newUserTitle.trim() || 'Church Leader',
        avatar: '/images/tacsa-logo.png',
        status: 'active'
      });
      notify(
        backendMode === 'supabase'
          ? `Added profile for ${newUserName.trim()} (create Auth login in Supabase Dashboard or set SUPABASE_SECRET_KEY on Render)`
          : `Added ${newUserName.trim()} (${ROLE_LABELS[newUserRole]})`
      );
    }

    setNewUserName('');
    setNewUserEmail('');
    setNewUserPassword('');
    setNewUserTitle('Church Leader');
    setShowUserForm(false);
  };

  const handleRefreshInbox = async () => {
    setRefreshingInbox(true);
    await refreshAdminData();
    setRefreshingInbox(false);
    notify('Synced latest submissions from Supabase');
  };

  // --- Contextual primary action in top bar ---
  const renderPrimaryAction = () => {
    if (activeTab === 'images' && hasPermission('manage_images')) {
      return (
        <DirectionalButton
          variant={showUploadPanel ? 'outline-alliance' : 'crimson'}
          size="sm"
          className="h-9 px-3 text-xs whitespace-nowrap"
          onClick={() => setShowUploadPanel(v => !v)}
        >
          <BlurIconSwap
            active={showUploadPanel}
            idleIcon={<Plus className="w-3.5 h-3.5" />}
            activeIcon={<X className="w-3.5 h-3.5" />}
            className="w-3.5 h-3.5"
          />
          <span>{showUploadPanel ? 'Close' : 'Add Media'}</span>
        </DirectionalButton>
      );
    }
    if (activeTab === 'sermons' && hasPermission('manage_sermons')) {
      return (
        <DirectionalButton
          variant={showSermonForm ? 'outline-alliance' : 'crimson'}
          size="sm"
          className="h-9 px-3 text-xs whitespace-nowrap"
          onClick={() => {
            if (showSermonForm) {
              setShowSermonForm(false);
              setEditingSermonId(null);
              setSermonForm(EMPTY_SERMON_FORM);
            } else {
              setEditingSermonId(null);
              setSermonForm(EMPTY_SERMON_FORM);
              setShowSermonForm(true);
            }
          }}
        >
          <BlurIconSwap
            active={showSermonForm}
            idleIcon={<Plus className="w-3.5 h-3.5" />}
            activeIcon={<X className="w-3.5 h-3.5" />}
            className="w-3.5 h-3.5"
          />
          <span>{showSermonForm ? 'Close' : 'New Sermon'}</span>
        </DirectionalButton>
      );
    }
    if (activeTab === 'events' && hasPermission('manage_events')) {
      return (
        <DirectionalButton
          variant={showEventForm ? 'outline-alliance' : 'crimson'}
          size="sm"
          className="h-9 px-3 text-xs whitespace-nowrap"
          onClick={() => {
            if (showEventForm) {
              setShowEventForm(false);
              setEditingEventId(null);
              setEventForm(EMPTY_EVENT_FORM);
            } else {
              setEditingEventId(null);
              setEventForm(EMPTY_EVENT_FORM);
              setShowEventForm(true);
            }
          }}
        >
          <BlurIconSwap
            active={showEventForm}
            idleIcon={<Plus className="w-3.5 h-3.5" />}
            activeIcon={<X className="w-3.5 h-3.5" />}
            className="w-3.5 h-3.5"
          />
          <span>{showEventForm ? 'Close' : 'New Event'}</span>
        </DirectionalButton>
      );
    }
    if (activeTab === 'staff' && hasPermission('manage_staff')) {
      return (
        <DirectionalButton
          variant={showStaffForm ? 'outline-alliance' : 'crimson'}
          size="sm"
          className="h-9 px-3 text-xs whitespace-nowrap"
          onClick={() => {
            if (showStaffForm) {
              setShowStaffForm(false);
              setEditingStaffId(null);
              setStaffForm(EMPTY_STAFF_FORM);
            } else {
              setEditingStaffId(null);
              setStaffForm(EMPTY_STAFF_FORM);
              setShowStaffForm(true);
            }
          }}
        >
          <BlurIconSwap
            active={showStaffForm}
            idleIcon={<Plus className="w-3.5 h-3.5" />}
            activeIcon={<X className="w-3.5 h-3.5" />}
            className="w-3.5 h-3.5"
          />
          <span>{showStaffForm ? 'Close' : 'Add Leader'}</span>
        </DirectionalButton>
      );
    }
    if (activeTab === 'rbac' && hasPermission('manage_users')) {
      return (
        <DirectionalButton
          variant={showUserForm ? 'outline-alliance' : 'crimson'}
          size="sm"
          className="h-9 px-3 text-xs whitespace-nowrap"
          onClick={() => setShowUserForm(v => !v)}
        >
          <BlurIconSwap
            active={showUserForm}
            idleIcon={<Plus className="w-3.5 h-3.5" />}
            activeIcon={<X className="w-3.5 h-3.5" />}
            className="w-3.5 h-3.5"
          />
          <span>{showUserForm ? 'Close' : 'Add User'}</span>
        </DirectionalButton>
      );
    }
    if (activeTab === 'logs' && backendMode === 'local' && hasPermission('system_settings')) {
      return (
        <DirectionalButton
          variant="crimson"
          size="sm"
          className="h-9 px-3 text-xs whitespace-nowrap"
          onClick={() => {
            resetToDefaults();
            notify('Demo data reset to defaults');
          }}
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </DirectionalButton>
      );
    }
    return null;
  };

  // --- Filtered datasets ---
  const filteredImages = images.filter(img => {
    const matchCat = imageCategoryFilter === 'all' ? true : img.category === imageCategoryFilter;
    const q = imageSearch.trim().toLowerCase();
    const matchQuery =
      !q ||
      img.title.toLowerCase().includes(q) ||
      (img.targetSlot || '').toLowerCase().includes(q) ||
      img.category.toLowerCase().includes(q);
    return matchCat && matchQuery;
  });

  const filteredSermons = sermons.filter(s => {
    const q = sermonSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      s.title.toLowerCase().includes(q) ||
      s.speaker.toLowerCase().includes(q) ||
      s.series.toLowerCase().includes(q) ||
      s.scripture.toLowerCase().includes(q)
    );
  });

  const filteredEvents = events.filter(ev => {
    const q = eventSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      ev.title.toLowerCase().includes(q) ||
      ev.category.toLowerCase().includes(q) ||
      ev.location.toLowerCase().includes(q)
    );
  });

  const filteredStaff = staff.filter(m => {
    const q = staffSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      m.name.toLowerCase().includes(q) ||
      m.role.toLowerCase().includes(q) ||
      m.department.toLowerCase().includes(q) ||
      m.email.toLowerCase().includes(q)
    );
  });

  const filteredPrayers = prayerRequests.filter(p =>
    prayerFilter === 'all' ? true : p.status === prayerFilter
  );

  const filteredLogs = auditLogs.filter(l => {
    const q = logSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      l.userName.toLowerCase().includes(q) ||
      l.action.toLowerCase().includes(q) ||
      l.details.toLowerCase().includes(q)
    );
  });

  const permissionBadges: { perm: Permission; label: string }[] = [
    { perm: 'toggle_features', label: 'Features' },
    { perm: 'manage_images', label: 'Media' },
    { perm: 'manage_sermons', label: 'Sermons' },
    { perm: 'manage_events', label: 'Events' },
    { perm: 'manage_staff', label: 'Staff' },
    { perm: 'manage_prayers', label: 'Prayers' },
    { perm: 'manage_users', label: 'RBAC' },
    { perm: 'system_settings', label: 'Reset' }
  ];

  // Shared sidebar content for desktop rail & mobile animated left drawer
  const renderSidebarContent = (isMobileDrawer: boolean) => {
    let itemCounter = 0;
    return (
      <div className="flex flex-col h-full bg-white border-r border-slate-200/80">
        {/* Compact Brand Header */}
        <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <ChurchLogo
              src={logoUrl}
              alt="Hendrina Alliance Church Logo"
              className="h-8 w-auto block flex-shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-alliance-900 truncate leading-tight">
                Hendrina Alliance
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[10px] font-medium text-slate-500">Admin</span>
                <span
                  className={`inline-flex items-center gap-1 px-1.5 py-px rounded text-[9px] font-bold uppercase tracking-wider ${
                    backendMode === 'supabase'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-amber-50 text-amber-700'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      backendMode === 'supabase' ? 'bg-emerald-500' : 'bg-amber-500'
                    }`}
                  />
                  {backendMode === 'supabase' ? 'Live' : 'Demo'}
                </span>
              </div>
            </div>
          </div>

          {isMobileDrawer && (
            <button
              type="button"
              aria-label="Close admin menu"
              onClick={() => setSidebarOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 active:scale-95 transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Organized Control Groups */}
        <nav
          aria-label="Admin sidebar navigation"
          className="flex-1 overflow-y-auto custom-scrollbar px-2.5 py-3 space-y-3.5"
        >
          {navGroups.map(group => (
            <div key={group.label} className="space-y-0.5">
              <p className="px-2.5 pb-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                {group.label}
              </p>
              {group.items.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const isAllowed = !item.reqPerm || hasPermission(item.reqPerm);
                const delay = 55 + itemCounter++ * 35;

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? 'page' : undefined}
                    tabIndex={!isMobileDrawer || sidebarOpen ? 0 : -1}
                    data-open={isMobileDrawer ? (sidebarOpen ? 'true' : 'false') : undefined}
                    style={
                      isMobileDrawer
                        ? { transitionDelay: sidebarOpen ? `${delay}ms` : '0ms' }
                        : undefined
                    }
                    onClick={() => handleSelectTab(item.id)}
                    className={`${
                      isMobileDrawer ? 'admin-cascade-item min-h-[44px]' : 'min-h-[38px]'
                    } w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between gap-2 text-left transition-all duration-150 active:scale-[0.98] group ${
                      isActive
                        ? 'bg-alliance-600 text-white shadow-sm'
                        : isAllowed
                        ? 'text-slate-700 hover:bg-alliance-50 hover:text-alliance-800'
                        : 'text-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <Icon
                        className={`w-4 h-4 flex-shrink-0 ${
                          isActive
                            ? 'text-white'
                            : isAllowed
                            ? 'text-alliance-600 group-hover:text-alliance-700'
                            : 'text-slate-300'
                        }`}
                      />
                      <span className="text-[13px] font-semibold truncate">{item.label}</span>
                    </span>

                    <span className="flex items-center gap-1 flex-shrink-0">
                      {!isAllowed && (
                        <Lock
                          className={`w-3 h-3 ${
                            isActive ? 'text-white/80' : 'text-crimson-400'
                          }`}
                        />
                      )}
                      {typeof item.badge === 'number' && (
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold leading-none ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : item.badgeTone === 'crimson'
                              ? 'bg-crimson-50 text-crimson-700'
                              : 'bg-slate-100 text-slate-600'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Compact Anchored Footer: Auth / Role Switcher + View Live Site */}
        <div className="p-3 border-t border-slate-100 bg-cream-50/70 space-y-2">
          {backendMode === 'supabase' ? (
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-1.5">
                <div className="min-w-0">
                  <p className="text-xs font-bold text-alliance-900 truncate">{currentUser.name}</p>
                  <p className="text-[10px] text-slate-500 truncate">{currentUser.email}</p>
                </div>
                <span className="px-1.5 py-0.5 rounded bg-alliance-50 text-alliance-700 text-[9px] font-bold uppercase flex-shrink-0">
                  {ROLE_LABELS[currentUser.role]}
                </span>
              </div>
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="w-full min-h-[34px] px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-crimson-50 hover:border-crimson-200 hover:text-crimson-700 text-slate-700 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <Shield className="w-3 h-3 text-alliance-600" />
                  Role
                </span>
                <span className="px-1.5 py-0.5 rounded bg-alliance-50 text-alliance-700 text-[9px] font-bold uppercase truncate">
                  {ROLE_LABELS[currentUser.role]}
                </span>
              </div>
              <DrawnSelect
                aria-label="Switch active admin user"
                value={currentUser.id}
                className="lg:min-h-[36px] py-1.5 text-xs"
                onChange={e => {
                  const target = users.find(u => u.id === e.target.value);
                  if (target) {
                    setCurrentUser(target);
                    notify(`Switched to ${target.name} (${ROLE_LABELS[target.role]})`);
                  }
                }}
              >
                {users.map(u => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({ROLE_LABELS[u.role]})
                  </option>
                ))}
              </DrawnSelect>
            </div>
          )}

          <DirectionalButton
            variant="outline-alliance"
            size="sm"
            className="w-full min-h-[36px] text-xs"
            onClick={onNavigateHome}
          >
            <Eye className="w-3.5 h-3.5" />
            <span>View Live Site</span>
          </DirectionalButton>
        </div>
      </div>
    );
  };

  if (backendMode === 'supabase' && authLoading) {
    return (
      <div className="min-h-screen bg-cream-50 flex flex-col items-center justify-center gap-3 p-4 text-alliance-900">
        <Loader2 className="w-7 h-7 animate-spin text-alliance-600" />
        <p className="text-sm font-semibold">Checking admin session...</p>
      </div>
    );
  }

  if (backendMode === 'supabase' && !isAdminAuthenticated) {
    return <AdminAuthGate onNavigateHome={onNavigateHome} />;
  }

  return (
    <div className="min-h-screen bg-cream-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Desktop Sticky Left Sidebar (240px) */}
      <aside className="no-print hidden lg:flex lg:w-60 lg:flex-shrink-0 lg:sticky lg:top-0 lg:h-screen z-30">
        <div className="w-full h-full">{renderSidebarContent(false)}</div>
      </aside>

      {/* Mobile Sticky Top Header */}
      <header className="no-print lg:hidden sticky top-0 z-30 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 px-3 h-14 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            aria-label="Toggle admin sidebar menu"
            aria-expanded={sidebarOpen}
            onClick={() => {
              navFreq.record();
              setSidebarOpen(v => !v);
            }}
            className={`min-w-[42px] min-h-[42px] flex items-center justify-center rounded-lg border transition-colors active:scale-95 flex-shrink-0 ${
              sidebarOpen
                ? 'bg-alliance-50 border-alliance-300 text-alliance-700'
                : 'text-slate-700 hover:bg-slate-100 border-slate-200'
            }`}
          >
            <span className="relative w-5 h-4 flex flex-col justify-between" aria-hidden="true">
              <span
                className={`hamburger-bar block w-5 h-[2px] rounded-full bg-current ${
                  sidebarOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`hamburger-bar block w-5 h-[2px] rounded-full bg-current ${
                  sidebarOpen ? 'opacity-0 translate-x-2 scale-x-0' : ''
                }`}
              />
              <span
                className={`hamburger-bar block w-5 h-[2px] rounded-full bg-current ${
                  sidebarOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>

          <ChurchLogo
            src={logoUrl}
            alt="Hendrina Alliance Church Logo"
            className="h-7 w-auto block flex-shrink-0"
          />
          <span className="text-sm font-bold text-alliance-900 truncate">
            {currentMeta.label}
          </span>
        </div>

        <div className="flex items-center gap-1.5 flex-shrink-0">
          <button
            type="button"
            onClick={onNavigateHome}
            className="min-h-[38px] px-2.5 rounded-lg bg-alliance-600 text-white text-xs font-semibold flex items-center gap-1 active:scale-95 transition-transform"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Site</span>
          </button>
        </div>
      </header>

      {/* Mobile Animated Left Slide-In Sidebar Drawer */}
      <div
        aria-hidden={!sidebarOpen}
        onClick={() => setSidebarOpen(false)}
        className={`no-print lg:hidden fixed inset-0 z-50 flex overflow-hidden transition-all duration-250 ${
          sidebarOpen
            ? 'opacity-100 pointer-events-auto bg-alliance-950/50 backdrop-blur-sm'
            : 'opacity-0 pointer-events-none bg-alliance-950/0'
        }`}
      >
        <aside
          data-open={sidebarOpen ? 'true' : 'false'}
          onClick={e => e.stopPropagation()}
          className="admin-drawer-left w-64 max-w-[85vw] h-full shadow-2xl overflow-hidden"
        >
          {renderSidebarContent(true)}
        </aside>
      </div>

      {/* Main Content Area — Full Width */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Slim Single-Row Desktop Top Toolbar */}
        <header className="no-print hidden lg:flex items-center justify-between gap-4 sticky top-0 z-20 h-14 bg-white/90 backdrop-blur-xl border-b border-slate-200/80 px-5">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 whitespace-nowrap">
              {currentMeta.group}
            </span>
            <ChevronRight className="w-3.5 h-3.5 text-slate-300 flex-shrink-0" />
            <h1 className="text-base font-bold text-alliance-900 truncate">
              {currentMeta.label}
            </h1>
            <span className="hidden xl:inline-flex items-center gap-1.5 ml-3 pl-3 border-l border-slate-200 text-[11px] text-slate-500 whitespace-nowrap">
              <span>
                Hero:{' '}
                <strong className="text-alliance-700">
                  {featureFlags.heroFormula.replace('formula-', 'F')}
                </strong>
              </span>
              <span className="text-slate-300">·</span>
              <span>{images.length} media</span>
              <span className="text-slate-300">·</span>
              <span>{totalRsvps} RSVPs</span>
              {newPrayerCount > 0 && (
                <>
                  <span className="text-slate-300">·</span>
                  <span className="text-crimson-700 font-semibold">
                    {newPrayerCount} new prayer
                  </span>
                </>
              )}
              {contactMessages.length > 0 && (
                <>
                  <span className="text-slate-300">·</span>
                  <span className="text-crimson-700 font-semibold">
                    {contactMessages.length} inbox
                  </span>
                </>
              )}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {renderPrimaryAction()}
            <SplitButton
              variant="alliance"
              size="sm"
              align="right"
              ariaLabel="Quick admin actions"
              label={
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Site</span>
                </>
              }
              onPrimaryClick={onNavigateHome}
              items={[
                {
                  label: 'Features & Layout',
                  description: 'Hero formula & toggles',
                  icon: <ToggleRight className="w-4 h-4" />,
                  onClick: () => handleSelectTab('features')
                },
                {
                  label: 'Media & Images',
                  description: `${images.length} assets`,
                  icon: <ImageIcon className="w-4 h-4" />,
                  onClick: () => handleSelectTab('images')
                },
                {
                  label: 'Inbox Messages',
                  description: `${contactMessages.length} messages`,
                  icon: <Mail className="w-4 h-4" />,
                  onClick: () => handleSelectTab('messages')
                },
                ...(backendMode === 'local' && hasPermission('system_settings')
                  ? [
                      {
                        label: 'Reset Demo Defaults',
                        description: 'Restore initial church data',
                        icon: <RotateCcw className="w-4 h-4 text-[#b91c1c]" />,
                        onClick: () => {
                          resetToDefaults();
                          notify('Demo data reset to defaults');
                        }
                      }
                    ]
                  : [])
              ]}
            />
          </div>
        </header>

        {/* Full-Width High-Density Workspace */}
        <main className="flex-1 w-full px-4 sm:px-5 py-4 space-y-4 pb-12 print:p-0 print:space-y-0">
          {syncError && (
            <div
              role="alert"
              className="no-print px-3.5 py-2.5 rounded-lg bg-crimson-50 border border-crimson-200 text-crimson-800 flex items-center justify-between gap-3 text-xs"
            >
              <span className="flex items-center gap-2 min-w-0">
                <AlertCircle className="w-4 h-4 flex-shrink-0 text-crimson-600" />
                <span className="truncate">{syncError}</span>
              </span>
              <button
                type="button"
                aria-label="Dismiss sync error"
                onClick={clearSyncError}
                className="p-1 rounded hover:bg-crimson-100 text-crimson-700 flex-shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Mobile inline primary action strip */}
          <div className="no-print lg:hidden flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wider text-alliance-600">
                {currentMeta.group}
              </p>
              <h1 className="text-lg font-bold text-alliance-900 truncate">
                {currentMeta.label}
              </h1>
            </div>
            <div className="flex-shrink-0">{renderPrimaryAction()}</div>
          </div>

          {/* PANEL 1: FEATURES & LAYOUT (DEFAULT) */}
          {activeTab === 'features' && (
            <div className="space-y-4">
              {!hasPermission('toggle_features') && (
                <div className="px-3.5 py-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 flex items-center gap-2 text-xs">
                  <Lock className="w-4 h-4 flex-shrink-0" />
                  <span>
                    Read-only for role <strong>{ROLE_LABELS[currentUser.role]}</strong>. Switch to Super Admin in the sidebar to edit.
                  </span>
                </div>
              )}

              {/* Compact 4-Column Single-Row Hero Formula Strip */}
              <section className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-soft space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-alliance-900">Hero Layout Formula</h2>
                  <span className="px-2 py-0.5 rounded bg-alliance-50 text-alliance-700 text-[11px] font-semibold">
                    Active: {featureFlags.heroFormula.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2.5 focus-stage">
                  {[
                    {
                      id: 'formula-1' as HeroFormula,
                      title: 'Classic Centered',
                      subtitle: 'Formula 1',
                      desc: 'Full-bleed photo, centered CTAs.',
                      badge: 'Default',
                      icon: <Sparkles className="w-4 h-4" />
                    },
                    {
                      id: 'formula-2' as HeroFormula,
                      title: 'Bottom Left',
                      subtitle: 'Formula 2',
                      desc: 'Keeps congregation faces visible.',
                      icon: <Clock className="w-4 h-4" />
                    },
                    {
                      id: 'formula-3' as HeroFormula,
                      title: 'Split + Times',
                      subtitle: 'Formula 3',
                      desc: 'Headline paired with times card.',
                      icon: <Music className="w-4 h-4" />
                    },
                    {
                      id: 'formula-4' as HeroFormula,
                      title: '5-Photo Collage',
                      subtitle: 'Formula 4',
                      desc: 'Warm community photo grid.',
                      icon: <Layers className="w-4 h-4" />
                    }
                  ].map(f => (
                    <div
                      key={f.id}
                      className={`focus-stage-item ${
                        !hasPermission('toggle_features') ? 'opacity-60 pointer-events-none' : ''
                      }`}
                    >
                      <SelectableCard
                        selected={featureFlags.heroFormula === f.id}
                        title={f.title}
                        subtitle={f.subtitle}
                        description={f.desc}
                        badge={f.badge}
                        icon={f.icon}
                        accent="alliance"
                        className="!p-3 !rounded-xl !gap-2.5 h-full"
                        onSelect={() => {
                          if (!hasPermission('toggle_features')) return;
                          setHeroFormula(f.id);
                          notify(`Hero switched to ${f.title}`);
                        }}
                      />
                    </div>
                  ))}
                </div>
              </section>

              {/* High-Density Feature Toggles Grid */}
              <section className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-soft space-y-3">
                <h2 className="text-sm font-bold text-alliance-900">Site Feature Toggles</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-2.5 focus-stage">
                  {[
                    {
                      key: 'enableFillInTheBlankNotes' as const,
                      title: 'Fill-in-the-Blank Notes',
                      desc: 'Interactive sermon blanks & print view.'
                    },
                    {
                      key: 'enableOnlineGiving' as const,
                      title: 'Online Giving & EFT',
                      desc: 'Give CTAs in navbar, hero & home.'
                    },
                    {
                      key: 'enableLiveStreamBanner' as const,
                      title: 'Live Online Indicator',
                      desc: 'Pulsing badge in top banner.'
                    },
                    {
                      key: 'enableEventRSVP' as const,
                      title: 'Event RSVP Registration',
                      desc: 'Register Free buttons on Events.'
                    },
                    {
                      key: 'enablePublicPrayerForm' as const,
                      title: 'Public Prayer Form',
                      desc: 'Accept prayer requests on site.'
                    },
                    {
                      key: 'enableKidsCheckinHighlight' as const,
                      title: 'Kids Check-In Highlight',
                      desc: 'Feature Kids safety on Visit flow.'
                    },
                    {
                      key: 'enableMaintenanceBanner' as const,
                      title: 'Maintenance Banner',
                      desc: 'Show site maintenance alert strip.'
                    },
                    {
                      key: 'showAnnouncementBar' as const,
                      title: 'Top Announcement Bar',
                      desc: 'Slim banner above main navigation.'
                    }
                  ].map(item => {
                    const enabled = featureFlags[item.key];
                    return (
                      <div
                        key={item.key}
                        className="focus-stage-item p-3 rounded-lg bg-cream-50 border border-cream-200 flex items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0">
                          <h3 className="font-semibold text-alliance-900 text-xs truncate">
                            {item.title}
                          </h3>
                          <p className="text-slate-500 text-[11px] truncate">{item.desc}</p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Toggle ${item.title}`}
                          aria-pressed={enabled}
                          disabled={!hasPermission('toggle_features')}
                          onClick={() => {
                            updateFeatureFlags({ [item.key]: !enabled });
                            notify(`${item.title} ${!enabled ? 'enabled' : 'disabled'}`);
                          }}
                          className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white transition-colors disabled:opacity-40 flex-shrink-0"
                        >
                          <BlurIconSwap
                            active={enabled}
                            idleIcon={<ToggleLeft className="w-7 h-7 text-slate-300" />}
                            activeIcon={<ToggleRight className="w-7 h-7 text-alliance-600" />}
                            className="w-7 h-7"
                          />
                        </button>
                      </div>
                    );
                  })}

                  <div className="focus-stage-item p-3 rounded-lg bg-cream-50 border border-cream-200 flex items-center justify-between gap-2.5">
                    <div className="min-w-0">
                      <h3 className="font-semibold text-alliance-900 text-xs">Values Layout</h3>
                      <p className="text-slate-500 text-[11px]">
                        {featureFlags.valuesDisplayMode === 'grid'
                          ? 'Clean Grid'
                          : 'Horizontal Scroll'}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label="Toggle Values Display Mode"
                      disabled={!hasPermission('toggle_features')}
                      onClick={() => {
                        const next =
                          featureFlags.valuesDisplayMode === 'grid'
                            ? 'horizontal-scroll'
                            : 'grid';
                        updateFeatureFlags({ valuesDisplayMode: next });
                        notify(
                          `Values layout: ${next === 'grid' ? 'Clean Grid' : 'Horizontal Scroll'}`
                        );
                      }}
                      className="w-10 h-10 flex items-center justify-center rounded-lg hover:bg-white transition-colors disabled:opacity-40 flex-shrink-0"
                    >
                      <BlurIconSwap
                        active={featureFlags.valuesDisplayMode === 'horizontal-scroll'}
                        idleIcon={<ToggleLeft className="w-7 h-7 text-alliance-600" />}
                        activeIcon={<ToggleRight className="w-7 h-7 text-[#b91c1c]" />}
                        className="w-7 h-7"
                      />
                    </button>
                  </div>
                </div>

                {/* Expandable Announcement Bar Copy Editor (explicit Save to avoid per-keystroke DB/audit spam) */}
                <ExpandableSurface open={featureFlags.showAnnouncementBar}>
                  <form
                    onSubmit={e => {
                      e.preventDefault();
                      updateFeatureFlags({
                        announcementText: annDraft.announcementText,
                        announcementLinkText: annDraft.announcementLinkText,
                        announcementUrl: annDraft.announcementUrl
                      });
                      notify('Saved Announcement Bar settings');
                    }}
                    className="pt-3 mt-2 border-t border-slate-100 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xs font-bold uppercase tracking-wider text-alliance-900">
                        Announcement Bar Settings
                      </h3>
                      <DirectionalButton
                        type="submit"
                        variant="alliance"
                        size="sm"
                        disabled={!hasPermission('toggle_features')}
                        className="h-8 px-3 text-xs"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>Save Banner</span>
                      </DirectionalButton>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <div className="md:col-span-2">
                        <DrawnInput
                          id="ann-text"
                          label="Banner Message"
                          disabled={!hasPermission('toggle_features')}
                          value={annDraft.announcementText}
                          onChange={e =>
                            setAnnDraft(prev => ({ ...prev, announcementText: e.target.value }))
                          }
                        />
                      </div>
                      <DrawnInput
                        id="ann-link"
                        label="Link Label"
                        disabled={!hasPermission('toggle_features')}
                        value={annDraft.announcementLinkText}
                        onChange={e =>
                          setAnnDraft(prev => ({ ...prev, announcementLinkText: e.target.value }))
                        }
                      />
                      <DrawnInput
                        id="ann-url"
                        label="Link URL"
                        disabled={!hasPermission('toggle_features')}
                        value={annDraft.announcementUrl}
                        onChange={e =>
                          setAnnDraft(prev => ({ ...prev, announcementUrl: e.target.value }))
                        }
                      />
                    </div>
                  </form>
                </ExpandableSurface>
              </section>
            </div>
          )}

          {/* PANEL 2: MEDIA & IMAGES */}
          {activeTab === 'images' && (
            <div className="space-y-3">
              {!hasPermission('manage_images') && (
                <div className="px-3.5 py-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 flex items-center gap-2 text-xs">
                  <Lock className="w-4 h-4 flex-shrink-0" />
                  <span>Media editing requires Media Manager or Super Admin role.</span>
                </div>
              )}

              {hasPermission('manage_images') && (
                <ExpandableSurface open={showUploadPanel}>
                  <form
                    onSubmit={handleAddImage}
                    className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-soft space-y-3"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-alliance-900">
                      <Upload className="w-3.5 h-3.5 text-alliance-600" />
                      <span>Upload or Add Media Asset</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                      <DrawnInput
                        id="img-title"
                        label="Title *"
                        required
                        placeholder="e.g. Sunday Worship"
                        value={newImageTitle}
                        onChange={e => setNewImageTitle(e.target.value)}
                      />
                      <DrawnSelect
                        id="img-cat"
                        label="Category"
                        value={newImageCategory}
                        onChange={e =>
                          setNewImageCategory(e.target.value as ImageAsset['category'])
                        }
                      >
                        <option value="hero">Hero</option>
                        <option value="collage">Fellowship / Collage</option>
                        <option value="sermon">Sermon</option>
                        <option value="ministry">Ministry</option>
                        <option value="event">Event</option>
                        <option value="general">General</option>
                      </DrawnSelect>
                      <DrawnSelect
                        id="img-slot"
                        label="Assign Live Slot"
                        value={newImageSlot}
                        onChange={e => setNewImageSlot(e.target.value)}
                      >
                        <option value="">Library only</option>
                        {IMAGE_SLOTS.map(slot => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </DrawnSelect>
                      <DrawnInput
                        id="img-url"
                        label="Image URL or /images/..."
                        placeholder="/images/..."
                        value={newImageUrl}
                        onChange={e => setNewImageUrl(e.target.value)}
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingMedia}
                          onChange={handleFileUpload}
                          className="text-xs text-slate-600 file:mr-2.5 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-alliance-600 file:text-white file:font-semibold hover:file:bg-alliance-700 cursor-pointer disabled:opacity-60"
                        />
                        {uploadingMedia && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-alliance-700">
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                            Uploading...
                          </span>
                        )}
                      </div>
                      <DirectionalButton
                        type="submit"
                        variant="crimson"
                        size="sm"
                        disabled={!newImageTitle || !newImageUrl || uploadingMedia}
                        className="h-9 px-4 text-xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add Asset</span>
                      </DirectionalButton>
                    </div>
                  </form>
                </ExpandableSurface>
              )}

              <section className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-soft space-y-3">
                {/* Single compact filter + search bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <RubberBandStrip innerClassName="flex gap-1 py-0.5">
                    {['all', 'hero', 'collage', 'sermon', 'ministry', 'event', 'general'].map(
                      cat => (
                        <button
                          key={cat}
                          type="button"
                          aria-pressed={imageCategoryFilter === cat}
                          onClick={() => setImageCategoryFilter(cat)}
                          className={`h-8 px-2.5 rounded-lg text-[11px] font-semibold uppercase transition-all whitespace-nowrap active:scale-95 ${
                            imageCategoryFilter === cat
                              ? 'bg-[#b91c1c] text-white shadow-sm'
                              : 'bg-cream-50 border border-cream-200 text-slate-600 hover:border-alliance-300'
                          }`}
                        >
                          {cat}
                        </button>
                      )
                    )}
                  </RubberBandStrip>

                  <div className="relative sm:w-56 flex-shrink-0">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      aria-label="Search media"
                      placeholder="Filter media..."
                      value={imageSearch}
                      onChange={e => setImageSearch(e.target.value)}
                      className="w-full h-8 pl-8 pr-2.5 rounded-lg bg-cream-50 border border-slate-200 text-xs focus:outline-none focus:border-alliance-500"
                    />
                  </div>
                </div>

                {/* High-Density 5-Col Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 focus-stage">
                  {filteredImages.map(img => (
                    <div
                      key={img.id}
                      className="focus-stage-item rounded-lg border border-slate-200 overflow-hidden bg-cream-50 flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-video bg-white overflow-hidden flex items-center justify-center border-b border-slate-100">
                          {img.url.includes('tacsa-logo') ? (
                            <ChurchLogo
                              src={img.url}
                              alt={img.title}
                              className="h-full w-auto py-2 block"
                            />
                          ) : (
                            <OptimizedImage
                              src={img.url}
                              alt={img.title}
                              sizes="(max-width: 768px) 100vw, 20vw"
                              className={`w-full h-full ${
                                img.url.includes('vision-poster')
                                  ? 'object-contain p-1.5'
                                  : 'object-cover'
                              }`}
                            />
                          )}
                        </div>
                        <div className="p-2.5 space-y-1.5">
                          <h4 className="font-bold text-alliance-900 text-xs truncate">
                            {img.title}
                          </h4>
                          {hasPermission('manage_images') ? (
                            <DrawnSelect
                              aria-label={`Assign slot for ${img.title}`}
                              value={img.targetSlot || ''}
                              onChange={e => {
                                assignImageToSlot(img.id, e.target.value);
                                notify(
                                  e.target.value
                                    ? `Assigned "${img.title}" to ${e.target.value}`
                                    : `Unassigned "${img.title}"`
                                );
                              }}
                              className="text-[11px] py-1 lg:min-h-[32px] min-h-[36px]"
                            >
                              <option value="">Library only</option>
                              {IMAGE_SLOTS.map(slot => (
                                <option key={slot} value={slot}>
                                  {slot}
                                </option>
                              ))}
                            </DrawnSelect>
                          ) : (
                            img.targetSlot && (
                              <p className="text-[10px] text-alliance-600 font-semibold truncate">
                                Slot: {img.targetSlot}
                              </p>
                            )
                          )}
                        </div>
                      </div>
                      <div className="px-2.5 py-1.5 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                        <AssembledLink
                          href={img.url}
                          target="_blank"
                          rel="noreferrer"
                          underlineColor="alliance"
                          className="text-alliance-700 font-semibold inline-flex items-center gap-1 pb-0.5"
                        >
                          <ExternalLink className="w-3 h-3" />
                          <span>Open</span>
                        </AssembledLink>
                        {hasPermission('manage_images') && (
                          <button
                            type="button"
                            aria-label={`Delete ${img.title}`}
                            onClick={() => {
                              deleteImage(img.id);
                              notify(`Removed "${img.title}"`);
                            }}
                            className="w-7 h-7 flex items-center justify-center rounded text-crimson-600 hover:bg-crimson-50 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          )}

          {/* PANEL 3: SERMONS (FULL CRUD) */}
          {activeTab === 'sermons' && (
            <div className="space-y-3">
              {!hasPermission('manage_sermons') && (
                <div className="px-3.5 py-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 flex items-center gap-2 text-xs">
                  <Lock className="w-4 h-4 flex-shrink-0" />
                  <span>Read-only. Switch to Pastor / Editor or Super Admin to edit sermons.</span>
                </div>
              )}

              {hasPermission('manage_sermons') && (
                <ExpandableSurface open={showSermonForm}>
                  <form
                    onSubmit={handleSaveSermon}
                    className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-soft space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-alliance-900">
                        {editingSermonId ? 'Edit Sermon' : 'New Sermon'}
                      </h2>
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={sermonForm.isFeatured}
                          onChange={e =>
                            setSermonForm(f => ({ ...f, isFeatured: e.target.checked }))
                          }
                          className="rounded border-slate-300 text-alliance-600 focus:ring-alliance-500"
                        />
                        <span>Feature on site</span>
                      </label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      <DrawnInput
                        id="srm-title"
                        label="Title *"
                        required
                        placeholder="Walking in Faith"
                        value={sermonForm.title}
                        onChange={e => setSermonForm(f => ({ ...f, title: e.target.value }))}
                      />
                      <DrawnInput
                        id="srm-speaker"
                        label="Speaker *"
                        required
                        placeholder="Pastor name"
                        value={sermonForm.speaker}
                        onChange={e => setSermonForm(f => ({ ...f, speaker: e.target.value }))}
                      />
                      <DrawnInput
                        id="srm-scripture"
                        label="Scripture"
                        placeholder="John 3:16"
                        value={sermonForm.scripture}
                        onChange={e => setSermonForm(f => ({ ...f, scripture: e.target.value }))}
                      />
                      <DrawnInput
                        id="srm-series"
                        label="Series"
                        placeholder="Series name"
                        value={sermonForm.series}
                        onChange={e => setSermonForm(f => ({ ...f, series: e.target.value }))}
                      />
                      <DrawnInput
                        id="srm-topic"
                        label="Topic"
                        placeholder="Grace, Hope..."
                        value={sermonForm.topic}
                        onChange={e => setSermonForm(f => ({ ...f, topic: e.target.value }))}
                      />
                      <DrawnInput
                        id="srm-date"
                        label="Date"
                        type="date"
                        value={sermonForm.date}
                        onChange={e => setSermonForm(f => ({ ...f, date: e.target.value }))}
                      />
                      <DrawnInput
                        id="srm-video"
                        label="Video URL"
                        placeholder="https://..."
                        value={sermonForm.videoUrl}
                        onChange={e => setSermonForm(f => ({ ...f, videoUrl: e.target.value }))}
                      />
                      <DrawnInput
                        id="srm-audio"
                        label="Audio URL"
                        placeholder="https://..."
                        value={sermonForm.audioUrl}
                        onChange={e => setSermonForm(f => ({ ...f, audioUrl: e.target.value }))}
                      />
                    </div>
                    <div className="p-3 rounded-lg bg-cream-50 border border-cream-200 grid grid-cols-1 md:grid-cols-3 gap-2.5 items-end">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Sermon Thumbnail
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingSermonThumb}
                          onChange={async e => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            if (backendMode === 'supabase') {
                              setUploadingSermonThumb(true);
                              try {
                                const { url } = await uploadChurchMedia(file, 'media');
                                setSermonForm(f => ({ ...f, thumbnail: url }));
                                notify(`Uploaded sermon thumbnail "${file.name}"`);
                              } catch (err) {
                                notify(
                                  `Upload failed: ${err instanceof Error ? err.message : 'Unknown error'}`
                                );
                              } finally {
                                setUploadingSermonThumb(false);
                              }
                            } else {
                              const resized = await resizePortraitFile(file);
                              setSermonForm(f => ({ ...f, thumbnail: resized }));
                            }
                          }}
                          className="w-full text-[11px] text-slate-600 file:mr-2 file:py-1.5 file:px-2.5 file:rounded-lg file:border-0 file:bg-alliance-600 file:text-white file:font-semibold hover:file:bg-alliance-700 cursor-pointer disabled:opacity-60"
                        />
                      </div>
                      <DrawnSelect
                        id="srm-lib-img"
                        label="Pick from Media Library"
                        value=""
                        className="lg:min-h-[34px] py-1 text-xs"
                        onChange={e => {
                          if (e.target.value) {
                            setSermonForm(f => ({ ...f, thumbnail: e.target.value }));
                          }
                        }}
                      >
                        <option value="">Choose library image…</option>
                        {images.map(img => (
                          <option key={img.id} value={img.url}>
                            {img.title}
                          </option>
                        ))}
                      </DrawnSelect>
                      <DrawnInput
                        id="srm-thumb-url"
                        label="Thumbnail URL"
                        placeholder="/images/worship-service.jpg"
                        value={sermonForm.thumbnail.startsWith('data:') ? '' : sermonForm.thumbnail}
                        onChange={e => setSermonForm(f => ({ ...f, thumbnail: e.target.value }))}
                        className="lg:min-h-[34px] py-1 text-xs"
                      />
                    </div>
                    <ResizingTextarea
                      id="srm-summary"
                      label="Summary"
                      minRows={2}
                      placeholder="Short message summary..."
                      value={sermonForm.summary}
                      onChange={e => setSermonForm(f => ({ ...f, summary: e.target.value }))}
                    />
                    {/* Fill-in-the-Blank Note Builder */}
                    <div className="p-3 rounded-lg bg-cream-50 border border-cream-200 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-alliance-900">
                          Fill-in-the-Blank Notes ({sermonForm.fillInTheBlankNotes.length})
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setSermonForm(f => ({
                              ...f,
                              fillInTheBlankNotes: [
                                ...f.fillInTheBlankNotes,
                                {
                                  id: `n-${Date.now()}-${f.fillInTheBlankNotes.length}`,
                                  prefixText: '',
                                  blankAnswer: '',
                                  suffixText: ''
                                }
                              ]
                            }))
                          }
                          className="h-7 px-2.5 rounded-lg bg-alliance-600 hover:bg-alliance-700 text-white text-[11px] font-semibold inline-flex items-center gap-1 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Add Blank</span>
                        </button>
                      </div>

                      {sermonForm.fillInTheBlankNotes.length === 0 ? (
                        <p className="text-[11px] text-slate-500">
                          No note blanks yet. Click &ldquo;Add Blank&rdquo; to create interactive prompts for the congregation.
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {sermonForm.fillInTheBlankNotes.map((note, idx) => (
                            <div
                              key={note.id}
                              className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center bg-white p-2 rounded-lg border border-slate-200/80"
                            >
                              <input
                                type="text"
                                aria-label={`Note ${idx + 1} prefix`}
                                placeholder="Text before blank..."
                                value={note.prefixText}
                                onChange={e =>
                                  setSermonForm(f => ({
                                    ...f,
                                    fillInTheBlankNotes: f.fillInTheBlankNotes.map(n =>
                                      n.id === note.id ? { ...n, prefixText: e.target.value } : n
                                    )
                                  }))
                                }
                                className="md:col-span-4 h-8 px-2.5 rounded border border-slate-200 text-xs focus:outline-none focus:border-alliance-500"
                              />
                              <input
                                type="text"
                                aria-label={`Note ${idx + 1} blank answer`}
                                placeholder="Blank Answer *"
                                value={note.blankAnswer}
                                onChange={e =>
                                  setSermonForm(f => ({
                                    ...f,
                                    fillInTheBlankNotes: f.fillInTheBlankNotes.map(n =>
                                      n.id === note.id ? { ...n, blankAnswer: e.target.value } : n
                                    )
                                  }))
                                }
                                className="md:col-span-3 h-8 px-2.5 rounded border-2 border-alliance-200 bg-alliance-50/40 text-xs font-semibold text-alliance-900 focus:outline-none focus:border-alliance-500"
                              />
                              <input
                                type="text"
                                aria-label={`Note ${idx + 1} suffix`}
                                placeholder="Text after blank..."
                                value={note.suffixText}
                                onChange={e =>
                                  setSermonForm(f => ({
                                    ...f,
                                    fillInTheBlankNotes: f.fillInTheBlankNotes.map(n =>
                                      n.id === note.id ? { ...n, suffixText: e.target.value } : n
                                    )
                                  }))
                                }
                                className="md:col-span-4 h-8 px-2.5 rounded border border-slate-200 text-xs focus:outline-none focus:border-alliance-500"
                              />
                              <button
                                type="button"
                                aria-label={`Remove blank ${idx + 1}`}
                                onClick={() =>
                                  setSermonForm(f => ({
                                    ...f,
                                    fillInTheBlankNotes: f.fillInTheBlankNotes.filter(
                                      n => n.id !== note.id
                                    )
                                  }))
                                }
                                className="md:col-span-1 h-8 flex items-center justify-center rounded text-crimson-600 hover:bg-crimson-50 transition-colors"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex justify-end gap-2">
                      <DirectionalButton
                        type="button"
                        variant="outline-alliance"
                        size="sm"
                        className="h-9 px-3 text-xs"
                        onClick={() => {
                          setShowSermonForm(false);
                          setEditingSermonId(null);
                          setSermonForm(EMPTY_SERMON_FORM);
                        }}
                      >
                        Cancel
                      </DirectionalButton>
                      <DirectionalButton type="submit" variant="crimson" size="sm" className="h-9 px-4 text-xs">
                        <Save className="w-3.5 h-3.5" />
                        <span>{editingSermonId ? 'Save Changes' : 'Create Sermon'}</span>
                      </DirectionalButton>
                    </div>
                  </form>
                </ExpandableSurface>
              )}

              <section className="bg-white rounded-xl border border-slate-200/80 shadow-soft overflow-hidden">
                <div className="px-4 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-alliance-900">
                    {filteredSermons.length} Sermons
                  </span>
                  <div className="relative w-full sm:w-60">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      aria-label="Search sermons"
                      placeholder="Search title, speaker, scripture..."
                      value={sermonSearch}
                      onChange={e => setSermonSearch(e.target.value)}
                      className="w-full h-8 pl-8 pr-2.5 rounded-lg bg-cream-50 border border-slate-200 text-xs focus:outline-none focus:border-alliance-500"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-cream-50 text-alliance-900 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3 w-10 text-center">Feat</th>
                        <th className="py-2.5 px-3">Title & Series</th>
                        <th className="py-2.5 px-3">Speaker</th>
                        <th className="py-2.5 px-3">Scripture</th>
                        <th className="py-2.5 px-3">Date</th>
                        {hasPermission('manage_sermons') && (
                          <th className="py-2.5 px-3 text-right">Actions</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredSermons.map(s => (
                        <tr key={s.id} className="hover:bg-cream-50/70 transition-colors">
                          <td className="py-2 px-3 text-center">
                            <button
                              type="button"
                              aria-label={`Set ${s.title} as featured sermon`}
                              disabled={!hasPermission('manage_sermons')}
                              onClick={() => {
                                updateSermon(s.id, { isFeatured: true });
                                notify(`Featured "${s.title}"`);
                              }}
                              className="w-7 h-7 inline-flex items-center justify-center rounded hover:bg-amber-50 disabled:opacity-40"
                            >
                              <Star
                                className={`w-4 h-4 ${
                                  s.isFeatured
                                    ? 'fill-amber-400 text-amber-500'
                                    : 'text-slate-300'
                                }`}
                              />
                            </button>
                          </td>
                          <td className="py-2 px-3 min-w-[200px]">
                            <div className="flex items-center gap-2.5">
                              <OptimizedImage
                                src={s.thumbnail}
                                alt={s.title}
                                sizes="48px"
                                className="w-11 h-7 rounded object-cover flex-shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="font-bold text-alliance-900 truncate">{s.title}</p>
                                <p className="text-[11px] text-slate-500 truncate">{s.series}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-2 px-3 whitespace-nowrap text-slate-700">
                            {s.speaker}
                          </td>
                          <td className="py-2 px-3 whitespace-nowrap">
                            <div className="flex items-center gap-1.5">
                              <span className="px-1.5 py-0.5 rounded bg-alliance-50 text-alliance-700 font-semibold text-[10px]">
                                {s.scripture}
                              </span>
                              <span className="px-1.5 py-0.5 rounded bg-cream-100 text-slate-600 font-semibold text-[10px]">
                                {s.fillInTheBlankNotes.length} notes
                              </span>
                            </div>
                          </td>
                          <td className="py-2 px-3 whitespace-nowrap text-slate-500">{s.date}</td>
                          {hasPermission('manage_sermons') && (
                            <td className="py-2 px-3 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  aria-label={`Edit sermon ${s.title}`}
                                  onClick={() => handleStartEditSermon(s)}
                                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-alliance-700 hover:bg-alliance-50 transition-colors"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Delete sermon ${s.title}`}
                                  onClick={() => {
                                    deleteSermon(s.id);
                                    notify(`Deleted "${s.title}"`);
                                  }}
                                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-crimson-600 hover:bg-crimson-50 transition-colors"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* PANEL 4: EVENTS (FULL CRUD) */}
          {activeTab === 'events' && (
            <div className="space-y-3">
              {!hasPermission('manage_events') && (
                <div className="px-3.5 py-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 flex items-center gap-2 text-xs">
                  <Lock className="w-4 h-4 flex-shrink-0" />
                  <span>Read-only for current role.</span>
                </div>
              )}

              {hasPermission('manage_events') && (
                <ExpandableSurface open={showEventForm}>
                  <form
                    onSubmit={handleSaveEvent}
                    className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-soft space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-alliance-900">
                        {editingEventId ? 'Edit Event' : 'New Event'}
                      </h2>
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={eventForm.isFeatured}
                          onChange={e =>
                            setEventForm(f => ({ ...f, isFeatured: e.target.checked }))
                          }
                          className="rounded border-slate-300 text-alliance-600 focus:ring-alliance-500"
                        />
                        <span>Featured</span>
                      </label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      <DrawnInput
                        id="evt-title"
                        label="Event Title *"
                        required
                        placeholder="Prayer Night"
                        value={eventForm.title}
                        onChange={e => setEventForm(f => ({ ...f, title: e.target.value }))}
                      />
                      <DrawnSelect
                        id="evt-cat"
                        label="Category"
                        value={eventForm.category}
                        onChange={e =>
                          setEventForm(f => ({
                            ...f,
                            category: e.target.value as ChurchEvent['category']
                          }))
                        }
                      >
                        {EVENT_CATEGORIES.map(c => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </DrawnSelect>
                      <DrawnInput
                        id="evt-date"
                        label="Date *"
                        type="date"
                        required
                        value={eventForm.date}
                        onChange={e => setEventForm(f => ({ ...f, date: e.target.value }))}
                      />
                      <DrawnInput
                        id="evt-time"
                        label="Time"
                        placeholder="09:00 AM"
                        value={eventForm.time}
                        onChange={e => setEventForm(f => ({ ...f, time: e.target.value }))}
                      />
                      <DrawnInput
                        id="evt-loc"
                        label="Location"
                        placeholder="Main Sanctuary"
                        value={eventForm.location}
                        onChange={e => setEventForm(f => ({ ...f, location: e.target.value }))}
                      />
                      <DrawnInput
                        id="evt-leader"
                        label="Speaker / Leader"
                        placeholder="Ministry lead"
                        value={eventForm.speakerOrLeader}
                        onChange={e =>
                          setEventForm(f => ({ ...f, speakerOrLeader: e.target.value }))
                        }
                      />
                      <DrawnInput
                        id="evt-cap"
                        label="Capacity"
                        type="number"
                        min={1}
                        placeholder="Optional"
                        value={eventForm.capacity}
                        onChange={e => setEventForm(f => ({ ...f, capacity: e.target.value }))}
                      />
                    </div>
                    <div className="p-3 rounded-lg bg-cream-50 border border-cream-200 grid grid-cols-1 md:grid-cols-3 gap-2.5 items-end">
                      <div>
                        <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                          Event Banner Image
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          disabled={uploadingEventImg}
                          onChange={async e => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            if (backendMode === 'supabase') {
                              setUploadingEventImg(true);
                              try {
                                const { url } = await uploadChurchMedia(file, 'media');
                                setEventForm(f => ({ ...f, image: url }));
                                notify(`Uploaded event image "${file.name}"`);
                              } catch (err) {
                                notify(
                                  `Upload failed: ${err instanceof Error ? err.message : 'Unknown error'}`
                                );
                              } finally {
                                setUploadingEventImg(false);
                              }
                            } else {
                              const resized = await resizePortraitFile(file);
                              setEventForm(f => ({ ...f, image: resized }));
                            }
                          }}
                          className="w-full text-[11px] text-slate-600 file:mr-2 file:py-1.5 file:px-2.5 file:rounded-lg file:border-0 file:bg-alliance-600 file:text-white file:font-semibold hover:file:bg-alliance-700 cursor-pointer disabled:opacity-60"
                        />
                      </div>
                      <DrawnSelect
                        id="evt-lib-img"
                        label="Pick from Media Library"
                        value=""
                        className="lg:min-h-[34px] py-1 text-xs"
                        onChange={e => {
                          if (e.target.value) {
                            setEventForm(f => ({ ...f, image: e.target.value }));
                          }
                        }}
                      >
                        <option value="">Choose library image…</option>
                        {images.map(img => (
                          <option key={img.id} value={img.url}>
                            {img.title}
                          </option>
                        ))}
                      </DrawnSelect>
                      <DrawnInput
                        id="evt-img-url"
                        label="Image URL"
                        placeholder="/images/community-fellowship.jpg"
                        value={eventForm.image.startsWith('data:') ? '' : eventForm.image}
                        onChange={e => setEventForm(f => ({ ...f, image: e.target.value }))}
                        className="lg:min-h-[34px] py-1 text-xs"
                      />
                    </div>
                    <ResizingTextarea
                      id="evt-summary"
                      label="Summary"
                      minRows={2}
                      placeholder="Short event description..."
                      value={eventForm.summary}
                      onChange={e => setEventForm(f => ({ ...f, summary: e.target.value }))}
                    />
                    <div className="flex justify-end gap-2">
                      <DirectionalButton
                        type="button"
                        variant="outline-alliance"
                        size="sm"
                        className="h-9 px-3 text-xs"
                        onClick={() => {
                          setShowEventForm(false);
                          setEditingEventId(null);
                          setEventForm(EMPTY_EVENT_FORM);
                        }}
                      >
                        Cancel
                      </DirectionalButton>
                      <DirectionalButton type="submit" variant="crimson" size="sm" className="h-9 px-4 text-xs">
                        <Save className="w-3.5 h-3.5" />
                        <span>{editingEventId ? 'Save Changes' : 'Create Event'}</span>
                      </DirectionalButton>
                    </div>
                  </form>
                </ExpandableSurface>
              )}

              <section className="bg-white rounded-xl border border-slate-200/80 shadow-soft overflow-hidden">
                <div className="px-4 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-alliance-900">
                      {filteredEvents.length} Events
                    </span>
                    <span className="px-2 py-0.5 rounded bg-alliance-50 text-alliance-700 text-[10px] font-bold">
                      {totalRsvps} RSVPs
                    </span>
                  </div>
                  <div className="relative w-full sm:w-60">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      aria-label="Search events"
                      placeholder="Search title, category, venue..."
                      value={eventSearch}
                      onChange={e => setEventSearch(e.target.value)}
                      className="w-full h-8 pl-8 pr-2.5 rounded-lg bg-cream-50 border border-slate-200 text-xs focus:outline-none focus:border-alliance-500"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-cream-50 text-alliance-900 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3 w-10 text-center">Feat</th>
                        <th className="py-2.5 px-3">Title & Category</th>
                        <th className="py-2.5 px-3">Date & Time</th>
                        <th className="py-2.5 px-3">Location</th>
                        <th className="py-2.5 px-3 text-right">RSVPs</th>
                        {hasPermission('manage_events') && (
                          <th className="py-2.5 px-3 text-right">Actions</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredEvents.map(ev => (
                        <tr key={ev.id} className="hover:bg-cream-50/70 transition-colors">
                          <td className="py-2 px-3 text-center">
                            <button
                              type="button"
                              aria-label={`Toggle featured for ${ev.title}`}
                              disabled={!hasPermission('manage_events')}
                              onClick={() => {
                                updateEvent(ev.id, { isFeatured: !ev.isFeatured });
                                notify(
                                  `${ev.title} ${!ev.isFeatured ? 'featured' : 'unfeatured'}`
                                );
                              }}
                              className="w-7 h-7 inline-flex items-center justify-center rounded hover:bg-amber-50 disabled:opacity-40"
                            >
                              <Star
                                className={`w-4 h-4 ${
                                  ev.isFeatured
                                    ? 'fill-amber-400 text-amber-500'
                                    : 'text-slate-300'
                                }`}
                              />
                            </button>
                          </td>
                          <td className="py-2 px-3 min-w-[200px]">
                            <p className="font-bold text-alliance-900 truncate">{ev.title}</p>
                            <span className="inline-block mt-0.5 px-1.5 py-0.2 rounded bg-alliance-50 text-alliance-700 text-[10px] font-semibold">
                              {ev.category}
                            </span>
                          </td>
                          <td className="py-2 px-3 whitespace-nowrap text-slate-700">
                            {ev.date} · {ev.time}
                          </td>
                          <td className="py-2 px-3 whitespace-nowrap text-slate-600">
                            {ev.location}
                          </td>
                          <td className="py-2 px-3 text-right whitespace-nowrap font-bold text-alliance-800">
                            {ev.rsvpCount}
                            {ev.capacity ? (
                              <span className="font-normal text-slate-400"> / {ev.capacity}</span>
                            ) : null}
                          </td>
                          {hasPermission('manage_events') && (
                            <td className="py-2 px-3 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  aria-label={`Edit event ${ev.title}`}
                                  onClick={() => handleStartEditEvent(ev)}
                                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-alliance-700 hover:bg-alliance-50 transition-colors"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Delete event ${ev.title}`}
                                  onClick={() => {
                                    deleteEvent(ev.id);
                                    notify(`Deleted "${ev.title}"`);
                                  }}
                                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-crimson-600 hover:bg-crimson-50 transition-colors"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* PANEL 4B: 2027 BRANDED CHURCH CALENDAR */}
          {activeTab === 'calendar2027' && (
            <ChurchCalendar2027Studio
              canEdit={hasPermission('manage_events')}
              onNotify={notify}
            />
          )}

          {/* PANEL 5: STAFF, ELDERS & MINISTRY LEADERS (FULL CRUD) */}
          {activeTab === 'staff' && (
            <div className="space-y-3">
              {/* Sub-tab Switcher */}
              <div className="bg-white rounded-xl p-1.5 border border-slate-200/80 shadow-soft flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  {(
                    [
                      { id: 'staff', label: `Pastors & Staff (${staff.length})` },
                      { id: 'elders', label: `Elders (${elders.length})` },
                      { id: 'ministries', label: `Ministry Leaders (${ministryLeaders.length})` }
                    ] as const
                  ).map(t => (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={leadershipSubTab === t.id}
                      onClick={() => setLeadershipSubTab(t.id)}
                      className={`h-8 px-3 rounded-lg text-xs font-semibold transition-all ${
                        leadershipSubTab === t.id
                          ? 'bg-alliance-600 text-white shadow-sm'
                          : 'text-slate-600 hover:bg-cream-50'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                {hasPermission('manage_staff') && leadershipSubTab === 'elders' && (
                  <DirectionalButton
                    variant="crimson"
                    size="sm"
                    className="h-8 px-3 text-xs"
                    onClick={() => {
                      setEditingElderId(null);
                      setElderForm(EMPTY_ELDER_FORM);
                      setShowElderForm(v => !v);
                    }}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{showElderForm ? 'Close' : 'Add Elder'}</span>
                  </DirectionalButton>
                )}
                {hasPermission('manage_staff') && leadershipSubTab === 'ministries' && (
                  <DirectionalButton
                    variant="crimson"
                    size="sm"
                    className="h-8 px-3 text-xs"
                    onClick={() => {
                      setEditingMinistryId(null);
                      setMinistryForm(EMPTY_MINISTRY_LEADER_FORM);
                      setShowMinistryForm(v => !v);
                    }}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{showMinistryForm ? 'Close' : 'Add Ministry'}</span>
                  </DirectionalButton>
                )}
              </div>

              {!hasPermission('manage_staff') && (
                <div className="px-3.5 py-2.5 rounded-lg bg-amber-50 border border-amber-200 text-amber-900 flex items-center gap-2 text-xs">
                  <Lock className="w-4 h-4 flex-shrink-0" />
                  <span>Requires Pastor / Editor or Super Admin role.</span>
                </div>
              )}

              {leadershipSubTab === 'staff' && hasPermission('manage_staff') && (
                <ExpandableSurface open={showStaffForm}>
                  <form
                    onSubmit={handleSaveStaff}
                    className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-soft space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-alliance-900">
                        {editingStaffId ? 'Edit Leader' : 'Add Staff / Leader'}
                      </h2>
                      <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={staffForm.isSeniorPastor}
                          onChange={e =>
                            setStaffForm(f => ({ ...f, isSeniorPastor: e.target.checked }))
                          }
                          className="rounded border-slate-300 text-alliance-600 focus:ring-alliance-500"
                        />
                        <span>Senior Pastor</span>
                      </label>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3">
                      <DrawnInput
                        id="stf-name"
                        label="Full Name *"
                        required
                        placeholder="Pastor / Leader name"
                        value={staffForm.name}
                        onChange={e => setStaffForm(f => ({ ...f, name: e.target.value }))}
                      />
                      <DrawnInput
                        id="stf-role"
                        label="Role / Title *"
                        required
                        placeholder="Youth Pastor"
                        value={staffForm.role}
                        onChange={e => setStaffForm(f => ({ ...f, role: e.target.value }))}
                      />
                      <DrawnSelect
                        id="stf-dept"
                        label="Department"
                        value={staffForm.department}
                        onChange={e =>
                          setStaffForm(f => ({
                            ...f,
                            department: e.target.value as StaffMember['department']
                          }))
                        }
                      >
                        {STAFF_DEPARTMENTS.map(d => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </DrawnSelect>
                      <DrawnInput
                        id="stf-years"
                        label="Years Serving"
                        type="number"
                        min={0}
                        value={staffForm.yearsOfService}
                        onChange={e =>
                          setStaffForm(f => ({ ...f, yearsOfService: e.target.value }))
                        }
                      />
                      <DrawnInput
                        id="stf-email"
                        label="Email"
                        type="email"
                        placeholder="leader@church.org"
                        value={staffForm.email}
                        onChange={e => setStaffForm(f => ({ ...f, email: e.target.value }))}
                      />
                      <DrawnInput
                        id="stf-phone"
                        label="Phone"
                        placeholder="+27 ..."
                        value={staffForm.phone}
                        onChange={e => setStaffForm(f => ({ ...f, phone: e.target.value }))}
                      />
                      <DrawnInput
                        id="stf-hours"
                        label="Office Hours"
                        placeholder="Tue–Thu 09:00–15:00"
                        value={staffForm.officeHours}
                        onChange={e =>
                          setStaffForm(f => ({ ...f, officeHours: e.target.value }))
                        }
                      />
                      <DrawnInput
                        id="stf-scripture"
                        label="Favorite Scripture"
                        placeholder="Psalm 23:1"
                        value={staffForm.favoriteScripture}
                        onChange={e =>
                          setStaffForm(f => ({ ...f, favoriteScripture: e.target.value }))
                        }
                      />
                    </div>
                    {/* Portrait Photo Upload / Library Picker */}
                    <div className="p-3 rounded-lg bg-cream-50 border border-cream-200 flex flex-col md:flex-row md:items-center gap-3">
                      <div className="flex items-center gap-3 flex-shrink-0">
                        <LeaderAvatar
                          name={staffForm.name || 'New Leader'}
                          src={staffForm.image}
                          size="md"
                          tone={staffForm.isSeniorPastor ? 'crimson' : 'alliance'}
                        />
                        <div className="text-[11px] text-slate-600 leading-snug">
                          <p className="font-bold text-alliance-900">Portrait Photo</p>
                          <p>
                            {isRealPortrait(staffForm.image)
                              ? 'Custom portrait active'
                              : 'Using monogram medallion'}
                          </p>
                        </div>
                      </div>

                      <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 items-end">
                        <div>
                          <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                            Upload Portrait (auto-resized)
                          </label>
                          <input
                            type="file"
                            accept="image/*"
                            disabled={uploadingPortrait}
                            onChange={async e => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              if (backendMode === 'supabase') {
                                setUploadingPortrait(true);
                                try {
                                  const { url } = await uploadChurchMedia(file, 'portraits');
                                  setStaffForm(f => ({ ...f, image: url }));
                                  notify(`Uploaded portrait "${file.name}"`);
                                } catch (err) {
                                  notify(
                                    `Portrait upload failed: ${
                                      err instanceof Error ? err.message : 'Unknown error'
                                    }`
                                  );
                                } finally {
                                  setUploadingPortrait(false);
                                }
                                return;
                              }
                              try {
                                const resized = await resizePortraitFile(file);
                                setStaffForm(f => ({ ...f, image: resized }));
                                notify(`Loaded portrait "${file.name}"`);
                              } catch {
                                notify('Could not read portrait file');
                              }
                            }}
                            className="w-full text-[11px] text-slate-600 file:mr-2 file:py-1.5 file:px-2.5 file:rounded-lg file:border-0 file:bg-alliance-600 file:text-white file:font-semibold hover:file:bg-alliance-700 cursor-pointer disabled:opacity-60"
                          />
                          {uploadingPortrait && (
                            <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-alliance-700">
                              <Loader2 className="w-3 h-3 animate-spin" />
                              Uploading portrait...
                            </span>
                          )}
                        </div>

                        <DrawnSelect
                          id="stf-lib-img"
                          label="Or Pick from Media Library"
                          value=""
                          className="lg:min-h-[34px] py-1 text-xs"
                          onChange={e => {
                            if (e.target.value) {
                              setStaffForm(f => ({ ...f, image: e.target.value }));
                            }
                          }}
                        >
                          <option value="">Choose library image…</option>
                          {images.map(img => (
                            <option key={img.id} value={img.url}>
                              {img.title}
                            </option>
                          ))}
                        </DrawnSelect>

                        <div className="flex items-end gap-2">
                          <DrawnInput
                            id="stf-img-url"
                            label="Image URL"
                            placeholder="https://... or /images/..."
                            value={staffForm.image.startsWith('data:') ? '' : staffForm.image}
                            onChange={e =>
                              setStaffForm(f => ({ ...f, image: e.target.value }))
                            }
                            className="lg:min-h-[34px] py-1 text-xs"
                          />
                          {isRealPortrait(staffForm.image) && (
                            <button
                              type="button"
                              onClick={() => setStaffForm(f => ({ ...f, image: '' }))}
                              className="h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-[11px] font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap flex-shrink-0"
                            >
                              Use Monogram
                            </button>
                          )}
                        </div>
                      </div>
                    </div>

                    <ResizingTextarea
                      id="stf-summary"
                      label="Bio Summary"
                      minRows={2}
                      placeholder="Short leadership bio..."
                      value={staffForm.summary}
                      onChange={e => setStaffForm(f => ({ ...f, summary: e.target.value }))}
                    />
                    <div className="flex justify-end gap-2">
                      <DirectionalButton
                        type="button"
                        variant="outline-alliance"
                        size="sm"
                        className="h-9 px-3 text-xs"
                        onClick={() => {
                          setShowStaffForm(false);
                          setEditingStaffId(null);
                          setStaffForm(EMPTY_STAFF_FORM);
                        }}
                      >
                        Cancel
                      </DirectionalButton>
                      <DirectionalButton type="submit" variant="crimson" size="sm" className="h-9 px-4 text-xs">
                        <Save className="w-3.5 h-3.5" />
                        <span>{editingStaffId ? 'Save Changes' : 'Add Leader'}</span>
                      </DirectionalButton>
                    </div>
                  </form>
                </ExpandableSurface>
              )}

              {leadershipSubTab === 'staff' && (
                <section className="bg-white rounded-xl border border-slate-200/80 shadow-soft overflow-hidden">
                <div className="px-4 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-alliance-900">
                    {filteredStaff.length} Leaders
                  </span>
                  <div className="relative w-full sm:w-60">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      aria-label="Search staff"
                      placeholder="Search name, dept, role..."
                      value={staffSearch}
                      onChange={e => setStaffSearch(e.target.value)}
                      className="w-full h-8 pl-8 pr-2.5 rounded-lg bg-cream-50 border border-slate-200 text-xs focus:outline-none focus:border-alliance-500"
                    />
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-cream-50 text-alliance-900 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3">Leader</th>
                        <th className="py-2.5 px-3">Department</th>
                        <th className="py-2.5 px-3">Contact</th>
                        <th className="py-2.5 px-3">Hours</th>
                        <th className="py-2.5 px-3 text-right">Years</th>
                        {hasPermission('manage_staff') && (
                          <th className="py-2.5 px-3 text-right">Actions</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredStaff.map(m => (
                        <tr key={m.id} className="hover:bg-cream-50/70 transition-colors">
                          <td className="py-2 px-3 min-w-[220px]">
                            <div className="flex items-center gap-2.5">
                              <LeaderAvatar
                                name={m.name}
                                src={m.image}
                                size="sm"
                                tone={m.isSeniorPastor ? 'crimson' : 'alliance'}
                              />
                              <div className="min-w-0">
                                <div className="flex items-center gap-1.5">
                                  <span className="font-bold text-alliance-900 truncate">
                                    {m.name}
                                  </span>
                                  {m.isSeniorPastor && (
                                    <span className="px-1.5 py-0.2 rounded bg-crimson-50 text-crimson-700 text-[9px] font-bold uppercase flex-shrink-0">
                                      Senior
                                    </span>
                                  )}
                                </div>
                                <p className="text-[11px] text-slate-500 truncate">{m.role}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-2 px-3 whitespace-nowrap">
                            <span className="px-1.5 py-0.5 rounded bg-alliance-50 text-alliance-700 font-semibold text-[10px]">
                              {m.department}
                            </span>
                          </td>
                          <td className="py-2 px-3 whitespace-nowrap text-slate-600">
                            <p>{m.email || '—'}</p>
                            <p className="text-[11px] text-slate-400">{m.phone || ''}</p>
                          </td>
                          <td className="py-2 px-3 whitespace-nowrap text-slate-500">
                            {m.officeHours || '—'}
                          </td>
                          <td className="py-2 px-3 text-right whitespace-nowrap text-slate-700 font-semibold">
                            {m.yearsOfService}
                          </td>
                          {hasPermission('manage_staff') && (
                            <td className="py-2 px-3 text-right whitespace-nowrap">
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  aria-label={`Toggle Senior Pastor for ${m.name}`}
                                  title="Toggle Senior Pastor badge"
                                  onClick={() => {
                                    updateStaff(m.id, { isSeniorPastor: !m.isSeniorPastor });
                                    notify(`Updated Senior Pastor status for ${m.name}`);
                                  }}
                                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg hover:bg-amber-50 transition-colors"
                                >
                                  <Star
                                    className={`w-3.5 h-3.5 ${
                                      m.isSeniorPastor
                                        ? 'fill-amber-400 text-amber-500'
                                        : 'text-slate-300'
                                    }`}
                                  />
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Edit leader ${m.name}`}
                                  onClick={() => handleStartEditStaff(m)}
                                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-alliance-700 hover:bg-alliance-50 transition-colors"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  aria-label={`Delete leader ${m.name}`}
                                  onClick={() => {
                                    deleteStaff(m.id);
                                    notify(`Removed "${m.name}"`);
                                  }}
                                  className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-crimson-600 hover:bg-crimson-50 transition-colors"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
              )}

              {/* ELDERS SUB-TAB */}
              {leadershipSubTab === 'elders' && (
                <div className="space-y-3">
                  {hasPermission('manage_staff') && (
                    <ExpandableSurface open={showElderForm}>
                      <form
                        onSubmit={handleSaveElder}
                        className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-soft space-y-3"
                      >
                        <h3 className="text-xs font-bold uppercase tracking-wider text-alliance-900">
                          {editingElderId ? 'Edit Elder' : 'Add Elder'}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          <DrawnInput
                            id="eld-name"
                            label="Full Name *"
                            required
                            value={elderForm.name}
                            onChange={e => setElderForm(f => ({ ...f, name: e.target.value }))}
                          />
                          <DrawnInput
                            id="eld-title"
                            label="Title"
                            value={elderForm.title}
                            onChange={e => setElderForm(f => ({ ...f, title: e.target.value }))}
                          />
                        </div>
                        <ResizingTextarea
                          id="eld-bio"
                          label="Short Bio"
                          minRows={2}
                          value={elderForm.bio}
                          onChange={e => setElderForm(f => ({ ...f, bio: e.target.value }))}
                        />
                        <div className="flex justify-end gap-2">
                          <DirectionalButton
                            type="button"
                            variant="outline-alliance"
                            size="sm"
                            className="h-9 px-3 text-xs"
                            onClick={() => {
                              setShowElderForm(false);
                              setEditingElderId(null);
                              setElderForm(EMPTY_ELDER_FORM);
                            }}
                          >
                            Cancel
                          </DirectionalButton>
                          <DirectionalButton type="submit" variant="crimson" size="sm" className="h-9 px-4 text-xs">
                            <Save className="w-3.5 h-3.5" />
                            <span>{editingElderId ? 'Save Elder' : 'Add Elder'}</span>
                          </DirectionalButton>
                        </div>
                      </form>
                    </ExpandableSurface>
                  )}

                  <section className="bg-white rounded-xl border border-slate-200/80 shadow-soft overflow-hidden">
                    <div className="divide-y divide-slate-100">
                      {elders.map(el => (
                        <div key={el.id} className="p-3.5 flex items-start justify-between gap-3 hover:bg-cream-50/60">
                          <div className="min-w-0 space-y-0.5">
                            <p className="font-bold text-alliance-900 text-xs">{el.name}</p>
                            <p className="text-[11px] font-semibold text-alliance-700">{el.title}</p>
                            <p className="text-[11px] text-slate-600">{el.bio}</p>
                          </div>
                          {hasPermission('manage_staff') && (
                            <div className="flex items-center gap-1 flex-shrink-0">
                              <button
                                type="button"
                                aria-label={`Edit elder ${el.name}`}
                                onClick={() => {
                                  setEditingElderId(el.id);
                                  setElderForm({ name: el.name, title: el.title, bio: el.bio });
                                  setShowElderForm(true);
                                }}
                                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-alliance-700 hover:bg-alliance-50"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                aria-label={`Delete elder ${el.name}`}
                                onClick={() => {
                                  deleteElder(el.id);
                                  notify(`Removed elder "${el.name}"`);
                                }}
                                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-crimson-600 hover:bg-crimson-50"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {/* MINISTRY LEADERS SUB-TAB */}
              {leadershipSubTab === 'ministries' && (
                <div className="space-y-3">
                  {hasPermission('manage_staff') && (
                    <ExpandableSurface open={showMinistryForm}>
                      <form
                        onSubmit={handleSaveMinistryLeader}
                        className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-soft space-y-3"
                      >
                        <h3 className="text-xs font-bold uppercase tracking-wider text-alliance-900">
                          {editingMinistryId ? 'Edit Ministry Leader' : 'Add Ministry Leader'}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          <DrawnInput
                            id="ml-ministry"
                            label="Ministry Name *"
                            required
                            value={ministryForm.ministry}
                            onChange={e =>
                              setMinistryForm(f => ({ ...f, ministry: e.target.value }))
                            }
                          />
                          <DrawnInput
                            id="ml-leader"
                            label="Leader Name(s) *"
                            required
                            value={ministryForm.leader}
                            onChange={e =>
                              setMinistryForm(f => ({ ...f, leader: e.target.value }))
                            }
                          />
                          <DrawnSelect
                            id="ml-icon"
                            label="Icon"
                            value={ministryForm.iconName}
                            onChange={e =>
                              setMinistryForm(f => ({
                                ...f,
                                iconName: e.target.value as MinistryLeaderItem['iconName']
                              }))
                            }
                          >
                            {(['Music', 'Users', 'Layers', 'Heart', 'Sparkles', 'Handshake'] as const).map(
                              ic => (
                                <option key={ic} value={ic}>
                                  {ic}
                                </option>
                              )
                            )}
                          </DrawnSelect>
                        </div>
                        <ResizingTextarea
                          id="ml-desc"
                          label="Description"
                          minRows={2}
                          value={ministryForm.description}
                          onChange={e =>
                            setMinistryForm(f => ({ ...f, description: e.target.value }))
                          }
                        />
                        <div className="flex justify-end gap-2">
                          <DirectionalButton
                            type="button"
                            variant="outline-alliance"
                            size="sm"
                            className="h-9 px-3 text-xs"
                            onClick={() => {
                              setShowMinistryForm(false);
                              setEditingMinistryId(null);
                              setMinistryForm(EMPTY_MINISTRY_LEADER_FORM);
                            }}
                          >
                            Cancel
                          </DirectionalButton>
                          <DirectionalButton type="submit" variant="crimson" size="sm" className="h-9 px-4 text-xs">
                            <Save className="w-3.5 h-3.5" />
                            <span>{editingMinistryId ? 'Save Ministry' : 'Add Ministry'}</span>
                          </DirectionalButton>
                        </div>
                      </form>
                    </ExpandableSurface>
                  )}

                  <section className="bg-white rounded-xl border border-slate-200/80 shadow-soft overflow-hidden">
                    <div className="divide-y divide-slate-100">
                      {ministryLeaders.map(ml => (
                        <div key={ml.id} className="p-3.5 flex items-start justify-between gap-3 hover:bg-cream-50/60">
                          <div className="min-w-0 space-y-0.5">
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-alliance-900 text-xs">{ml.ministry}</p>
                              <span className="px-1.5 py-0.2 rounded bg-alliance-50 text-alliance-700 text-[10px] font-semibold">
                                {ml.leader}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-600">{ml.description}</p>
                          </div>
                          {hasPermission('manage_staff') && (
                            <div className="flex items-center gap-1 flex-shrink-0">
                              <button
                                type="button"
                                aria-label={`Edit ${ml.ministry}`}
                                onClick={() => {
                                  setEditingMinistryId(ml.id);
                                  setMinistryForm({
                                    ministry: ml.ministry,
                                    leader: ml.leader,
                                    iconName: ml.iconName,
                                    description: ml.description
                                  });
                                  setShowMinistryForm(true);
                                }}
                                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-alliance-700 hover:bg-alliance-50"
                              >
                                <Pencil className="w-3.5 h-3.5" />
                              </button>
                              <button
                                type="button"
                                aria-label={`Delete ${ml.ministry}`}
                                onClick={() => {
                                  deleteMinistryLeader(ml.id);
                                  notify(`Removed "${ml.ministry}"`);
                                }}
                                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-crimson-600 hover:bg-crimson-50"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}
            </div>
          )}

          {/* PANEL 6: PRAYER QUEUE */}
          {activeTab === 'prayers' &&
            (hasPermission('manage_prayers') ? (
              <section className="bg-white rounded-xl border border-slate-200/80 shadow-soft overflow-hidden">
                <div className="px-4 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {(['all', 'new', 'praying', 'answered'] as const).map(st => (
                      <button
                        key={st}
                        type="button"
                        aria-pressed={prayerFilter === st}
                        onClick={() => setPrayerFilter(st)}
                        className={`h-7 px-2.5 rounded-md text-[11px] font-semibold uppercase transition-all active:scale-95 ${
                          prayerFilter === st
                            ? st === 'new'
                              ? 'bg-[#b91c1c] text-white'
                              : st === 'answered'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-alliance-600 text-white'
                            : 'bg-cream-50 border border-cream-200 text-slate-600 hover:border-alliance-300'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold text-slate-500">
                      {filteredPrayers.length} shown · {newPrayerCount} new
                    </span>
                    {backendMode === 'supabase' && (
                      <button
                        type="button"
                        onClick={() => void handleRefreshInbox()}
                        disabled={refreshingInbox}
                        className="h-7 px-2.5 rounded-md border border-slate-200 bg-white hover:bg-alliance-50 text-alliance-700 text-[11px] font-semibold inline-flex items-center gap-1"
                      >
                        <RefreshCw className={`w-3 h-3 ${refreshingInbox ? 'animate-spin' : ''}`} />
                        <span>Refresh</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="divide-y divide-slate-100">
                  {filteredPrayers.map(pr => {
                    const isNoteOpen = openNoteId === pr.id;
                    return (
                      <div key={pr.id} className="p-3.5 space-y-2 hover:bg-cream-50/50">
                        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2">
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              <span className="font-bold text-alliance-900 text-xs">
                                {pr.requesterName}
                              </span>
                              <span className="px-1.5 py-0.2 rounded bg-alliance-50 text-alliance-700 text-[10px] font-semibold">
                                {pr.category}
                              </span>
                              {pr.isConfidential && (
                                <span className="px-1.5 py-0.2 rounded bg-crimson-50 text-crimson-700 text-[10px] font-semibold inline-flex items-center gap-0.5">
                                  <Lock className="w-2.5 h-2.5" /> Confidential
                                </span>
                              )}
                              <span className="text-[11px] text-slate-400">{pr.submittedAt}</span>
                            </div>
                            <p className="text-slate-700 text-xs italic">"{pr.requestText}"</p>
                            {pr.pastorNotes && !isNoteOpen && (
                              <p className="text-[11px] text-alliance-700 bg-alliance-50/60 px-2 py-1 rounded inline-block">
                                Note: {pr.pastorNotes}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 flex-wrap flex-shrink-0">
                            {(['new', 'praying', 'answered'] as const).map(st => {
                              const active = pr.status === st;
                              const activeClass =
                                st === 'answered'
                                  ? 'bg-emerald-600 text-white'
                                  : st === 'new'
                                  ? 'bg-[#b91c1c] text-white'
                                  : 'bg-alliance-600 text-white';
                              return (
                                <button
                                  key={st}
                                  type="button"
                                  aria-pressed={active}
                                  onClick={() => {
                                    updatePrayerStatus(pr.id, st);
                                    notify(`Marked ${pr.requesterName} as ${st}`);
                                  }}
                                  className={`h-8 px-2.5 rounded-md text-[10px] font-bold uppercase transition-all active:scale-95 ${
                                    active
                                      ? `${activeClass} shadow-sm`
                                      : 'bg-white border border-slate-200 text-slate-600 hover:border-alliance-300'
                                  }`}
                                >
                                  {st}
                                </button>
                              );
                            })}
                            <button
                              type="button"
                              aria-label={`Pastoral note for ${pr.requesterName}`}
                              onClick={() => {
                                if (isNoteOpen) {
                                  setOpenNoteId(null);
                                } else {
                                  setOpenNoteId(pr.id);
                                  setNoteDraft(pr.pastorNotes || '');
                                }
                              }}
                              className="h-8 px-2 rounded-md border border-slate-200 bg-white text-slate-600 hover:border-alliance-400 hover:text-alliance-700 inline-flex items-center gap-1 text-[10px] font-semibold"
                            >
                              <MessageSquarePlus className="w-3.5 h-3.5" />
                              <span>Note</span>
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete prayer request from ${pr.requesterName}`}
                              onClick={() => {
                                if (confirmPrayerDeleteId === pr.id) {
                                  deletePrayerRequest(pr.id);
                                  setConfirmPrayerDeleteId(null);
                                  notify(`Deleted prayer request from ${pr.requesterName}`);
                                } else {
                                  setConfirmPrayerDeleteId(pr.id);
                                }
                              }}
                              className={`h-8 px-2 rounded-md text-[10px] font-bold inline-flex items-center gap-1 transition-colors ${
                                confirmPrayerDeleteId === pr.id
                                  ? 'bg-[#b91c1c] text-white'
                                  : 'bg-crimson-50 text-[#b91c1c] hover:bg-crimson-100'
                              }`}
                            >
                              {confirmPrayerDeleteId === pr.id ? (
                                <span>Sure?</span>
                              ) : (
                                <Trash2 className="w-3.5 h-3.5" />
                              )}
                            </button>
                          </div>
                        </div>

                        <ExpandableSurface open={isNoteOpen}>
                          <div className="pt-2 flex flex-col sm:flex-row gap-2 items-stretch sm:items-end">
                            <div className="flex-1">
                              <ResizingTextarea
                                id={`note-${pr.id}`}
                                label="Pastoral Follow-Up Note"
                                minRows={1}
                                placeholder="Add confidential follow-up notes..."
                                value={noteDraft}
                                onChange={e => setNoteDraft(e.target.value)}
                              />
                            </div>
                            <DirectionalButton
                              variant="alliance"
                              size="sm"
                              className="h-9 px-3 text-xs flex-shrink-0"
                              onClick={() => {
                                updatePrayerStatus(pr.id, pr.status, noteDraft.trim());
                                notify(`Saved note for ${pr.requesterName}`);
                                setOpenNoteId(null);
                              }}
                            >
                              <Save className="w-3.5 h-3.5" />
                              <span>Save Note</span>
                            </DirectionalButton>
                          </div>
                        </ExpandableSurface>
                      </div>
                    );
                  })}
                  {filteredPrayers.length === 0 && (
                    <div className="p-8 text-center text-xs text-slate-500">
                      No prayer requests match this filter.
                    </div>
                  )}
                </div>
              </section>
            ) : (
              <div className="bg-white rounded-xl p-8 border border-slate-200 text-center space-y-2">
                <Lock className="w-8 h-8 text-crimson-600 mx-auto" />
                <h3 className="font-bold text-sm text-alliance-900">Restricted Access</h3>
                <p className="text-xs text-slate-500">
                  Only Pastor / Editor and Super Admin roles can view prayer requests.
                </p>
              </div>
            ))}

          {/* PANEL 7: INBOX MESSAGES */}
          {activeTab === 'messages' && (
            <section className="bg-white rounded-xl border border-slate-200/80 shadow-soft overflow-hidden">
              <div className="px-4 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-alliance-900">
                    Contact &amp; Visit Inbox ({contactMessages.length})
                  </span>
                  {unreadMessageCount > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-crimson-50 text-crimson-700 text-[10px] font-bold">
                      {unreadMessageCount} unread
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] text-slate-500 hidden sm:inline">
                    Contact Form &amp; Plan Your Visit
                  </span>
                  {backendMode === 'supabase' && (
                    <button
                      type="button"
                      onClick={() => void handleRefreshInbox()}
                      disabled={refreshingInbox}
                      className="h-7 px-2.5 rounded-md border border-slate-200 bg-white hover:bg-alliance-50 text-alliance-700 text-[11px] font-semibold inline-flex items-center gap-1"
                    >
                      <RefreshCw className={`w-3 h-3 ${refreshingInbox ? 'animate-spin' : ''}`} />
                      <span>Refresh</span>
                    </button>
                  )}
                </div>
              </div>

              {contactMessages.length === 0 ? (
                <div className="p-10 text-center space-y-1.5">
                  <Mail className="w-7 h-7 text-slate-300 mx-auto" />
                  <p className="text-xs font-semibold text-slate-600">Inbox is empty</p>
                  <p className="text-[11px] text-slate-400">
                    Submissions from the Contact page &amp; Plan Your Visit will appear here immediately.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-cream-50 text-alliance-900 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3">Sender</th>
                        <th className="py-2.5 px-3">Subject</th>
                        <th className="py-2.5 px-3">Message</th>
                        <th className="py-2.5 px-3 whitespace-nowrap">Submitted</th>
                        <th className="py-2.5 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {contactMessages.map(msg => (
                        <tr
                          key={msg.id}
                          className={`hover:bg-cream-50/70 align-top ${
                            !msg.isRead ? 'bg-alliance-50/25' : ''
                          }`}
                        >
                          <td className="py-2.5 px-3 whitespace-nowrap">
                            <p className="font-bold text-alliance-900 flex items-center gap-1.5">
                              {!msg.isRead && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#b91c1c] flex-shrink-0" />
                              )}
                              <span>
                                {msg.firstName} {msg.lastName}
                              </span>
                            </p>
                            <p className="text-[11px] text-slate-500">{msg.email}</p>
                            {msg.phone && (
                              <p className="text-[10px] text-slate-400">{msg.phone}</p>
                            )}
                          </td>
                          <td className="py-2.5 px-3 whitespace-nowrap">
                            <span className="px-1.5 py-0.5 rounded bg-alliance-50 text-alliance-700 font-semibold text-[10px] uppercase">
                              {msg.subject}
                            </span>
                            {msg.newsletter && (
                              <span className="ml-1 px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold text-[10px]">
                                Newsletter
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 px-3 text-slate-700 max-w-xl">
                            {msg.message}
                          </td>
                          <td className="py-2.5 px-3 whitespace-nowrap text-[11px] text-slate-400">
                            {msg.submittedAt}
                          </td>
                          <td className="py-2.5 px-3 text-right whitespace-nowrap">
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                title={msg.isRead ? 'Mark as unread' : 'Mark as read'}
                                onClick={() => toggleContactMessageRead(msg.id)}
                                className="w-8 h-8 inline-flex items-center justify-center rounded-lg text-alliance-700 hover:bg-alliance-50 transition-colors"
                              >
                                {msg.isRead ? (
                                  <Mail className="w-3.5 h-3.5" />
                                ) : (
                                  <MailOpen className="w-3.5 h-3.5" />
                                )}
                              </button>
                              <button
                                type="button"
                                aria-label={`Delete message from ${msg.email}`}
                                onClick={() => {
                                  if (confirmMessageDeleteId === msg.id) {
                                    deleteContactMessage(msg.id);
                                    setConfirmMessageDeleteId(null);
                                    notify(`Deleted message from ${msg.firstName || msg.email}`);
                                  } else {
                                    setConfirmMessageDeleteId(msg.id);
                                  }
                                }}
                                className={`h-8 px-2 rounded-lg text-[10px] font-bold inline-flex items-center transition-colors ${
                                  confirmMessageDeleteId === msg.id
                                    ? 'bg-[#b91c1c] text-white'
                                    : 'text-crimson-600 hover:bg-crimson-50'
                                }`}
                              >
                                {confirmMessageDeleteId === msg.id ? (
                                  'Sure?'
                                ) : (
                                  <Trash2 className="w-3.5 h-3.5" />
                                )}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          )}

          {/* PANEL 8: ROLES & USERS (RBAC) */}
          {activeTab === 'rbac' && (
            <div className="space-y-3">
              {/* Single Slim Inline Permission Strip */}
              <div className="bg-white rounded-xl px-4 py-2.5 border border-slate-200/80 shadow-soft flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs">
                  <Shield className="w-3.5 h-3.5 text-alliance-600" />
                  <span className="font-bold text-alliance-900">{currentUser.name}</span>
                  <span className="text-slate-400">({ROLE_LABELS[currentUser.role]}):</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {permissionBadges.map(item => {
                    const granted = hasPermission(item.perm);
                    return (
                      <span
                        key={item.perm}
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold border ${
                          granted
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            : 'bg-slate-50 border-slate-200 text-slate-400'
                        }`}
                      >
                        {granted ? (
                          <CheckCircle className="w-3 h-3" />
                        ) : (
                          <Lock className="w-3 h-3" />
                        )}
                        <span>{item.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              {hasPermission('manage_users') && (
                <ExpandableSurface open={showUserForm}>
                  <form
                    onSubmit={handleCreateUser}
                    className="bg-white rounded-xl p-4 border border-slate-200/80 shadow-soft space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-alliance-900">
                        Create Admin / Leader Account
                      </span>
                      {backendMode === 'supabase' && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                            authApiConfigured
                              ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                              : 'bg-amber-50 border-amber-200 text-amber-800'
                          }`}
                        >
                          {authApiConfigured
                            ? 'Live Auth API Ready (creates real login)'
                            : 'Profile-only (set SUPABASE_SECRET_KEY on Render for 1-click logins)'}
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3 items-end">
                      <DrawnInput
                        id="rbac-name"
                        label="Full Name *"
                        required
                        placeholder="Leader name"
                        value={newUserName}
                        onChange={e => setNewUserName(e.target.value)}
                      />
                      <DrawnInput
                        id="rbac-email"
                        label="Email *"
                        type="email"
                        required
                        placeholder="name@church.org"
                        value={newUserEmail}
                        onChange={e => setNewUserEmail(e.target.value)}
                      />
                      <DrawnInput
                        id="rbac-password"
                        label={
                          backendMode === 'supabase' && authApiConfigured
                            ? 'Temp Password *'
                            : 'Temp Password'
                        }
                        type="password"
                        required={backendMode === 'supabase' && authApiConfigured}
                        placeholder="Min 8 chars"
                        value={newUserPassword}
                        onChange={e => setNewUserPassword(e.target.value)}
                      />
                      <DrawnInput
                        id="rbac-title"
                        label="Title"
                        placeholder="Church Leader"
                        value={newUserTitle}
                        onChange={e => setNewUserTitle(e.target.value)}
                      />
                      <DrawnSelect
                        id="rbac-role"
                        label="Role"
                        value={newUserRole}
                        onChange={e => setNewUserRole(e.target.value as Role)}
                      >
                        <option value="super_admin">Super Admin</option>
                        <option value="pastor_editor">Pastor / Editor</option>
                        <option value="media_manager">Media Manager</option>
                        <option value="ministry_leader">Ministry Leader</option>
                      </DrawnSelect>
                      <DirectionalButton
                        type="submit"
                        variant="crimson"
                        size="sm"
                        disabled={creatingUser}
                        className="h-11 w-full text-xs"
                      >
                        {creatingUser ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                        <span>{creatingUser ? 'Creating...' : 'Create User'}</span>
                      </DirectionalButton>
                    </div>
                  </form>
                </ExpandableSurface>
              )}

              <section className="bg-white rounded-xl border border-slate-200/80 shadow-soft overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="bg-cream-50 text-alliance-900 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-3">User</th>
                        <th className="py-2.5 px-3">Role</th>
                        <th className="py-2.5 px-3">Status</th>
                        <th className="py-2.5 px-3">Last Active</th>
                        {hasPermission('manage_users') && (
                          <th className="py-2.5 px-3 text-right">Assign Role</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {users.map(u => {
                        const isSelf = u.id === currentUser.id;
                        const isActive = u.status === 'active';
                        return (
                          <tr key={u.id} className="hover:bg-cream-50/70">
                            <td className="py-2 px-3">
                              <p className="font-bold text-alliance-900">
                                {u.name}
                                {isSelf && (
                                  <span className="ml-1.5 px-1.5 py-0.2 rounded bg-alliance-100 text-alliance-700 text-[9px] font-bold uppercase">
                                    You
                                  </span>
                                )}
                              </p>
                              <p className="text-slate-500 text-[11px]">{u.email}</p>
                            </td>
                            <td className="py-2 px-3 whitespace-nowrap">
                              <span className="px-2 py-0.5 rounded bg-alliance-50 text-alliance-700 font-semibold uppercase text-[10px]">
                                {ROLE_LABELS[u.role]}
                              </span>
                            </td>
                            <td className="py-2 px-3 whitespace-nowrap">
                              {hasPermission('manage_users') ? (
                                <button
                                  type="button"
                                  disabled={isSelf}
                                  title={
                                    isSelf
                                      ? 'Cannot suspend active user'
                                      : `Toggle status for ${u.name}`
                                  }
                                  onClick={() => {
                                    toggleUserStatus(u.id);
                                    notify(
                                      `${u.name} set to ${isActive ? 'suspended' : 'active'}`
                                    );
                                  }}
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border transition-colors disabled:opacity-50 ${
                                    isActive
                                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:bg-emerald-100'
                                      : 'bg-crimson-50 border-crimson-200 text-crimson-700 hover:bg-crimson-100'
                                  }`}
                                >
                                  {u.status}
                                </button>
                              ) : (
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                                    isActive
                                      ? 'bg-emerald-50 text-emerald-700'
                                      : 'bg-crimson-50 text-crimson-700'
                                  }`}
                                >
                                  {u.status}
                                </span>
                              )}
                            </td>
                            <td className="py-2 px-3 text-slate-500 whitespace-nowrap">
                              {u.lastLogin}
                            </td>
                            {hasPermission('manage_users') && (
                              <td className="py-2 px-3 text-right min-w-[200px]">
                                <div className="inline-flex items-center justify-end gap-1.5">
                                  <DrawnSelect
                                    aria-label={`Change role for ${u.name}`}
                                    value={u.role}
                                    onChange={e => {
                                      updateUserRole(u.id, e.target.value as Role);
                                      notify(
                                        `Updated ${u.name} to ${
                                          ROLE_LABELS[e.target.value as Role]
                                        }`
                                      );
                                    }}
                                    className="text-xs py-1 lg:min-h-[34px] min-h-[38px]"
                                  >
                                    <option value="super_admin">Super Admin</option>
                                    <option value="pastor_editor">Pastor / Editor</option>
                                    <option value="media_manager">Media Manager</option>
                                    <option value="ministry_leader">Ministry Leader</option>
                                  </DrawnSelect>
                                  {!isSelf && (
                                    <button
                                      type="button"
                                      aria-label={`Delete user ${u.name}`}
                                      onClick={async () => {
                                        if (confirmUserDeleteId === u.id) {
                                          const { error } = await deleteUser(
                                            u.id,
                                            authApiConfigured
                                          );
                                          setConfirmUserDeleteId(null);
                                          notify(
                                            error
                                              ? `Delete failed: ${error}`
                                              : `Deleted ${u.name}`
                                          );
                                        } else {
                                          setConfirmUserDeleteId(u.id);
                                        }
                                      }}
                                      className={`h-8 px-2 rounded-lg text-[10px] font-bold inline-flex items-center transition-colors flex-shrink-0 ${
                                        confirmUserDeleteId === u.id
                                          ? 'bg-[#b91c1c] text-white'
                                          : 'text-crimson-600 hover:bg-crimson-50'
                                      }`}
                                    >
                                      {confirmUserDeleteId === u.id ? (
                                        'Sure?'
                                      ) : (
                                        <Trash2 className="w-3.5 h-3.5" />
                                      )}
                                    </button>
                                  )}
                                </div>
                              </td>
                            )}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          )}

          {/* PANEL 9: AUDIT LOG */}
          {activeTab === 'logs' && (
            <section className="bg-white rounded-xl border border-slate-200/80 shadow-soft overflow-hidden">
              <div className="px-4 py-2.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-alliance-900">
                  Audit Activity ({filteredLogs.length})
                </span>
                <div className="relative w-full sm:w-64">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    aria-label="Filter audit logs"
                    placeholder="Filter user, action, details..."
                    value={logSearch}
                    onChange={e => setLogSearch(e.target.value)}
                    className="w-full h-8 pl-8 pr-2.5 rounded-lg bg-cream-50 border border-slate-200 text-xs focus:outline-none focus:border-alliance-500"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-xs text-left">
                  <thead className="bg-cream-50 text-alliance-900 uppercase font-bold text-[10px] tracking-wider border-b border-slate-200">
                    <tr>
                      <th className="py-2.5 px-3 whitespace-nowrap">Timestamp</th>
                      <th className="py-2.5 px-3 whitespace-nowrap">User</th>
                      <th className="py-2.5 px-3 whitespace-nowrap">Role</th>
                      <th className="py-2.5 px-3 whitespace-nowrap">Action</th>
                      <th className="py-2.5 px-3">Details</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredLogs.map(log => (
                      <tr key={log.id} className="hover:bg-cream-50/70">
                        <td className="py-2 px-3 whitespace-nowrap text-[11px] text-slate-400">
                          {log.timestamp}
                        </td>
                        <td className="py-2 px-3 whitespace-nowrap font-semibold text-alliance-900">
                          {log.userName}
                        </td>
                        <td className="py-2 px-3 whitespace-nowrap text-[10px] font-semibold uppercase text-slate-500">
                          {ROLE_LABELS[log.userRole]}
                        </td>
                        <td className="py-2 px-3 whitespace-nowrap font-mono text-[11px] font-semibold text-alliance-700">
                          {log.action}
                        </td>
                        <td className="py-2 px-3 text-slate-600">{log.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Live SuccessPulse Feedback Toast */}
      {toastMessage && (
        <div className="no-print fixed bottom-5 right-5 z-50">
          <SuccessPulse triggerKey={toastPulseKey} tone="emerald" rounded="xl">
            <div className="px-3.5 py-2.5 rounded-xl bg-alliance-900 text-white text-xs font-semibold shadow-2xl flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{toastMessage}</span>
            </div>
          </SuccessPulse>
        </div>
      )}
    </div>
  );
};
