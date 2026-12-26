import React, { useEffect, useState } from 'react';
import {
  LayoutDashboard,
  ToggleLeft,
  ToggleRight,
  Image as ImageIcon,
  Users,
  Video,
  Calendar,
  Heart,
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
  Music
} from 'lucide-react';
import { useChurch, Permission } from '../context/ChurchContext';
import { Role, HeroFormula, ImageAsset } from '../types';
import { IMAGE_SLOTS } from '../data/initialData';
import { ChurchLogo } from '../components/common/ChurchLogo';
import { OptimizedImage } from '../components/ui/OptimizedImage';
import { DirectionalButton } from '../components/ui/DirectionalButton';
import { SplitButton } from '../components/ui/SplitButton';
import { SelectableCard } from '../components/ui/SelectableCard';
import { DrawnInput, DrawnSelect } from '../components/ui/FormFields';
import { ExpandableSurface } from '../components/ui/ExpandableSurface';
import { BlurIconSwap } from '../components/ui/BlurIconSwap';
import { SuccessPulse } from '../components/ui/SuccessPulse';
import { RubberBandStrip } from '../components/ui/RubberBandStrip';
import { SwellingRing } from '../components/ui/SwellingRing';
import { AssembledLink } from '../components/ui/AssembledLink';
import { useInteractionFrequency } from '../hooks/useInteractionFrequency';

interface AdminPageProps {
  onNavigateHome: () => void;
}

type AdminTab =
  | 'overview'
  | 'features'
  | 'images'
  | 'sermons'
  | 'events'
  | 'prayers'
  | 'rbac'
  | 'logs';

interface NavItemConfig {
  id: AdminTab;
  label: string;
  description: string;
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

export const AdminPage: React.FC<AdminPageProps> = ({ onNavigateHome }) => {
  const {
    currentUser,
    setCurrentUser,
    users,
    addUser,
    updateUserRole,
    featureFlags,
    updateFeatureFlags,
    setHeroFormula,
    images,
    addImage,
    deleteImage,
    assignImageToSlot,
    sermons,
    deleteSermon,
    events,
    deleteEvent,
    prayerRequests,
    updatePrayerStatus,
    auditLogs,
    hasPermission,
    resetToDefaults,
    getImageBySlot
  } = useChurch();

  const logoUrl = getImageBySlot('Church Logo', '/images/tacsa-logo.png');
  const navFreq = useInteractionFrequency('admin-nav');

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showUploadPanel, setShowUploadPanel] = useState(false);

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastPulseKey, setToastPulseKey] = useState(0);

  const [newImageTitle, setNewImageTitle] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newImageCategory, setNewImageCategory] = useState<ImageAsset['category']>('hero');
  const [newImageSlot, setNewImageSlot] = useState('');
  const [imageCategoryFilter, setImageCategoryFilter] = useState('all');

  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<Role>('pastor_editor');

  const notify = (msg: string) => {
    setToastMessage(msg);
    setToastPulseKey(k => k + 1);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const t = window.setTimeout(() => setToastMessage(null), 2800);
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
  const totalRsvps = events.reduce((sum, ev) => sum + (ev.rsvpCount || 0), 0);

  const navGroups: NavGroupConfig[] = [
    {
      label: 'Site & Experience',
      items: [
        {
          id: 'overview',
          label: 'Overview',
          description: 'Live church metrics, permissions & recent activity',
          icon: LayoutDashboard
        },
        {
          id: 'features',
          label: 'Features & Layout',
          description: 'Switch hero layouts, site toggles & announcement bar',
          icon: ToggleRight,
          reqPerm: 'toggle_features'
        },
        {
          id: 'images',
          label: 'Media & Images',
          description: 'Upload assets & assign them to live page slots',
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
          description: 'Manage recorded messages & interactive notes',
          icon: Video,
          reqPerm: 'manage_sermons',
          badge: sermons.length,
          badgeTone: 'alliance'
        },
        {
          id: 'events',
          label: 'Events',
          description: 'Track upcoming gatherings & RSVP counts',
          icon: Calendar,
          reqPerm: 'manage_events',
          badge: events.length,
          badgeTone: 'alliance'
        },
        {
          id: 'prayers',
          label: 'Prayer Queue',
          description: 'Confidential pastoral prayer requests & status',
          icon: Heart,
          reqPerm: 'manage_prayers',
          badge: newPrayerCount > 0 ? newPrayerCount : prayerRequests.length,
          badgeTone: newPrayerCount > 0 ? 'crimson' : 'alliance'
        }
      ]
    },
    {
      label: 'Access & System',
      items: [
        {
          id: 'rbac',
          label: 'Roles & Users',
          description: 'Manage RBAC permissions & leadership accounts',
          icon: Users,
          reqPerm: 'manage_users',
          badge: users.length,
          badgeTone: 'alliance'
        },
        {
          id: 'logs',
          label: 'Audit Log',
          description: 'Track every change & reset demo defaults',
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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setNewImageUrl(reader.result as string);
      reader.readAsDataURL(file);
    }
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
      size: 'Custom'
    });
    notify(`Added "${newImageTitle}" to library`);
    setNewImageTitle('');
    setNewImageUrl('');
    setNewImageSlot('');
    setShowUploadPanel(false);
  };

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) return;
    addUser({
      name: newUserName,
      email: newUserEmail,
      role: newUserRole,
      title: 'Church Leader',
      avatar: '/images/tacsa-logo.png',
      status: 'active'
    });
    notify(`Added ${newUserName} (${ROLE_LABELS[newUserRole]})`);
    setNewUserName('');
    setNewUserEmail('');
  };

  const filteredImages = images.filter(img =>
    imageCategoryFilter === 'all' ? true : img.category === imageCategoryFilter
  );

  const permissionBadges: { perm: Permission; label: string }[] = [
    { perm: 'toggle_features', label: 'Features & Hero' },
    { perm: 'manage_images', label: 'Media Library' },
    { perm: 'manage_sermons', label: 'Sermons' },
    { perm: 'manage_events', label: 'Events' },
    { perm: 'manage_prayers', label: 'Prayer Queue' },
    { perm: 'manage_users', label: 'RBAC & Users' },
    { perm: 'system_settings', label: 'System Reset' }
  ];

  // Shared sidebar body rendered in both desktop sticky rail & mobile animated drawer
  const renderSidebarContent = (isMobileDrawer: boolean) => {
    let itemCounter = 0;
    return (
      <div className="flex flex-col h-full bg-white border-r border-slate-200/80">
        {/* Sidebar Brand */}
        <div className="px-5 py-5 border-b border-slate-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <ChurchLogo
              src={logoUrl}
              alt="Hendrina Alliance Church Logo"
              className="h-9 w-auto block flex-shrink-0"
            />
            <div className="min-w-0">
              <p className="text-sm font-bold text-alliance-900 truncate leading-tight">
                Hendrina Alliance
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="text-[11px] font-medium text-slate-500">Admin Console</span>
                <span className="px-1.5 py-0.2 rounded bg-alliance-50 text-alliance-700 text-[9px] font-bold uppercase tracking-wider">
                  RBAC
                </span>
              </div>
            </div>
          </div>

          {isMobileDrawer && (
            <button
              type="button"
              aria-label="Close admin menu"
              onClick={() => setSidebarOpen(false)}
              className="w-11 h-11 flex items-center justify-center rounded-lg text-slate-600 hover:bg-slate-100 active:scale-95 transition-colors flex-shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Organized Control Groups */}
        <nav
          aria-label="Admin sidebar navigation"
          className="flex-1 overflow-y-auto custom-scrollbar px-3.5 py-4 space-y-5"
        >
          {navGroups.map(group => (
            <div key={group.label} className="space-y-1">
              <p className="px-3 pb-1 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-400">
                {group.label}
              </p>
              {group.items.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                const isAllowed = !item.reqPerm || hasPermission(item.reqPerm);
                const delay = 55 + itemCounter++ * 38;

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
                      isMobileDrawer ? 'admin-cascade-item' : ''
                    } w-full min-h-[44px] px-3 py-2.5 rounded-xl flex items-center justify-between gap-2 text-left transition-all duration-150 active:scale-[0.98] group ${
                      isActive
                        ? 'bg-alliance-600 text-white shadow-sm'
                        : isAllowed
                        ? 'text-slate-700 hover:bg-alliance-50 hover:text-alliance-800'
                        : 'text-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 flex-shrink-0 ${
                          isActive
                            ? 'text-white'
                            : isAllowed
                            ? 'text-alliance-600 group-hover:text-alliance-700'
                            : 'text-slate-300'
                        }`}
                      />
                      <span className="text-sm font-semibold truncate">{item.label}</span>
                    </span>

                    <span className="flex items-center gap-1.5 flex-shrink-0">
                      {!isAllowed && (
                        <Lock
                          className={`w-3.5 h-3.5 ${
                            isActive ? 'text-white/80' : 'text-crimson-400'
                          }`}
                        />
                      )}
                      {typeof item.badge === 'number' && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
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

        {/* Anchored Footer: Active User / Role Switcher + View Live Site */}
        <div className="p-4 border-t border-slate-100 bg-cream-50/70 space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Shield className="w-3 h-3 text-alliance-600" />
                Active Role
              </span>
              <span className="px-2 py-0.5 rounded-full bg-alliance-50 text-alliance-700 text-[10px] font-bold uppercase">
                {ROLE_LABELS[currentUser.role]}
              </span>
            </div>
            <DrawnSelect
              aria-label="Switch active admin user"
              value={currentUser.id}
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

          <DirectionalButton
            variant="outline-alliance"
            size="sm"
            className="w-full min-h-[42px]"
            onClick={onNavigateHome}
          >
            <Eye className="w-4 h-4" />
            <span>View Live Site</span>
          </DirectionalButton>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-cream-50 text-slate-900 flex flex-col lg:flex-row">
      {/* Desktop Sticky Left Sidebar */}
      <aside className="hidden lg:flex lg:w-72 lg:flex-shrink-0 lg:sticky lg:top-0 lg:h-screen z-30">
        <div className="w-full h-full">{renderSidebarContent(false)}</div>
      </aside>

      {/* Mobile Sticky Top Header */}
      <header className="lg:hidden sticky top-0 z-30 bg-white/85 backdrop-blur-xl border-b border-slate-200/80 px-4 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            aria-label="Toggle admin sidebar menu"
            aria-expanded={sidebarOpen}
            onClick={() => {
              navFreq.record();
              setSidebarOpen(v => !v);
            }}
            className={`min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border transition-colors active:scale-95 flex-shrink-0 ${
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
            className="h-8 w-auto block flex-shrink-0"
          />
          <span className="text-sm font-bold text-alliance-900 truncate">
            {currentMeta.label}
          </span>
        </div>

        <button
          type="button"
          onClick={onNavigateHome}
          className="min-h-[40px] px-3 rounded-lg bg-alliance-600 text-white text-xs font-semibold flex items-center gap-1.5 flex-shrink-0 active:scale-95 transition-transform"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Site</span>
        </button>
      </header>

      {/* Mobile Animated Left Slide-In Sidebar Drawer */}
      <div
        aria-hidden={!sidebarOpen}
        onClick={() => setSidebarOpen(false)}
        className={`lg:hidden fixed inset-0 z-50 flex overflow-hidden transition-all duration-250 ${
          sidebarOpen
            ? 'opacity-100 pointer-events-auto bg-alliance-950/50 backdrop-blur-sm'
            : 'opacity-0 pointer-events-none bg-alliance-950/0'
        }`}
      >
        <aside
          data-open={sidebarOpen ? 'true' : 'false'}
          onClick={e => e.stopPropagation()}
          className="admin-drawer-left w-72 max-w-[85vw] h-full shadow-2xl overflow-hidden"
        >
          {renderSidebarContent(true)}
        </aside>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Desktop Context Top Bar */}
        <div className="hidden lg:flex items-center justify-between gap-4 sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/80 px-8 py-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1">
              <span>Admin Console</span>
              <ChevronRight className="w-3 h-3" />
              <span>{currentMeta.group}</span>
              <ChevronRight className="w-3 h-3" />
              <span className="text-alliance-600">{currentMeta.label}</span>
            </p>
            <h1 className="text-2xl font-bold text-alliance-900 leading-tight mt-0.5">
              {currentMeta.label}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">{currentMeta.description}</p>
          </div>

          <div className="flex items-center gap-3 flex-shrink-0">
            <SplitButton
              variant="alliance"
              size="sm"
              align="right"
              ariaLabel="Quick admin actions"
              label={
                <>
                  <Eye className="w-4 h-4" />
                  <span>View Live Site</span>
                </>
              }
              onPrimaryClick={onNavigateHome}
              items={[
                {
                  label: 'Features & Layout',
                  description: 'Hero formula & site toggles',
                  icon: <ToggleRight className="w-4 h-4" />,
                  onClick: () => handleSelectTab('features')
                },
                {
                  label: 'Media & Images',
                  description: `${images.length} library assets`,
                  icon: <ImageIcon className="w-4 h-4" />,
                  onClick: () => handleSelectTab('images')
                },
                ...(hasPermission('system_settings')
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
        </div>

        {/* Workspace Panels */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto space-y-6 pb-20">
          {/* Mobile Section Heading */}
          <div className="lg:hidden">
            <p className="text-[10px] font-bold uppercase tracking-wider text-alliance-600">
              {currentMeta.group}
            </p>
            <h1 className="text-xl font-bold text-alliance-900">{currentMeta.label}</h1>
            <p className="text-xs text-slate-500 mt-0.5">{currentMeta.description}</p>
          </div>

          {/* PANEL 0: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 focus-stage">
                {[
                  {
                    tab: 'features' as const,
                    label: 'Active Hero Layout',
                    value: featureFlags.heroFormula.replace('formula-', 'Formula '),
                    sub: `${
                      [
                        featureFlags.enableFillInTheBlankNotes,
                        featureFlags.enableOnlineGiving,
                        featureFlags.enableLiveStreamBanner,
                        featureFlags.enableEventRSVP,
                        featureFlags.showAnnouncementBar
                      ].filter(Boolean).length
                    } of 5 features on`,
                    icon: LayoutDashboard,
                    tone: 'alliance' as const
                  },
                  {
                    tab: 'images' as const,
                    label: 'Media Assets',
                    value: String(images.length),
                    sub: `${images.filter(i => i.targetSlot).length} assigned to live slots`,
                    icon: ImageIcon,
                    tone: 'alliance' as const
                  },
                  {
                    tab: 'events' as const,
                    label: 'Upcoming Events',
                    value: String(events.length),
                    sub: `${totalRsvps} total RSVPs registered`,
                    icon: Calendar,
                    tone: 'alliance' as const
                  },
                  {
                    tab: 'prayers' as const,
                    label: 'Prayer Queue',
                    value: String(prayerRequests.length),
                    sub:
                      newPrayerCount > 0
                        ? `${newPrayerCount} new awaiting prayer`
                        : 'All requests reviewed',
                    icon: Heart,
                    tone: newPrayerCount > 0 ? ('crimson' as const) : ('alliance' as const)
                  }
                ].map(card => {
                  const Icon = card.icon;
                  return (
                    <button
                      key={card.label}
                      type="button"
                      onClick={() => handleSelectTab(card.tab)}
                      className="focus-stage-item bg-white rounded-2xl p-5 border border-slate-200/80 shadow-soft hover:shadow-card text-left transition-all active:scale-[0.98] group flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-center justify-between">
                        <SwellingRing color={card.tone} mode="hover" rounded="xl">
                          <div
                            className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                              card.tone === 'crimson'
                                ? 'bg-crimson-50 text-crimson-700'
                                : 'bg-alliance-50 text-alliance-600'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                        </SwellingRing>
                        <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-alliance-600 group-hover:translate-x-0.5 transition-all" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-500">{card.label}</p>
                        <p className="text-2xl font-bold text-alliance-900 mt-0.5">{card.value}</p>
                        <p
                          className={`text-[11px] font-medium mt-1 ${
                            card.tone === 'crimson' ? 'text-crimson-700' : 'text-slate-500'
                          }`}
                        >
                          {card.sub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Active Role Permissions Strip */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-soft space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-alliance-900 flex items-center gap-2">
                      <Shield className="w-4 h-4 text-alliance-600" />
                      <span>Active Role Capabilities</span>
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Signed in as <strong>{currentUser.name}</strong> ({ROLE_LABELS[currentUser.role]}). Switch roles anytime from the bottom-left sidebar.
                    </p>
                  </div>
                  <AssembledLink
                    underlineColor="alliance"
                    onClick={() => handleSelectTab('rbac')}
                    className="text-xs font-semibold text-alliance-700 pb-0.5"
                  >
                    Manage Roles
                  </AssembledLink>
                </div>

                <div className="flex flex-wrap gap-2">
                  {permissionBadges.map(item => {
                    const granted = hasPermission(item.perm);
                    return (
                      <span
                        key={item.perm}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                          granted
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            : 'bg-slate-50 border-slate-200 text-slate-400'
                        }`}
                      >
                        {granted ? (
                          <CheckCircle className="w-3.5 h-3.5" />
                        ) : (
                          <Lock className="w-3.5 h-3.5" />
                        )}
                        <span>{item.label}</span>
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Recent Activity Preview */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-soft space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-base font-bold text-alliance-900 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-alliance-600" />
                    <span>Recent Activity</span>
                  </h2>
                  <AssembledLink
                    underlineColor="alliance"
                    onClick={() => handleSelectTab('logs')}
                    className="text-xs font-semibold text-alliance-700 pb-0.5"
                  >
                    View Full Audit Log
                  </AssembledLink>
                </div>
                <div className="space-y-2">
                  {auditLogs.slice(0, 5).map(log => (
                    <div
                      key={log.id}
                      className="p-3.5 rounded-xl bg-cream-50 border border-cream-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                    >
                      <div>
                        <span className="font-bold text-alliance-900">{log.userName}</span>{' '}
                        <span className="font-mono text-alliance-600 font-semibold">
                          [{log.action}]
                        </span>
                        <p className="text-slate-600 mt-0.5">{log.details}</p>
                      </div>
                      <span className="text-[11px] text-slate-400 whitespace-nowrap">
                        {log.timestamp}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PANEL 1: FEATURES & LAYOUT */}
          {activeTab === 'features' && (
            <div className="space-y-6">
              {!hasPermission('toggle_features') && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-center gap-3 text-sm">
                  <Lock className="w-5 h-5 flex-shrink-0" />
                  <span>
                    Read-only for role <strong>{ROLE_LABELS[currentUser.role]}</strong>. Switch to Super Admin in the left sidebar to edit toggles.
                  </span>
                </div>
              )}

              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
                  <div>
                    <h2 className="text-xl font-bold text-alliance-900">Hero Layout Formula</h2>
                    <p className="text-slate-500 text-xs mt-0.5">
                      Switch between 4 homepage hero designs instantly.
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-alliance-50 text-alliance-700 text-xs font-semibold">
                    Active: {featureFlags.heroFormula.toUpperCase()}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 focus-stage">
                  {[
                    {
                      id: 'formula-1' as HeroFormula,
                      title: 'Classic Centered',
                      subtitle: 'Formula 1',
                      desc: 'Full-bleed sanctuary photo with centered headline & CTAs.',
                      badge: 'Live Default',
                      icon: <Sparkles className="w-5 h-5" />
                    },
                    {
                      id: 'formula-2' as HeroFormula,
                      title: 'Bottom Left',
                      subtitle: 'Formula 2',
                      desc: 'Bottom-anchored headline keeping congregation faces in view.',
                      icon: <Clock className="w-5 h-5" />
                    },
                    {
                      id: 'formula-3' as HeroFormula,
                      title: 'Split + Times Card',
                      subtitle: 'Formula 3',
                      desc: 'Headline paired with a crisp service times card.',
                      icon: <Music className="w-5 h-5" />
                    },
                    {
                      id: 'formula-4' as HeroFormula,
                      title: '5-Photo Collage',
                      subtitle: 'Formula 4',
                      desc: 'Warm community collage showcasing church life.',
                      icon: <Layers className="w-5 h-5" />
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
                        onSelect={() => {
                          if (!hasPermission('toggle_features')) return;
                          setHeroFormula(f.id);
                          notify(`Hero layout switched to ${f.title}`);
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-5">
                <h2 className="text-xl font-bold text-alliance-900">Site Features</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 focus-stage">
                  {[
                    {
                      key: 'enableFillInTheBlankNotes' as const,
                      title: 'Fill-in-the-Blank Notes',
                      desc: 'Interactive keyword blanks, answer check, and print.'
                    },
                    {
                      key: 'enableOnlineGiving' as const,
                      title: 'Online Giving & EFT',
                      desc: 'Shows Give buttons across navbar, hero, and home.'
                    },
                    {
                      key: 'enableLiveStreamBanner' as const,
                      title: 'Live Online Indicator',
                      desc: 'Shows pulsing Live Online badge in the top banner.'
                    },
                    {
                      key: 'enableEventRSVP' as const,
                      title: 'Event RSVP Registration',
                      desc: 'Enables Register Free buttons on Events page.'
                    },
                    {
                      key: 'showAnnouncementBar' as const,
                      title: 'Top Announcement Bar',
                      desc: 'Displays a slim navy banner above navigation.'
                    }
                  ].map(item => {
                    const enabled = featureFlags[item.key];
                    return (
                      <div
                        key={item.key}
                        className="focus-stage-item p-5 rounded-xl bg-cream-50 border border-cream-200 flex items-start justify-between gap-3"
                      >
                        <div>
                          <h3 className="font-semibold text-alliance-900 text-sm">{item.title}</h3>
                          <p className="text-slate-500 text-xs mt-1">{item.desc}</p>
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
                          className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-white transition-colors disabled:opacity-40 flex-shrink-0"
                        >
                          <BlurIconSwap
                            active={enabled}
                            idleIcon={<ToggleLeft className="w-8 h-8 text-slate-300" />}
                            activeIcon={<ToggleRight className="w-8 h-8 text-alliance-600" />}
                            className="w-8 h-8"
                          />
                        </button>
                      </div>
                    );
                  })}

                  <div className="focus-stage-item p-5 rounded-xl bg-cream-50 border border-cream-200 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-semibold text-alliance-900 text-sm">Values Layout</h3>
                      <p className="text-slate-500 text-xs mt-1">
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
                          `Values layout set to ${
                            next === 'grid' ? 'Clean Grid' : 'Horizontal Scroll'
                          }`
                        );
                      }}
                      className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg hover:bg-white transition-colors disabled:opacity-40 flex-shrink-0"
                    >
                      <BlurIconSwap
                        active={featureFlags.valuesDisplayMode === 'horizontal-scroll'}
                        idleIcon={<ToggleLeft className="w-8 h-8 text-alliance-600" />}
                        activeIcon={<ToggleRight className="w-8 h-8 text-[#b91c1c]" />}
                        className="w-8 h-8"
                      />
                    </button>
                  </div>
                </div>

                {/* Expandable Announcement Bar Copy Editor */}
                <ExpandableSurface open={featureFlags.showAnnouncementBar}>
                  <div className="pt-5 mt-2 border-t border-slate-100 space-y-4">
                    <h3 className="text-sm font-bold text-alliance-900">
                      Announcement Bar Copy
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="md:col-span-2">
                        <DrawnInput
                          id="ann-text"
                          label="Banner Message"
                          disabled={!hasPermission('toggle_features')}
                          value={featureFlags.announcementText}
                          onChange={e =>
                            updateFeatureFlags({ announcementText: e.target.value })
                          }
                        />
                      </div>
                      <DrawnInput
                        id="ann-link"
                        label="Action Link Label"
                        disabled={!hasPermission('toggle_features')}
                        value={featureFlags.announcementLinkText}
                        onChange={e =>
                          updateFeatureFlags({ announcementLinkText: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </ExpandableSurface>
              </div>
            </div>
          )}

          {/* PANEL 2: MEDIA & IMAGES */}
          {activeTab === 'images' && (
            <div className="space-y-6">
              {!hasPermission('manage_images') && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-center gap-3 text-sm">
                  <Lock className="w-5 h-5 flex-shrink-0" />
                  <span>Media editing requires Media Manager or Super Admin role.</span>
                </div>
              )}

              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-alliance-900">
                      Media Library ({images.length})
                    </h2>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Assign any image to a live page slot with one click.
                    </p>
                  </div>

                  {hasPermission('manage_images') && (
                    <DirectionalButton
                      variant={showUploadPanel ? 'outline-alliance' : 'alliance'}
                      size="sm"
                      className="min-h-[42px]"
                      onClick={() => setShowUploadPanel(v => !v)}
                    >
                      <BlurIconSwap
                        active={showUploadPanel}
                        idleIcon={<Plus className="w-4 h-4" />}
                        activeIcon={<X className="w-4 h-4" />}
                        className="w-4 h-4"
                      />
                      <span>{showUploadPanel ? 'Close Uploader' : 'Add Image'}</span>
                    </DirectionalButton>
                  )}
                </div>

                {/* Collapsible Upload Form — Expand the Same Element */}
                {hasPermission('manage_images') && (
                  <ExpandableSurface open={showUploadPanel}>
                    <form
                      onSubmit={handleAddImage}
                      className="p-5 rounded-xl bg-cream-50 border border-cream-200 space-y-4 mb-2"
                    >
                      <div className="flex items-center gap-2 text-sm font-bold text-alliance-900">
                        <Upload className="w-4 h-4 text-alliance-600" />
                        <span>Upload or Add New Image</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                          label="Assign Slot"
                          value={newImageSlot}
                          onChange={e => setNewImageSlot(e.target.value)}
                        >
                          <option value="">No slot (library only)</option>
                          {IMAGE_SLOTS.map(slot => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </DrawnSelect>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                        <DrawnInput
                          id="img-url"
                          label="Image URL or /images/..."
                          placeholder="/images/..."
                          value={newImageUrl}
                          onChange={e => setNewImageUrl(e.target.value)}
                        />
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                            Or Upload File
                          </label>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileUpload}
                            className="w-full text-xs text-slate-600 file:mr-3 file:py-2.5 file:px-4 file:rounded-lg file:border-0 file:bg-alliance-600 file:text-white file:font-semibold hover:file:bg-alliance-700 cursor-pointer"
                          />
                        </div>
                      </div>
                      <DirectionalButton
                        type="submit"
                        variant="crimson"
                        size="sm"
                        disabled={!newImageTitle || !newImageUrl}
                        className="min-h-[42px]"
                      >
                        <Plus className="w-4 h-4" />
                        <span>Add to Media Library</span>
                      </DirectionalButton>
                    </form>
                  </ExpandableSurface>
                )}

                {/* Rubber-Band Category Chips */}
                <RubberBandStrip innerClassName="flex gap-1.5 py-0.5">
                  {['all', 'hero', 'collage', 'sermon', 'ministry', 'general'].map(cat => (
                    <button
                      key={cat}
                      type="button"
                      aria-pressed={imageCategoryFilter === cat}
                      onClick={() => setImageCategoryFilter(cat)}
                      className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold uppercase transition-all whitespace-nowrap active:scale-95 ${
                        imageCategoryFilter === cat
                          ? 'bg-[#b91c1c] text-white shadow-sm scale-[1.03]'
                          : 'bg-cream-50 border border-cream-200 text-slate-600 hover:border-alliance-300'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </RubberBandStrip>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 focus-stage">
                  {filteredImages.map(img => (
                    <div
                      key={img.id}
                      className="focus-stage-item rounded-xl border border-slate-200 overflow-hidden bg-cream-50 flex flex-col justify-between"
                    >
                      <div>
                        <div className="aspect-video bg-white overflow-hidden flex items-center justify-center">
                          {img.url.includes('tacsa-logo') ? (
                            <ChurchLogo
                              src={img.url}
                              alt={img.title}
                              className="h-full w-auto py-3 block"
                            />
                          ) : (
                            <OptimizedImage
                              src={img.url}
                              alt={img.title}
                              sizes="(max-width: 768px) 100vw, 25vw"
                              className={`w-full h-full ${
                                img.url.includes('vision-poster')
                                  ? 'object-contain p-2'
                                  : 'object-cover'
                              }`}
                            />
                          )}
                        </div>
                        <div className="p-3.5 space-y-2">
                          <h4 className="font-bold text-alliance-900 text-sm truncate">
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
                              className="text-[11px] py-2 min-h-[38px]"
                            >
                              <option value="">Unassigned (Library)</option>
                              {IMAGE_SLOTS.map(slot => (
                                <option key={slot} value={slot}>
                                  Slot: {slot}
                                </option>
                              ))}
                            </DrawnSelect>
                          ) : (
                            img.targetSlot && (
                              <p className="text-[11px] text-alliance-600 font-semibold">
                                Slot: {img.targetSlot}
                              </p>
                            )
                          )}
                        </div>
                      </div>
                      <div className="px-3.5 py-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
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
                            className="w-9 h-9 flex items-center justify-center rounded-lg text-crimson-600 hover:bg-crimson-50 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* PANEL 3: SERMONS */}
          {activeTab === 'sermons' && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-alliance-900">
                  Sermons ({sermons.length})
                </h2>
                {!hasPermission('manage_sermons') && (
                  <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 text-xs font-semibold flex items-center gap-1">
                    <Lock className="w-3 h-3" /> Read-only
                  </span>
                )}
              </div>
              <div className="space-y-3 focus-stage">
                {sermons.map(s => (
                  <div
                    key={s.id}
                    className="focus-stage-item p-4 rounded-xl bg-cream-50 border border-cream-200 flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <OptimizedImage
                        src={s.thumbnail}
                        alt={s.title}
                        sizes="80px"
                        className="w-20 h-14 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="min-w-0">
                        <h4 className="font-bold text-alliance-900 text-sm truncate">{s.title}</h4>
                        <p className="text-xs text-slate-500 mt-0.5 truncate">
                          {s.speaker} • {s.scripture} • {s.date}
                        </p>
                      </div>
                    </div>
                    {hasPermission('manage_sermons') && (
                      <button
                        type="button"
                        aria-label={`Delete sermon ${s.title}`}
                        onClick={() => {
                          deleteSermon(s.id);
                          notify(`Deleted sermon "${s.title}"`);
                        }}
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center text-crimson-600 hover:bg-crimson-50 rounded-lg transition-colors flex-shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PANEL 4: EVENTS */}
          {activeTab === 'events' && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-xl font-bold text-alliance-900">Events ({events.length})</h2>
                <span className="px-2.5 py-1 rounded-full bg-alliance-50 text-alliance-700 text-xs font-semibold">
                  {totalRsvps} total RSVPs
                </span>
              </div>
              <div className="space-y-3 focus-stage">
                {events.map(ev => (
                  <div
                    key={ev.id}
                    className="focus-stage-item p-4 rounded-xl bg-cream-50 border border-cream-200 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <h4 className="font-bold text-alliance-900 text-sm truncate">{ev.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {ev.date} • {ev.time} • {ev.rsvpCount} registered
                      </p>
                    </div>
                    {hasPermission('manage_events') && (
                      <button
                        type="button"
                        aria-label={`Delete event ${ev.title}`}
                        onClick={() => {
                          deleteEvent(ev.id);
                          notify(`Deleted event "${ev.title}"`);
                        }}
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center text-crimson-600 hover:bg-crimson-50 rounded-lg transition-colors flex-shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* PANEL 5: PRAYER QUEUE */}
          {activeTab === 'prayers' &&
            (hasPermission('manage_prayers') ? (
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-xl font-bold text-alliance-900">
                    Prayer Requests ({prayerRequests.length})
                  </h2>
                  {newPrayerCount > 0 && (
                    <span className="px-2.5 py-1 rounded-full bg-crimson-50 text-crimson-700 text-xs font-bold">
                      {newPrayerCount} new
                    </span>
                  )}
                </div>
                <div className="space-y-3 focus-stage">
                  {prayerRequests.map(pr => (
                    <div
                      key={pr.id}
                      className="focus-stage-item p-5 rounded-xl bg-cream-50 border border-cream-200 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-alliance-900 text-sm">
                            {pr.requesterName}
                          </span>
                          <span className="px-2 py-0.5 rounded bg-alliance-50 text-alliance-700 text-[10px] font-semibold">
                            {pr.category}
                          </span>
                          {pr.isConfidential && (
                            <span className="px-2 py-0.5 rounded bg-crimson-50 text-crimson-700 text-[10px] font-semibold flex items-center gap-1">
                              <Lock className="w-3 h-3" /> Confidential
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-slate-400">{pr.submittedAt}</span>
                      </div>
                      <p className="text-slate-700 text-sm italic">"{pr.requestText}"</p>
                      <div className="flex flex-wrap items-center gap-2">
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
                                notify(`Marked ${pr.requesterName}'s request as ${st}`);
                              }}
                              className={`min-h-[36px] px-3.5 py-1.5 rounded-lg text-[11px] font-semibold uppercase transition-all active:scale-95 ${
                                active
                                  ? `${activeClass} shadow-sm`
                                  : 'bg-white border border-slate-200 text-slate-600 hover:border-alliance-300'
                              }`}
                            >
                              {st}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-10 border border-slate-200 text-center space-y-2">
                <Lock className="w-10 h-10 text-crimson-600 mx-auto" />
                <h3 className="font-bold text-alliance-900">Restricted Access</h3>
                <p className="text-sm text-slate-500 max-w-sm mx-auto">
                  Only Pastor / Editor and Super Admin roles can view prayer requests.
                </p>
              </div>
            ))}

          {/* PANEL 6: ROLES & USERS */}
          {activeTab === 'rbac' && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-6">
              <div>
                <h2 className="text-xl font-bold text-alliance-900">
                  Role-Based Access Control
                </h2>
                <p className="text-slate-500 text-xs mt-1">
                  Switch active users in the left sidebar footer to verify permissions live.
                </p>
              </div>

              <div className="overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full text-xs text-left">
                  <thead className="bg-cream-50 text-alliance-900 uppercase font-bold border-b border-slate-200">
                    <tr>
                      <th className="py-3 px-4">User</th>
                      <th className="py-3 px-4">Role</th>
                      <th className="py-3 px-4">Last Active</th>
                      {hasPermission('manage_users') && (
                        <th className="py-3 px-4 text-right">Assign Role</th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {users.map(u => (
                      <tr key={u.id}>
                        <td className="py-3 px-4">
                          <p className="font-bold text-alliance-900">{u.name}</p>
                          <p className="text-slate-500 text-[11px]">{u.email}</p>
                        </td>
                        <td className="py-3 px-4">
                          <span className="px-2.5 py-0.5 rounded-full bg-alliance-50 text-alliance-700 font-semibold uppercase text-[10px]">
                            {ROLE_LABELS[u.role]}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                          {u.lastLogin}
                        </td>
                        {hasPermission('manage_users') && (
                          <td className="py-3 px-4 text-right min-w-[160px]">
                            <DrawnSelect
                              aria-label={`Change role for ${u.name}`}
                              value={u.role}
                              onChange={e => {
                                updateUserRole(u.id, e.target.value as Role);
                                notify(
                                  `Updated ${u.name} to ${ROLE_LABELS[e.target.value as Role]}`
                                );
                              }}
                              className="text-xs py-1.5 min-h-[38px]"
                            >
                              <option value="super_admin">Super Admin</option>
                              <option value="pastor_editor">Pastor / Editor</option>
                              <option value="media_manager">Media Manager</option>
                              <option value="ministry_leader">Ministry Leader</option>
                            </DrawnSelect>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {hasPermission('manage_users') && (
                <form
                  onSubmit={handleCreateUser}
                  className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-4 border-t border-slate-100 items-end"
                >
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
                    variant="alliance"
                    size="sm"
                    className="min-h-[44px] w-full"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add User</span>
                  </DirectionalButton>
                </form>
              )}
            </div>
          )}

          {/* PANEL 7: AUDIT LOG */}
          {activeTab === 'logs' && (
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-xl font-bold text-alliance-900">
                  Audit Activity Log ({auditLogs.length})
                </h2>
                {hasPermission('system_settings') && (
                  <DirectionalButton
                    variant="crimson"
                    size="sm"
                    className="min-h-[42px]"
                    onClick={() => {
                      resetToDefaults();
                      notify('All settings reset to defaults');
                    }}
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Defaults</span>
                  </DirectionalButton>
                )}
              </div>
              <div className="space-y-2.5">
                {auditLogs.map(log => (
                  <div
                    key={log.id}
                    className="p-3.5 rounded-xl bg-cream-50 border border-cream-200 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <span className="font-bold text-alliance-900">{log.userName}</span>{' '}
                      <span className="font-mono text-alliance-600 font-semibold">
                        [{log.action}]
                      </span>
                      <p className="text-slate-600 mt-0.5">{log.details}</p>
                    </div>
                    <span className="text-[11px] text-slate-400 whitespace-nowrap">
                      {log.timestamp}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Live SuccessPulse Feedback Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50">
          <SuccessPulse triggerKey={toastPulseKey} tone="emerald" rounded="xl">
            <div className="px-4 py-3 rounded-xl bg-alliance-900 text-white text-sm font-semibold shadow-2xl flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>{toastMessage}</span>
            </div>
          </SuccessPulse>
        </div>
      )}
    </div>
  );
};
