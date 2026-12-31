import React, { useState } from 'react';
import {
  Mail,
  Phone,
  Clock,
  Music,
  Users,
  Layers,
  Heart,
  Sparkles,
  Handshake,
  Check,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  BookOpen,
  CalendarCheck
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { CHURCH_CONTACT } from '../data/initialData';
import { RevealCard } from '../components/ui/RevealCard';
import { ViewfinderFrame } from '../components/ui/ViewfinderFrame';
import { AssembledLink } from '../components/ui/AssembledLink';
import { DirectionalButton } from '../components/ui/DirectionalButton';
import { OptimizedImage } from '../components/ui/OptimizedImage';
import { RubberBandStrip } from '../components/ui/RubberBandStrip';
import { ExpandableSurface } from '../components/ui/ExpandableSurface';
import { BlurIconSwap } from '../components/ui/BlurIconSwap';
import { LeaderAvatar, isRealPortrait } from '../components/common/LeaderAvatar';

interface StaffPageProps {
  onNavigate?: (page: string) => void;
}

type DirectoryTab = 'all' | 'pastors' | 'elders' | 'ministries';

export const StaffPage: React.FC<StaffPageProps> = ({ onNavigate }) => {
  const {
    featureFlags,
    staff,
    elders,
    ministryLeaders,
    openStaffModal,
    openPrayer,
    getImageBySlot
  } = useChurch();

  const [activeTab, setActiveTab] = useState<DirectoryTab>('all');
  const [pastorBioOpen, setPastorBioOpen] = useState(false);
  const [expandedElderId, setExpandedElderId] = useState<string | null>(null);
  const [expandedMinistryId, setExpandedMinistryId] = useState<string | null>(null);

  const seniorPastor = staff.find(s => s.isSeniorPastor) || staff[0];
  const pastoralTeam = staff.filter(s => s.id !== seniorPastor.id);
  const prayerHandsImage = getImageBySlot('Prayer Hands', '/images/prayer-hands.jpg');

  const seniorBioParagraphs = seniorPastor.about
    .split(/\n+/)
    .map(p => p.trim())
    .filter(Boolean);
  const seniorLeadBio = seniorBioParagraphs[0] || seniorPastor.summary;
  const seniorMoreBio = seniorBioParagraphs.slice(1).join('\n\n');

  const getMinistryIcon = (name: string) => {
    switch (name) {
      case 'Music':
        return <Music className="w-5 h-5" />;
      case 'Users':
        return <Users className="w-5 h-5" />;
      case 'Layers':
        return <Layers className="w-5 h-5" />;
      case 'Heart':
        return <Heart className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Handshake':
      default:
        return <Handshake className="w-5 h-5" />;
    }
  };

  const handleMinistryConnect = (ministryName: string) => {
    if (ministryName.toLowerCase().includes('prayer')) {
      openPrayer();
    } else {
      onNavigate?.('contact');
    }
  };

  const showPastors = activeTab === 'all' || activeTab === 'pastors';
  const showElders = activeTab === 'all' || activeTab === 'elders';
  const showMinistries = activeTab === 'all' || activeTab === 'ministries';

  const directoryTabs: { id: DirectoryTab; label: string; count: number }[] = [
    {
      id: 'all',
      label: 'All',
      count: pastoralTeam.length + elders.length + ministryLeaders.length
    },
    { id: 'pastors', label: 'Pastors', count: pastoralTeam.length },
    { id: 'elders', label: 'Elders', count: elders.length },
    { id: 'ministries', label: 'Ministries', count: ministryLeaders.length }
  ];

  const commitmentItems: [string, string][] = [
    ['Biblical Authority', 'Grounded in Scripture'],
    ['Servant Leadership', "Christ's humble example"],
    ['Transparency', 'Open accountability'],
    ['Prayer', "Seeking God's guidance"],
    ['Unity', 'Serving together as one'],
    ['Care', 'Pastoral support for all']
  ];

  const renderSeniorAvatar = () => {
    const avatar = (
      <LeaderAvatar
        name={seniorPastor.name}
        src={seniorPastor.image}
        tone="alliance"
        size="xl"
        badge={seniorPastor.yearsOfService ? `${seniorPastor.yearsOfService} yrs` : undefined}
      />
    );
    if (isRealPortrait(seniorPastor.image)) {
      return (
        <ViewfinderFrame
          label="VIEW PROFILE"
          onClick={() => openStaffModal(seniorPastor)}
          className="rounded-3xl cursor-pointer inline-flex"
        >
          {avatar}
        </ViewfinderFrame>
      );
    }
    return (
      <button
        type="button"
        onClick={() => openStaffModal(seniorPastor)}
        aria-label={`Open full profile for ${seniorPastor.name}`}
        className="rounded-3xl transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-alliance-500"
      >
        {avatar}
      </button>
    );
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-alliance-poly text-white py-12 sm:py-16 lg:py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-2.5 sm:mb-3">
            Our Leadership
          </h1>
          <p className="text-alliance-100 text-base sm:text-lg font-normal">
            Meet the dedicated team serving our church and community
          </p>
        </div>
      </section>

      {/* 1. Editorial Senior Pastor Spotlight */}
      <section className="py-10 sm:py-14 lg:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealCard
            variant="mask-up"
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-10 items-center bg-cream-50 rounded-2xl p-5 sm:p-8 lg:p-10 border border-cream-200 shadow-soft"
          >
            <div className="lg:col-span-4 flex flex-col items-center pb-2 lg:pb-0">
              {renderSeniorAvatar()}
            </div>

            <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
                <span className="inline-block px-3 py-1 rounded-full bg-alliance-600 text-white text-[11px] font-bold uppercase tracking-wider">
                  {seniorPastor.role}
                </span>
                {seniorPastor.officeHours && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-cream-200 text-[11px] font-medium text-slate-600">
                    <Clock className="w-3.5 h-3.5 text-alliance-600" />
                    <span>{seniorPastor.officeHours}</span>
                  </span>
                )}
              </div>

              <h2 className="text-2xl sm:text-4xl font-bold text-alliance-900 tracking-tight">
                {seniorPastor.name}
              </h2>

              {seniorPastor.favoriteScripture && (
                <blockquote className="border-l-[3px] border-[#b91c1c] pl-3.5 pr-3 py-2 bg-white/80 rounded-r-xl text-left text-xs sm:text-sm italic text-alliance-800 flex items-start gap-2.5 shadow-sm">
                  <BookOpen className="w-4 h-4 text-[#b91c1c] flex-shrink-0 mt-0.5" />
                  <span>{seniorPastor.favoriteScripture}</span>
                </blockquote>
              )}

              {/* Lead bio always visible; full story collapsible on mobile, visible on md+ */}
              <div className="space-y-2.5 text-slate-600 text-sm sm:text-base leading-relaxed text-left">
                <p>{seniorLeadBio}</p>

                {seniorMoreBio && (
                  <>
                    <div className="hidden md:block whitespace-pre-line">{seniorMoreBio}</div>

                    <div className="md:hidden">
                      <ExpandableSurface open={pastorBioOpen}>
                        <p className="whitespace-pre-line pt-1 pb-1 text-sm text-slate-600">
                          {seniorMoreBio}
                        </p>
                      </ExpandableSurface>
                      <button
                        type="button"
                        aria-expanded={pastorBioOpen}
                        onClick={() => setPastorBioOpen(v => !v)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-alliance-700 hover:text-alliance-900 py-1"
                      >
                        <span>{pastorBioOpen ? 'Show less' : 'Read full story'}</span>
                        <BlurIconSwap
                          active={pastorBioOpen}
                          idleIcon={<ChevronDown className="w-3.5 h-3.5" />}
                          activeIcon={<ChevronUp className="w-3.5 h-3.5" />}
                          className="w-3.5 h-3.5"
                        />
                      </button>
                    </div>
                  </>
                )}
              </div>

              <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <DirectionalButton
                  variant="crimson"
                  size="sm"
                  className="min-h-[42px]"
                  onClick={() => onNavigate?.('contact')}
                >
                  <CalendarCheck className="w-4 h-4" />
                  <span>Request a Meeting</span>
                </DirectionalButton>
                <DirectionalButton
                  variant="outline-alliance"
                  size="sm"
                  className="min-h-[42px]"
                  onClick={() => openStaffModal(seniorPastor)}
                >
                  <span>Full Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </DirectionalButton>
                <AssembledLink
                  href={`mailto:${seniorPastor.email}`}
                  underlineColor="alliance"
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-alliance-700 pb-0.5 ml-1"
                >
                  <Mail className="w-4 h-4" />
                  <span>{seniorPastor.email}</span>
                </AssembledLink>
              </div>
            </div>
          </RevealCard>
        </div>
      </section>

      {/* 2. Unified Tabbed Team Directory (Pastors · Elders · Ministries) */}
      <section className="py-10 sm:py-16 bg-cream-50 border-y border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="text-center md:text-left">
              <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-crimson-600 mb-1">
                Serving Together
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-alliance-900 tracking-tight">
                Meet Our Team
              </h2>
            </div>

            <RubberBandStrip innerClassName="flex items-center gap-2 py-1 justify-start md:justify-end">
              {directoryTabs.map(tab => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`min-h-[40px] px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap inline-flex items-center gap-1.5 transition-all active:scale-95 ${
                      isActive
                        ? 'bg-alliance-600 text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-alliance-300 hover:text-alliance-800'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] leading-none font-bold ${
                        isActive ? 'bg-white/20 text-white' : 'bg-cream-100 text-slate-500'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </RubberBandStrip>
          </div>

          {/* Pastoral Staff */}
          {showPastors && (
            <div className="space-y-4">
              {activeTab === 'all' && (
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-alliance-700">
                    Pastoral Staff ({pastoralTeam.length})
                  </h3>
                  <span className="text-[11px] text-slate-500 hidden sm:inline">
                    Tap any leader for bio &amp; direct contact
                  </span>
                </div>
              )}

              {/* Mobile Unified Action List Card */}
              <div className="md:hidden bg-white rounded-2xl border border-slate-200/80 shadow-soft divide-y divide-slate-100 overflow-hidden">
                {pastoralTeam.map(member => (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => openStaffModal(member)}
                    className="w-full min-h-[72px] px-4 py-3.5 flex items-center gap-3.5 text-left active:bg-cream-50 transition-colors"
                  >
                    <LeaderAvatar name={member.name} src={member.image} size="sm" tone="alliance" />
                    <span className="flex-1 min-w-0">
                      <span className="block text-sm font-bold text-alliance-900 leading-tight truncate">
                        {member.name}
                      </span>
                      <span className="block text-[11px] font-semibold text-crimson-700 mt-0.5 truncate">
                        {member.role}
                      </span>
                      <span className="block text-xs text-slate-500 mt-0.5 truncate">
                        {member.summary}
                      </span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-alliance-600 flex-shrink-0" />
                  </button>
                ))}
              </div>

              {/* Desktop Editorial 3-Col Cards (no redundant mini-tabs) */}
              <div className="hidden md:grid md:grid-cols-3 gap-6 focus-stage">
                {pastoralTeam.map((member, idx) => (
                  <RevealCard key={member.id} delayMs={idx * 65} className="focus-stage-item">
                    <div
                      onClick={() => openStaffModal(member)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={e => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openStaffModal(member);
                        }
                      }}
                      className="h-full bg-white rounded-2xl p-6 border border-slate-200/70 shadow-soft hover:shadow-card hover:border-alliance-300 transition-all cursor-pointer flex flex-col group text-center"
                    >
                      <div className="mx-auto mb-4">
                        <LeaderAvatar
                          name={member.name}
                          src={member.image}
                          size="lg"
                          tone={idx % 2 === 1 ? 'crimson' : 'alliance'}
                          badge={member.yearsOfService ? `${member.yearsOfService} yrs` : undefined}
                        />
                      </div>

                      <div className="mt-1 space-y-1">
                        <h4 className="text-lg font-bold text-alliance-900 group-hover:text-alliance-700 transition-colors">
                          {member.name}
                        </h4>
                        <p className="text-xs font-semibold text-crimson-700">{member.role}</p>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed mt-3 line-clamp-2 flex-1">
                        {member.summary}
                      </p>

                      <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                          <a
                            href={`mailto:${member.email}`}
                            aria-label={`Email ${member.name}`}
                            onClick={e => e.stopPropagation()}
                            className="w-9 h-9 rounded-lg bg-cream-50 hover:bg-alliance-50 text-alliance-700 flex items-center justify-center border border-slate-200/80 hover:border-alliance-300 transition-colors"
                          >
                            <Mail className="w-4 h-4" />
                          </a>
                          <a
                            href={`tel:${member.phone.replace(/[^+\d]/g, '')}`}
                            aria-label={`Call ${member.name}`}
                            onClick={e => e.stopPropagation()}
                            className="w-9 h-9 rounded-lg bg-cream-50 hover:bg-alliance-50 text-alliance-700 flex items-center justify-center border border-slate-200/80 hover:border-alliance-300 transition-colors"
                          >
                            <Phone className="w-4 h-4" />
                          </a>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-alliance-700 group-hover:translate-x-0.5 transition-transform">
                          <span>Profile</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  </RevealCard>
                ))}
              </div>
            </div>
          )}

          {/* Board of Elders */}
          {showElders && (
            <div className="space-y-4">
              {activeTab === 'all' && (
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-alliance-700">
                    Board of Elders ({elders.length})
                  </h3>
                  <AssembledLink
                    href={`mailto:${CHURCH_CONTACT.eldersEmail}`}
                    underlineColor="alliance"
                    className="text-xs font-semibold text-alliance-700 inline-flex items-center gap-1 pb-0.5"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Email Elders</span>
                  </AssembledLink>
                </div>
              )}

              {/* Mobile Unified Expandable Card */}
              <div className="md:hidden bg-white rounded-2xl border border-slate-200/80 shadow-soft divide-y divide-slate-100 overflow-hidden">
                {elders.map(elder => {
                  const isOpen = expandedElderId === elder.id;
                  return (
                    <div key={elder.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedElderId(isOpen ? null : elder.id)}
                        className="w-full min-h-[64px] px-4 py-3 flex items-center gap-3.5 text-left active:bg-cream-50 transition-colors"
                      >
                        <LeaderAvatar name={elder.name} size="sm" tone="alliance" />
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm font-bold text-alliance-900 leading-tight truncate">
                            {elder.name}
                          </span>
                          <span className="block text-[11px] font-semibold text-crimson-700 mt-0.5 truncate">
                            {elder.title}
                          </span>
                        </span>
                        <BlurIconSwap
                          active={isOpen}
                          idleIcon={<ChevronDown className="w-4 h-4 text-slate-400" />}
                          activeIcon={<ChevronUp className="w-4 h-4 text-alliance-600" />}
                          className="w-4 h-4 flex-shrink-0"
                        />
                      </button>
                      <ExpandableSurface open={isOpen}>
                        <div className="px-4 pb-3.5 pl-[4.5rem] space-y-2 text-xs text-slate-600">
                          <p className="leading-relaxed">{elder.bio}</p>
                          <a
                            href={`mailto:${CHURCH_CONTACT.eldersEmail}`}
                            className="inline-flex items-center gap-1 font-bold text-alliance-700"
                          >
                            <Mail className="w-3.5 h-3.5" />
                            <span>Contact Elders Board</span>
                          </a>
                        </div>
                      </ExpandableSurface>
                    </div>
                  );
                })}
              </div>

              {/* Desktop 4-Col Cards */}
              <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-5 focus-stage">
                {elders.map((elder, idx) => (
                  <RevealCard key={elder.id} delayMs={idx * 60} className="focus-stage-item">
                    <div className="h-full bg-white rounded-2xl p-5 border border-slate-200/70 shadow-soft hover:border-alliance-300 transition-colors text-center flex flex-col">
                      <div className="mx-auto mb-3.5">
                        <LeaderAvatar name={elder.name} size="md" tone="alliance" />
                      </div>
                      <h4 className="text-base font-bold text-alliance-900">{elder.name}</h4>
                      <p className="text-[11px] font-semibold text-crimson-700 mt-0.5">
                        {elder.title}
                      </p>
                      <p className="text-slate-600 text-xs leading-relaxed mt-2.5 flex-1">
                        {elder.bio}
                      </p>
                    </div>
                  </RevealCard>
                ))}
              </div>
            </div>
          )}

          {/* Ministry Leaders */}
          {showMinistries && (
            <div className="space-y-4">
              {activeTab === 'all' && (
                <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-alliance-700">
                  Ministry Leaders ({ministryLeaders.length})
                </h3>
              )}

              {/* Mobile Unified Expandable Action List */}
              <div className="md:hidden bg-white rounded-2xl border border-slate-200/80 shadow-soft divide-y divide-slate-100 overflow-hidden">
                {ministryLeaders.map(item => {
                  const isOpen = expandedMinistryId === item.id;
                  const isPrayer = item.ministry.toLowerCase().includes('prayer');
                  return (
                    <div key={item.id}>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedMinistryId(isOpen ? null : item.id)}
                        className="w-full min-h-[64px] px-4 py-3 flex items-center gap-3.5 text-left active:bg-cream-50 transition-colors"
                      >
                        <span className="w-10 h-10 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center flex-shrink-0">
                          {getMinistryIcon(item.iconName)}
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm font-bold text-alliance-900 leading-tight truncate">
                            {item.ministry}
                          </span>
                          <span className="block text-xs text-slate-500 mt-0.5 truncate">
                            Led by: {item.leader}
                          </span>
                        </span>
                        <BlurIconSwap
                          active={isOpen}
                          idleIcon={<ChevronDown className="w-4 h-4 text-slate-400" />}
                          activeIcon={<ChevronUp className="w-4 h-4 text-alliance-600" />}
                          className="w-4 h-4 flex-shrink-0"
                        />
                      </button>
                      <ExpandableSurface open={isOpen}>
                        <div className="px-4 pb-3.5 pl-[4.25rem] space-y-2.5 text-xs text-slate-600">
                          <p className="leading-relaxed">{item.description}</p>
                          <button
                            type="button"
                            onClick={() => handleMinistryConnect(item.ministry)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-alliance-600 text-white font-semibold text-xs active:scale-95 transition-transform"
                          >
                            <span>{isPrayer ? 'Send Prayer Request' : 'Connect / Serve'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </ExpandableSurface>
                    </div>
                  );
                })}
              </div>

              {/* Desktop Actionable 3-Col Grid */}
              <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 focus-stage">
                {ministryLeaders.map((item, idx) => {
                  const isPrayer = item.ministry.toLowerCase().includes('prayer');
                  return (
                    <RevealCard key={item.id} delayMs={idx * 50} className="focus-stage-item">
                      <div className="h-full bg-white rounded-2xl p-5 border border-slate-200/70 shadow-soft hover:border-alliance-300 transition-colors flex flex-col gap-3">
                        <div className="flex items-start gap-3.5">
                          <div className="w-11 h-11 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center flex-shrink-0">
                            {getMinistryIcon(item.iconName)}
                          </div>
                          <div className="min-w-0">
                            <h4 className="text-base font-bold text-alliance-900 leading-snug">
                              {item.ministry}
                            </h4>
                            <p className="text-xs font-semibold text-alliance-600 mt-0.5 truncate">
                              Led by: {item.leader}
                            </p>
                          </div>
                        </div>

                        <p className="text-slate-600 text-sm leading-relaxed flex-1">
                          {item.description}
                        </p>

                        <div className="pt-2.5 border-t border-slate-100">
                          <AssembledLink
                            underlineColor="crimson"
                            onClick={() => handleMinistryConnect(item.ministry)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-alliance-700 hover:text-crimson-700 pb-0.5"
                          >
                            <span>{isPrayer ? 'Send Prayer Request' : 'Connect / Serve'}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </AssembledLink>
                        </div>
                      </div>
                    </RevealCard>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 3. Compact 2-Column Leadership Commitment */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <RevealCard className="lg:col-span-6 space-y-5">
              <div>
                <h2 className="text-2xl sm:text-4xl font-bold text-alliance-900 tracking-tight">
                  Our Leadership Commitment
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-2">
                  Serving with integrity, humility, and love in every ministry.
                </p>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {commitmentItems.map(([label, desc]) => (
                  <li
                    key={label}
                    className="p-3 rounded-xl bg-cream-50 border border-cream-200 flex items-start gap-2.5"
                  >
                    <span className="w-5 h-5 rounded-full bg-alliance-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-sm font-bold text-alliance-900 leading-tight">
                        {label}
                      </span>
                      <span className="block text-xs text-slate-600 mt-0.5">{desc}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </RevealCard>

            <RevealCard variant="mask-up" delayMs={100} className="lg:col-span-6">
              <ViewfinderFrame
                label="PRAYER & WORD"
                className="rounded-2xl shadow-card border border-slate-100"
              >
                <OptimizedImage
                  src={prayerHandsImage}
                  alt="Prayer Hands beside open Bible"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-[260px] sm:h-[340px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </ViewfinderFrame>
            </RevealCard>
          </div>
        </div>
      </section>

      {/* 4. Connect with Our Leadership (Mobile Unified 3-Row Card; Desktop 3-Col Grid) */}
      <section className="py-10 sm:py-16 bg-cream-50 border-t border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-10">
            <h2 className="text-2xl sm:text-4xl font-bold text-alliance-900 mb-2">
              Connect with Our Leadership
            </h2>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
              Accessible leadership ready to meet, pray, and walk alongside you.
            </p>
          </div>

          {/* Mobile Unified 3-Row Action Card */}
          <div className="md:hidden bg-white rounded-2xl border border-slate-200/80 shadow-card divide-y divide-slate-100 overflow-hidden">
            <button
              type="button"
              onClick={() => onNavigate?.('contact')}
              className="min-h-[64px] w-full px-4 py-3.5 flex items-center gap-3.5 text-left active:bg-cream-50 transition-colors"
            >
              <span className="w-10 h-10 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center flex-shrink-0">
                <CalendarCheck className="w-5 h-5" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-bold text-alliance-900 leading-tight">
                  Schedule a Meeting
                </span>
                <span className="block text-xs text-slate-600 mt-0.5 truncate">
                  Meet with Prophet Masuku or pastoral staff
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-alliance-600 flex-shrink-0" />
            </button>

            {featureFlags.enablePublicPrayerForm && (
              <button
                type="button"
                onClick={openPrayer}
                className="min-h-[64px] w-full px-4 py-3.5 flex items-center gap-3.5 text-left active:bg-cream-50 transition-colors"
              >
                <span className="w-10 h-10 rounded-xl bg-crimson-50 text-[#b91c1c] flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-sm font-bold text-alliance-900 leading-tight">
                    Prayer Requests
                  </span>
                  <span className="block text-xs text-slate-600 mt-0.5 truncate">
                    Confidential prayer &amp; pastoral support
                  </span>
                </span>
                <ArrowRight className="w-4 h-4 text-[#b91c1c] flex-shrink-0" />
              </button>
            )}

            <a
              href={`mailto:${CHURCH_CONTACT.eldersEmail}`}
              className="min-h-[64px] w-full px-4 py-3.5 flex items-center gap-3.5 text-left active:bg-cream-50 transition-colors"
            >
              <span className="w-10 h-10 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-bold text-alliance-900 leading-tight">
                  Leadership Questions
                </span>
                <span className="block text-xs text-slate-600 mt-0.5 truncate">
                  Governance &amp; serving with the elders
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-alliance-600 flex-shrink-0" />
            </a>
          </div>

          {/* Desktop 3-Column Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 text-center">
            <RevealCard delayMs={0}>
              <div className="h-full bg-white rounded-2xl p-7 border border-slate-200/70 shadow-soft space-y-3 flex flex-col items-center">
                <h3 className="text-lg font-bold text-alliance-900">Schedule a Meeting</h3>
                <p className="text-sm text-slate-600 flex-1">
                  To schedule a meeting with Prophet Masuku or any of our pastoral staff, contact the church office.
                </p>
                <DirectionalButton
                  variant="outline-alliance"
                  size="sm"
                  onClick={() => onNavigate?.('contact')}
                >
                  Contact Office
                </DirectionalButton>
              </div>
            </RevealCard>

            {featureFlags.enablePublicPrayerForm && (
              <RevealCard delayMs={80}>
                <div className="h-full bg-white rounded-2xl p-7 border border-slate-200/70 shadow-soft space-y-3 flex flex-col items-center">
                  <h3 className="text-lg font-bold text-alliance-900">Prayer Requests</h3>
                  <p className="text-sm text-slate-600 flex-1">
                    Our pastors and elders are available to pray with you and provide spiritual support during difficult times.
                  </p>
                  <DirectionalButton variant="outline-alliance" size="sm" onClick={openPrayer}>
                    Send Prayer Request
                  </DirectionalButton>
                </div>
              </RevealCard>
            )}

            <RevealCard delayMs={160}>
              <div className="h-full bg-white rounded-2xl p-7 border border-slate-200/70 shadow-soft space-y-3 flex flex-col items-center">
                <h3 className="text-lg font-bold text-alliance-900">Leadership Questions</h3>
                <p className="text-sm text-slate-600 flex-1">
                  If you have questions about church governance or would like to learn about serving in leadership.
                </p>
                <DirectionalButton
                  variant="outline-alliance"
                  size="sm"
                  onClick={() => {
                    window.location.href = `mailto:${CHURCH_CONTACT.eldersEmail}`;
                  }}
                >
                  Contact Elders
                </DirectionalButton>
              </div>
            </RevealCard>
          </div>
        </div>
      </section>
    </div>
  );
};
