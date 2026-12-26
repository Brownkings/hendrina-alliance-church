import React, { useState } from 'react';
import {
  Shield,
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
  CheckCircle,
  Lock,
  Eye,
  Activity,
  RotateCcw,
  ExternalLink
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { Role, HeroFormula, ImageAsset } from '../types';
import { IMAGE_SLOTS } from '../data/initialData';
import { OptimizedImage } from '../components/ui/OptimizedImage';

interface AdminPageProps {
  onNavigateHome: () => void;
}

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
    resetToDefaults
  } = useChurch();

  const [activeAdminTab, setActiveAdminTab] = useState<
    'features' | 'images' | 'rbac' | 'sermons' | 'events' | 'prayers' | 'logs'
  >('features');

  const [newImageTitle, setNewImageTitle] = useState('');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newImageCategory, setNewImageCategory] = useState<ImageAsset['category']>('hero');
  const [newImageSlot, setNewImageSlot] = useState('');
  const [imageCategoryFilter, setImageCategoryFilter] = useState('all');

  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState<Role>('pastor_editor');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewImageUrl(reader.result as string);
      };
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
      description: `Uploaded via Admin Panel by ${currentUser.name}`,
      size: 'Custom'
    });
    setNewImageTitle('');
    setNewImageUrl('');
    setNewImageSlot('');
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
    setNewUserName('');
    setNewUserEmail('');
  };

  const filteredImages = images.filter(img =>
    imageCategoryFilter === 'all' ? true : img.category === imageCategoryFilter
  );

  return (
    <div className="bg-cream-50 min-h-screen text-slate-900 pb-20">
      {/* Admin Header */}
      <header className="bg-alliance-900 text-white sticky top-0 z-30 shadow-md border-b border-alliance-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-lg font-bold">Hendrina Alliance Admin Panel</h1>
                  <span className="px-2 py-0.5 rounded-full bg-white/15 text-alliance-100 text-[10px] font-semibold uppercase tracking-wider">
                    RBAC Enabled
                  </span>
                </div>
                <p className="text-xs text-alliance-200">
                  Manage images, feature toggles, roles, sermons, events &amp; prayers
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 bg-alliance-950/60 p-2 rounded-xl border border-alliance-800">
              <span className="text-xs text-alliance-200 font-medium px-1.5">Active User:</span>
              <select
                value={currentUser.id}
                onChange={e => {
                  const target = users.find(u => u.id === e.target.value);
                  if (target) setCurrentUser(target);
                }}
                className="bg-alliance-900 text-white border border-alliance-700 rounded-lg px-2.5 py-1.5 text-xs font-semibold focus:outline-none"
              >
                {users.map(u => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.role.replace('_', ' ')})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={onNavigateHome}
                className="px-3.5 py-1.5 rounded-lg bg-white text-alliance-900 hover:bg-alliance-50 text-xs font-semibold flex items-center gap-1.5"
              >
                <Eye className="w-3.5 h-3.5" />
                <span>View Site</span>
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto gap-1.5 py-2 border-t border-alliance-800 no-scrollbar">
          {(
            [
              { id: 'features', label: 'Feature Toggles', icon: ToggleRight, reqPerm: 'toggle_features' },
              { id: 'images', label: 'Image Manager', icon: ImageIcon, reqPerm: 'manage_images' },
              { id: 'rbac', label: 'RBAC & Users', icon: Users, reqPerm: 'manage_users' },
              { id: 'sermons', label: 'Sermons', icon: Video, reqPerm: 'manage_sermons' },
              { id: 'events', label: 'Events', icon: Calendar, reqPerm: 'manage_events' },
              { id: 'prayers', label: 'Prayer Queue', icon: Heart, reqPerm: 'manage_prayers' },
              { id: 'logs', label: 'Audit Log', icon: Activity, reqPerm: 'view_audit_logs' }
            ] as const
          ).map(tab => {
            const Icon = tab.icon;
            const isAllowed = hasPermission(tab.reqPerm);
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveAdminTab(tab.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  activeAdminTab === tab.id
                    ? 'bg-white text-alliance-900 shadow-sm'
                    : isAllowed
                    ? 'text-alliance-100 hover:bg-alliance-800'
                    : 'text-alliance-300/60 hover:bg-alliance-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {!isAllowed && <Lock className="w-3 h-3 text-crimson-200 ml-0.5" />}
              </button>
            );
          })}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* TAB 1: FEATURE TOGGLES */}
        {activeAdminTab === 'features' && (
          <div className="space-y-6">
            {!hasPermission('toggle_features') && (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-center gap-3 text-sm">
                <Lock className="w-5 h-5 flex-shrink-0" />
                <span>Read-only for role <strong>{currentUser.role}</strong>. Switch to Super Admin to edit feature toggles.</span>
              </div>
            )}

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-slate-100">
                <div>
                  <h2 className="text-xl font-bold text-alliance-900">Hero Layout Formula</h2>
                  <p className="text-slate-500 text-xs mt-0.5">
                    Switch between 4 homepage hero designs anytime.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-alliance-50 text-alliance-700 text-xs font-semibold">
                  Active: {featureFlags.heroFormula.toUpperCase()}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { id: 'formula-1', title: 'Classic Centered', desc: 'Old Site full-bleed photo with centered headline & CTAs.' },
                  { id: 'formula-2', title: 'Bottom Left', desc: 'Bottom-anchored headline keeping people in view.' },
                  { id: 'formula-3', title: 'Split + Times Card', desc: 'Headline paired with a crisp service times card.' },
                  { id: 'formula-4', title: '5-Photo Collage', desc: 'Warm community collage showcasing church life.' }
                ].map(f => (
                  <button
                    key={f.id}
                    type="button"
                    disabled={!hasPermission('toggle_features')}
                    onClick={() => setHeroFormula(f.id as HeroFormula)}
                    className={`p-5 rounded-xl border-2 text-left transition-all flex flex-col justify-between ${
                      featureFlags.heroFormula === f.id
                        ? 'border-alliance-600 bg-alliance-50/50'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[11px] font-bold uppercase text-alliance-600">
                          {f.id.replace('-', ' ')}
                        </span>
                        {featureFlags.heroFormula === f.id && (
                          <CheckCircle className="w-4 h-4 text-alliance-600" />
                        )}
                      </div>
                      <h3 className="font-bold text-alliance-900 text-sm mb-1">{f.title}</h3>
                      <p className="text-slate-500 text-xs leading-relaxed">{f.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
              <h2 className="text-xl font-bold text-alliance-900 mb-5">Site Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  {
                    key: 'enableFillInTheBlankNotes' as const,
                    title: 'Fill-in-the-Blank Sermon Notes',
                    desc: 'Interactive keyword blanks, answer checking, and print.'
                  },
                  {
                    key: 'enableOnlineGiving' as const,
                    title: 'Online Giving & EFT Modal',
                    desc: 'Shows Give buttons across navbar, hero, and home.'
                  },
                  {
                    key: 'enableLiveStreamBanner' as const,
                    title: 'Live Online Indicator',
                    desc: 'Shows the Live Online badge in the announcement bar.'
                  },
                  {
                    key: 'enableEventRSVP' as const,
                    title: 'Event RSVP Registration',
                    desc: 'Enables Register buttons on the Events page.'
                  },
                  {
                    key: 'showAnnouncementBar' as const,
                    title: 'Top Announcement Bar',
                    desc: 'Displays a slim navy banner above the navigation.'
                  }
                ].map(item => {
                  const enabled = featureFlags[item.key];
                  return (
                    <div
                      key={item.key}
                      className="p-5 rounded-xl bg-cream-50 border border-cream-200 flex items-start justify-between gap-3"
                    >
                      <div>
                        <h3 className="font-semibold text-alliance-900 text-sm">{item.title}</h3>
                        <p className="text-slate-500 text-xs mt-1">{item.desc}</p>
                      </div>
                      <button
                        type="button"
                        disabled={!hasPermission('toggle_features')}
                        onClick={() => updateFeatureFlags({ [item.key]: !enabled })}
                        className={enabled ? 'text-alliance-600' : 'text-slate-300'}
                      >
                        {enabled ? <ToggleRight className="w-9 h-9" /> : <ToggleLeft className="w-9 h-9" />}
                      </button>
                    </div>
                  );
                })}

                <div className="p-5 rounded-xl bg-cream-50 border border-cream-200 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold text-alliance-900 text-sm">Values Layout</h3>
                    <p className="text-slate-500 text-xs mt-1">
                      Current: {featureFlags.valuesDisplayMode === 'grid' ? 'Clean Grid' : 'Horizontal Scroll'}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={!hasPermission('toggle_features')}
                    onClick={() =>
                      updateFeatureFlags({
                        valuesDisplayMode:
                          featureFlags.valuesDisplayMode === 'grid' ? 'horizontal-scroll' : 'grid'
                      })
                    }
                    className="text-alliance-600"
                  >
                    <ToggleRight className="w-9 h-9" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: IMAGE MANAGER WITH 1-CLICK SLOT ASSIGNMENT */}
        {activeAdminTab === 'images' && (
          <div className="space-y-6">
            {hasPermission('manage_images') ? (
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
                <h2 className="text-xl font-bold text-alliance-900 mb-4 flex items-center gap-2">
                  <Upload className="w-5 h-5 text-alliance-600" />
                  <span>Upload or Add Image</span>
                </h2>
                <form onSubmit={handleAddImage} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      required
                      placeholder="Image title"
                      value={newImageTitle}
                      onChange={e => setNewImageTitle(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-alliance-500 focus:outline-none"
                    />
                    <select
                      value={newImageCategory}
                      onChange={e => setNewImageCategory(e.target.value as ImageAsset['category'])}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-alliance-500 focus:outline-none"
                    >
                      <option value="hero">Hero</option>
                      <option value="collage">Fellowship / Collage</option>
                      <option value="sermon">Sermon</option>
                      <option value="ministry">Ministry</option>
                      <option value="event">Event</option>
                      <option value="general">General</option>
                    </select>
                    <select
                      value={newImageSlot}
                      onChange={e => setNewImageSlot(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-alliance-500 focus:outline-none"
                    >
                      <option value="">No slot (library only)</option>
                      {IMAGE_SLOTS.map(slot => (
                        <option key={slot} value={slot}>
                          Assign to: {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Image URL or /images/..."
                      value={newImageUrl}
                      onChange={e => setNewImageUrl(e.target.value)}
                      className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:ring-2 focus:ring-alliance-500 focus:outline-none"
                    />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="text-xs text-slate-600 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-alliance-600 file:text-white file:font-semibold hover:file:bg-alliance-700 cursor-pointer"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={!newImageTitle || !newImageUrl}
                    className="px-6 py-2.5 rounded-xl bg-alliance-600 hover:bg-alliance-700 disabled:opacity-50 text-white font-semibold text-sm flex items-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add to Media Library</span>
                  </button>
                </form>
              </div>
            ) : (
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-center gap-3 text-sm">
                <Lock className="w-5 h-5" />
                <span>Media editing requires Media Manager or Super Admin role.</span>
              </div>
            )}

            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <h3 className="text-lg font-bold text-alliance-900">
                  Media Library ({images.length})
                </h3>
                <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                  {['all', 'hero', 'collage', 'sermon', 'ministry', 'general'].map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setImageCategoryFilter(cat)}
                      className={`px-3 py-1 rounded-lg text-xs font-semibold uppercase ${
                        imageCategoryFilter === cat
                          ? 'bg-alliance-600 text-white'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {filteredImages.map(img => (
                  <div
                    key={img.id}
                    className="rounded-xl border border-slate-200 overflow-hidden bg-cream-50 flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-video bg-white overflow-hidden">
                        <OptimizedImage
                          src={img.url}
                          alt={img.title}
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className={`w-full h-full ${
                            img.url.includes('tacsa-logo') || img.url.includes('vision-poster')
                              ? 'object-contain p-2'
                              : 'object-cover'
                          }`}
                        />
                      </div>
                      <div className="p-3.5 space-y-2">
                        <h4 className="font-bold text-alliance-900 text-sm truncate">{img.title}</h4>
                        {hasPermission('manage_images') ? (
                          <select
                            value={img.targetSlot || ''}
                            onChange={e => assignImageToSlot(img.id, e.target.value)}
                            className="w-full px-2 py-1.5 rounded-lg border border-slate-300 bg-white text-[11px] font-medium text-slate-700"
                          >
                            <option value="">Unassigned (Library)</option>
                            {IMAGE_SLOTS.map(slot => (
                              <option key={slot} value={slot}>
                                Slot: {slot}
                              </option>
                            ))}
                          </select>
                        ) : (
                          img.targetSlot && (
                            <p className="text-[11px] text-alliance-600 font-semibold">
                              Slot: {img.targetSlot}
                            </p>
                          )
                        )}
                      </div>
                    </div>
                    <div className="px-3.5 py-2.5 border-t border-slate-200/60 flex items-center justify-between text-xs">
                      <a
                        href={img.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-alliance-600 hover:underline font-medium flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" /> Open
                      </a>
                      {hasPermission('manage_images') && (
                        <button
                          type="button"
                          onClick={() => deleteImage(img.id)}
                          className="text-crimson-600 hover:text-crimson-800"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: RBAC */}
        {activeAdminTab === 'rbac' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-6">
            <div>
              <h2 className="text-xl font-bold text-alliance-900">Role-Based Access Control</h2>
              <p className="text-slate-500 text-xs mt-1">
                Switch active users in the top header to verify permission checks live.
              </p>
            </div>

            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-xs text-left">
                <thead className="bg-cream-50 text-alliance-900 uppercase font-bold border-b border-slate-200">
                  <tr>
                    <th className="py-3 px-4">User</th>
                    <th className="py-3 px-4">Role</th>
                    <th className="py-3 px-4">Last Active</th>
                    {hasPermission('manage_users') && <th className="py-3 px-4 text-right">Assign Role</th>}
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
                          {u.role.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-500">{u.lastLogin}</td>
                      {hasPermission('manage_users') && (
                        <td className="py-3 px-4 text-right">
                          <select
                            value={u.role}
                            onChange={e => updateUserRole(u.id, e.target.value as Role)}
                            className="border border-slate-300 rounded-lg px-2 py-1 text-xs font-medium"
                          >
                            <option value="super_admin">Super Admin</option>
                            <option value="pastor_editor">Pastor / Editor</option>
                            <option value="media_manager">Media Manager</option>
                            <option value="ministry_leader">Ministry Leader</option>
                          </select>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {hasPermission('manage_users') && (
              <form onSubmit={handleCreateUser} className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100">
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={newUserName}
                  onChange={e => setNewUserName(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
                <input
                  type="email"
                  required
                  placeholder="Email"
                  value={newUserEmail}
                  onChange={e => setNewUserEmail(e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
                <select
                  value={newUserRole}
                  onChange={e => setNewUserRole(e.target.value as Role)}
                  className="px-3 py-2 rounded-xl border border-slate-300 text-xs"
                >
                  <option value="super_admin">Super Admin</option>
                  <option value="pastor_editor">Pastor / Editor</option>
                  <option value="media_manager">Media Manager</option>
                  <option value="ministry_leader">Ministry Leader</option>
                </select>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-alliance-600 text-white font-semibold text-xs hover:bg-alliance-700"
                >
                  + Add User
                </button>
              </form>
            )}
          </div>
        )}

        {/* TAB 4: SERMONS */}
        {activeAdminTab === 'sermons' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-4">
            <h2 className="text-xl font-bold text-alliance-900">Sermons ({sermons.length})</h2>
            {sermons.map(s => (
              <div
                key={s.id}
                className="p-4 rounded-xl bg-cream-50 border border-cream-200 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <OptimizedImage
                    src={s.thumbnail}
                    alt={s.title}
                    sizes="80px"
                    className="w-20 h-14 rounded-lg object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-alliance-900 text-sm">{s.title}</h4>
                    <p className="text-xs text-slate-500">
                      {s.speaker} • {s.scripture} • {s.date}
                    </p>
                  </div>
                </div>
                {hasPermission('manage_sermons') && (
                  <button
                    type="button"
                    onClick={() => deleteSermon(s.id)}
                    className="p-2 text-crimson-600 hover:bg-crimson-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: EVENTS */}
        {activeAdminTab === 'events' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-4">
            <h2 className="text-xl font-bold text-alliance-900">Events ({events.length})</h2>
            {events.map(ev => (
              <div
                key={ev.id}
                className="p-4 rounded-xl bg-cream-50 border border-cream-200 flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="font-bold text-alliance-900 text-sm">{ev.title}</h4>
                  <p className="text-xs text-slate-500">
                    {ev.date} • {ev.time} • {ev.rsvpCount} registered
                  </p>
                </div>
                {hasPermission('manage_events') && (
                  <button
                    type="button"
                    onClick={() => deleteEvent(ev.id)}
                    className="p-2 text-crimson-600 hover:bg-crimson-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}

        {/* TAB 6: PRAYER QUEUE */}
        {activeAdminTab === 'prayers' && (
          hasPermission('manage_prayers') ? (
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-4">
              <h2 className="text-xl font-bold text-alliance-900">Prayer Requests ({prayerRequests.length})</h2>
              {prayerRequests.map(pr => (
                <div
                  key={pr.id}
                  className="p-5 rounded-xl bg-cream-50 border border-cream-200 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-alliance-900 text-sm">{pr.requesterName}</span>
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
                  <div className="flex items-center gap-2">
                    {(['new', 'praying', 'answered'] as const).map(st => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => updatePrayerStatus(pr.id, st)}
                        className={`px-3 py-1 rounded-lg text-[11px] font-semibold uppercase ${
                          pr.status === st
                            ? 'bg-alliance-600 text-white'
                            : 'bg-white border border-slate-200 text-slate-600'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-10 border border-slate-200 text-center">
              <Lock className="w-10 h-10 text-crimson-600 mx-auto mb-2" />
              <h3 className="font-bold text-alliance-900">Restricted Access</h3>
              <p className="text-sm text-slate-500 mt-1">
                Only pastoral and Super Admin roles can view prayer requests.
              </p>
            </div>
          )
        )}

        {/* TAB 7: AUDIT LOG */}
        {activeAdminTab === 'logs' && (
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 shadow-soft space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-alliance-900">Audit Activity Log</h2>
              {hasPermission('system_settings') && (
                <button
                  type="button"
                  onClick={resetToDefaults}
                  className="px-4 py-2 rounded-xl bg-crimson-50 hover:bg-crimson-100 text-crimson-700 text-xs font-semibold flex items-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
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
                    <span className="font-mono text-alliance-600 font-semibold">[{log.action}]</span>
                    <p className="text-slate-600 mt-0.5">{log.details}</p>
                  </div>
                  <span className="text-[11px] text-slate-400 whitespace-nowrap">{log.timestamp}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
