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
  User
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { CHURCH_CONTACT } from '../data/initialData';
import { RevealCard } from '../components/ui/RevealCard';
import { ViewfinderFrame } from '../components/ui/ViewfinderFrame';
import { AssembledLink } from '../components/ui/AssembledLink';
import { DirectionalButton } from '../components/ui/DirectionalButton';
import { OptimizedImage } from '../components/ui/OptimizedImage';

interface StaffPageProps {
  onNavigate?: (page: string) => void;
}

export const StaffPage: React.FC<StaffPageProps> = ({ onNavigate }) => {
  const {
    staff,
    elders,
    ministryLeaders,
    openStaffModal,
    openPrayer,
    getImageBySlot
  } = useChurch();

  const [activeCardTabs, setActiveCardTabs] = useState<
    Record<string, 'summary' | 'about' | 'contact'>
  >({});

  const seniorPastor = staff.find(s => s.isSeniorPastor) || staff[0];
  const pastoralTeam = staff.filter(s => s.id !== seniorPastor.id);
  const prayerHandsImage = getImageBySlot('Prayer Hands', '/images/prayer-hands.jpg');

  const getMinistryIcon = (name: string) => {
    switch (name) {
      case 'Music':
        return <Music className="w-6 h-6" />;
      case 'Users':
        return <Users className="w-6 h-6" />;
      case 'Layers':
        return <Layers className="w-6 h-6" />;
      case 'Heart':
        return <Heart className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'Handshake':
      default:
        return <Handshake className="w-6 h-6" />;
    }
  };

  const getCardTab = (id: string) => activeCardTabs[id] || 'summary';
  const setCardTab = (
    id: string,
    tab: 'summary' | 'about' | 'contact',
    e: React.MouseEvent
  ) => {
    e.stopPropagation();
    setActiveCardTabs(prev => ({ ...prev, [id]: tab }));
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-alliance-poly text-white py-16 sm:py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            Our Leadership
          </h1>
          <p className="text-alliance-100 text-lg font-normal">
            Meet the dedicated team serving our church and community
          </p>
        </div>
      </section>

      {/* Senior Pastor Spotlight */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealCard variant="mask-up" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-cream-50 rounded-2xl p-8 sm:p-10 border border-cream-200 shadow-soft">
            <div className="lg:col-span-4 flex justify-center">
              <div className="w-56 h-56 rounded-2xl bg-alliance-100 text-alliance-700 flex items-center justify-center border border-alliance-200 shadow-inner">
                <User className="w-24 h-24 stroke-[1.3]" />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <span className="inline-block px-3 py-1 rounded-full bg-alliance-600 text-white text-xs font-semibold uppercase tracking-wider">
                {seniorPastor.role}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900">
                {seniorPastor.name}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {seniorPastor.about}
              </p>
              <div className="pt-3 flex flex-wrap gap-5 text-sm text-slate-700">
                <AssembledLink
                  href={`mailto:${seniorPastor.email}`}
                  underlineColor="alliance"
                  className="inline-flex items-center gap-1.5 font-medium text-alliance-700 pb-0.5"
                >
                  <Mail className="w-4 h-4" />
                  {seniorPastor.email}
                </AssembledLink>
                {seniorPastor.officeHours && (
                  <span className="inline-flex items-center gap-1.5 text-slate-600">
                    <Clock className="w-4 h-4 text-alliance-600" />
                    Office Hours: {seniorPastor.officeHours}
                  </span>
                )}
              </div>
            </div>
          </RevealCard>
        </div>
      </section>

      {/* Pastoral Staff */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream-50 border-y border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 text-center mb-12">
            Pastoral Staff
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 focus-stage">
            {pastoralTeam.map((member, idx) => {
              const tab = getCardTab(member.id);
              return (
                <RevealCard key={member.id} delayMs={idx * 70} className="focus-stage-item">
                  <div
                    onClick={() => openStaffModal(member)}
                    className="h-full bg-white rounded-2xl p-6 border border-slate-200/70 shadow-soft hover:shadow-card transition-all cursor-pointer flex flex-col"
                  >
                    <div className="w-20 h-20 rounded-full bg-alliance-50 text-alliance-600 flex items-center justify-center mx-auto mb-4">
                      <User className="w-10 h-10 stroke-[1.5]" />
                    </div>
                    <div className="text-center mb-4">
                      <h3 className="text-xl font-bold text-alliance-900">{member.name}</h3>
                      <p className="text-xs font-semibold text-crimson-700 mt-1">{member.role}</p>
                    </div>

                    {/* Summary / About / Contact Tabs with Assembled Underline */}
                    <div className="flex justify-center border-b border-slate-100 gap-5 text-xs font-semibold mb-3">
                      {(['summary', 'about', 'contact'] as const).map(t => (
                        <AssembledLink
                          key={t}
                          active={tab === t}
                          underlineColor="crimson"
                          onClick={e => setCardTab(member.id, t, e)}
                          className={`pb-2 capitalize ${
                            tab === t ? 'text-alliance-800' : 'text-slate-500 hover:text-alliance-800'
                          }`}
                        >
                          {t}
                        </AssembledLink>
                      ))}
                    </div>

                    <div className="text-sm text-slate-600 text-center min-h-[72px] flex-1">
                      {tab === 'summary' && <p className="leading-relaxed">{member.summary}</p>}
                      {tab === 'about' && <p className="leading-relaxed">{member.about}</p>}
                      {tab === 'contact' && (
                        <div className="space-y-1.5 text-xs">
                          <p className="flex items-center justify-center gap-1.5 text-alliance-700 font-medium">
                            <Mail className="w-3.5 h-3.5" />
                            {member.email}
                          </p>
                          <p className="flex items-center justify-center gap-1.5 text-slate-700">
                            <Phone className="w-3.5 h-3.5" />
                            {member.phone}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </RevealCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Board of Elders */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900">Board of Elders</h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Our elders provide spiritual oversight and guidance for our church, working alongside our pastoral staff to ensure biblical leadership and decision-making.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {elders.map((elder, idx) => (
              <RevealCard key={elder.id} delayMs={idx * 70}>
                <div className="h-full bg-cream-50 rounded-2xl p-6 border border-cream-200 text-center space-y-2 hover:border-alliance-300 transition-colors">
                  <div className="w-16 h-16 rounded-full bg-white text-alliance-600 flex items-center justify-center mx-auto shadow-sm mb-3">
                    <User className="w-8 h-8 stroke-[1.5]" />
                  </div>
                  <h3 className="text-lg font-bold text-alliance-900">{elder.name}</h3>
                  <p className="text-xs font-semibold text-crimson-700">{elder.title}</p>
                  <p className="text-slate-600 text-xs leading-relaxed pt-1">{elder.bio}</p>
                </div>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* Ministry Leaders */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream-50 border-y border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 text-center mb-12">
            Ministry Leaders
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 focus-stage">
            {ministryLeaders.map((item, idx) => (
              <RevealCard key={item.id} delayMs={idx * 55} className="focus-stage-item">
                <div className="h-full bg-white rounded-2xl p-6 border border-slate-200/70 shadow-soft space-y-3">
                  <div className="w-12 h-12 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center">
                    {getMinistryIcon(item.iconName)}
                  </div>
                  <h3 className="text-xl font-bold text-alliance-900">{item.ministry}</h3>
                  <p className="text-xs font-semibold text-alliance-600">Led by: {item.leader}</p>
                  <p className="text-slate-600 text-sm leading-relaxed">{item.description}</p>
                </div>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* Our Leadership Commitment */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <RevealCard className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900">
                Our Leadership Commitment
              </h2>
              <p className="text-slate-600 text-base">
                Our leadership team is committed to serving with integrity, humility, and love. We believe in:
              </p>
              <ul className="space-y-3">
                {[
                  ['Biblical Authority:', 'All decisions and teachings are grounded in Scripture'],
                  ['Servant Leadership:', "Following Christ's example of humble service"],
                  ['Transparency:', 'Open communication and accountability'],
                  ['Prayer:', "Seeking God's guidance in all matters"],
                  ['Unity:', 'Working together for the common good of the church'],
                  ['Care:', 'Providing pastoral care and support to all members']
                ].map(([label, desc], i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-alliance-600 flex-shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-alliance-900">{label}</strong> {desc}
                    </span>
                  </li>
                ))}
              </ul>
            </RevealCard>

            <RevealCard variant="mask-up" delayMs={120} className="lg:col-span-6">
              <ViewfinderFrame
                label="PRAYER & WORD"
                className="rounded-2xl shadow-card border border-slate-100"
              >
                <OptimizedImage
                  src={prayerHandsImage}
                  alt="Prayer Hands beside open Bible"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="w-full h-[380px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </ViewfinderFrame>
            </RevealCard>
          </div>
        </div>
      </section>

      {/* Connect with Our Leadership */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream-50 border-t border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 mb-3">
            Connect with Our Leadership
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto mb-10">
            We believe in accessible leadership and welcome opportunities to connect with our church family.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <RevealCard delayMs={0}>
              <div className="h-full bg-white rounded-2xl p-7 border border-slate-200/70 shadow-soft space-y-3">
                <h3 className="text-lg font-bold text-alliance-900">Schedule a Meeting</h3>
                <p className="text-sm text-slate-600">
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

            <RevealCard delayMs={90}>
              <div className="h-full bg-white rounded-2xl p-7 border border-slate-200/70 shadow-soft space-y-3">
                <h3 className="text-lg font-bold text-alliance-900">Prayer Requests</h3>
                <p className="text-sm text-slate-600">
                  Our pastors and elders are available to pray with you and provide spiritual support during difficult times.
                </p>
                <DirectionalButton variant="outline-alliance" size="sm" onClick={openPrayer}>
                  Send Prayer Request
                </DirectionalButton>
              </div>
            </RevealCard>

            <RevealCard delayMs={180}>
              <div className="h-full bg-white rounded-2xl p-7 border border-slate-200/70 shadow-soft space-y-3">
                <h3 className="text-lg font-bold text-alliance-900">Leadership Questions</h3>
                <p className="text-sm text-slate-600">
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
