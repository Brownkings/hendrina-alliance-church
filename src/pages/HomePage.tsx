import React from 'react';
import {
  Clock,
  MapPin,
  Phone,
  ArrowRight,
  Users,
  Sparkles,
  Mail,
  Heart,
  Play
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { HeroRenderer } from '../components/heroes/HeroRenderer';
import { CHURCH_CONTACT } from '../data/initialData';
import { RevealCard } from '../components/ui/RevealCard';
import { SwellingRing } from '../components/ui/SwellingRing';
import { ViewfinderFrame } from '../components/ui/ViewfinderFrame';
import { SpinningStamp } from '../components/ui/SpinningStamp';
import { AssembledLink } from '../components/ui/AssembledLink';
import { DirectionalButton } from '../components/ui/DirectionalButton';
import { VisionPoster } from '../components/common/VisionPoster';
import { ChurchMediaGallery } from '../components/common/ChurchMediaGallery';
import { OptimizedImage } from '../components/ui/OptimizedImage';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const {
    events,
    featuredSermon,
    featureFlags,
    openPlanVisit,
    openGive,
    openPrayer,
    getImageBySlot
  } = useChurch();

  const upcomingEvents = events.slice(0, 3);
  const communityImage = getImageBySlot('Community Fellowship', '/images/community-fellowship.jpg');

  return (
    <div className="bg-white">
      {/* 1. Hero Section */}
      <HeroRenderer
        onPlanVisit={() => openPlanVisit('9am')}
        onWatchSermon={() => onNavigate('sermons')}
      />

      {/* 2. Quick Info Section (Mobile: Unified Compact Action List Card; Desktop: 3-Card Grid) */}
      <section className="pt-0 pb-8 md:py-16 bg-cream-50 border-b border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Mobile Unified Compact Card (Option 1 — ~70% shorter, 100% visible at a glance) */}
          <div className="md:hidden -mt-6 relative z-20 bg-white rounded-2xl border border-slate-200/80 shadow-card divide-y divide-slate-100 overflow-hidden">
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="min-h-[64px] w-full px-4 py-3.5 flex items-center gap-3.5 text-left active:bg-cream-50 transition-colors"
            >
              <span className="w-10 h-10 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-bold text-alliance-900 leading-tight">
                  Service Times
                </span>
                <span className="block text-xs text-slate-600 mt-0.5 truncate">
                  Sun {CHURCH_CONTACT.sundayMorning} &amp; {CHURCH_CONTACT.sundayContemporary} · Wed 6:00 PM
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-alliance-600 flex-shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[64px] w-full px-4 py-3.5 flex items-center gap-3.5 text-left active:bg-cream-50 transition-colors"
            >
              <span className="w-10 h-10 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-5 h-5" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-bold text-alliance-900 leading-tight">
                  Location
                </span>
                <span className="block text-xs text-slate-600 mt-0.5 truncate">
                  {CHURCH_CONTACT.street}, KwaZamokuhle
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-alliance-600 flex-shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[64px] w-full px-4 py-3.5 flex items-center gap-3.5 text-left active:bg-cream-50 transition-colors"
            >
              <span className="w-10 h-10 rounded-xl bg-alliance-50 text-alliance-600 flex items-center justify-center flex-shrink-0">
                <Phone className="w-5 h-5" />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-bold text-alliance-900 leading-tight">
                  Contact
                </span>
                <span className="block text-xs text-slate-600 mt-0.5 truncate">
                  {CHURCH_CONTACT.phone} · {CHURCH_CONTACT.email}
                </span>
              </span>
              <ArrowRight className="w-4 h-4 text-alliance-600 flex-shrink-0" />
            </button>
          </div>

          {/* Desktop 3-Card Grid (unchanged) */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-8 focus-stage">
            <RevealCard delayMs={0} className="focus-stage-item">
              <div className="h-full bg-white rounded-2xl p-8 border border-slate-200/70 shadow-soft hover:shadow-card transition-all text-center flex flex-col items-center">
                <SwellingRing color="alliance" mode="hover" rounded="2xl" className="mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-alliance-50 text-alliance-600 flex items-center justify-center">
                    <Clock className="w-8 h-8" />
                  </div>
                </SwellingRing>
                <h3 className="text-xl font-bold text-alliance-900 mb-2">Service Times</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">
                  Sunday: {CHURCH_CONTACT.sundayMorning} &amp; {CHURCH_CONTACT.sundayContemporary}
                  <br />
                  Wednesday: 6:00 PM
                </p>
                <AssembledLink
                  underlineColor="alliance"
                  onClick={() => onNavigate('services')}
                  className="text-sm font-semibold text-alliance-600 hover:text-alliance-800 gap-1 mt-auto"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </AssembledLink>
              </div>
            </RevealCard>

            <RevealCard delayMs={90} className="focus-stage-item">
              <div className="h-full bg-white rounded-2xl p-8 border border-slate-200/70 shadow-soft hover:shadow-card transition-all text-center flex flex-col items-center">
                <SwellingRing color="alliance" mode="hover" rounded="2xl" className="mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-alliance-50 text-alliance-600 flex items-center justify-center">
                    <MapPin className="w-8 h-8" />
                  </div>
                </SwellingRing>
                <h3 className="text-xl font-bold text-alliance-900 mb-2">Location</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">
                  {CHURCH_CONTACT.street}
                  <br />
                  1098 KwaZamokuhle, Mpumalanga
                </p>
                <AssembledLink
                  underlineColor="alliance"
                  onClick={() => onNavigate('contact')}
                  className="text-sm font-semibold text-alliance-600 hover:text-alliance-800 gap-1 mt-auto"
                >
                  <span>Get Directions</span>
                  <ArrowRight className="w-4 h-4" />
                </AssembledLink>
              </div>
            </RevealCard>

            <RevealCard delayMs={180} className="focus-stage-item">
              <div className="h-full bg-white rounded-2xl p-8 border border-slate-200/70 shadow-soft hover:shadow-card transition-all text-center flex flex-col items-center">
                <SwellingRing color="alliance" mode="hover" rounded="2xl" className="mb-5">
                  <div className="w-16 h-16 rounded-2xl bg-alliance-50 text-alliance-600 flex items-center justify-center">
                    <Phone className="w-8 h-8" />
                  </div>
                </SwellingRing>
                <h3 className="text-xl font-bold text-alliance-900 mb-2">Contact</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-5">
                  Phone: {CHURCH_CONTACT.phone}
                  <br />
                  Email: {CHURCH_CONTACT.email}
                </p>
                <AssembledLink
                  underlineColor="alliance"
                  onClick={() => onNavigate('contact')}
                  className="text-sm font-semibold text-alliance-600 hover:text-alliance-800 gap-1 mt-auto"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-4 h-4" />
                </AssembledLink>
              </div>
            </RevealCard>
          </div>
        </div>
      </section>

      {/* 3. Welcome to Our Church Family + Uniformly Connected Vision Pathway */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <RevealCard variant="mask-up" className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-crimson-600">
                Welcome Home
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 tracking-tight leading-tight">
                Welcome to Our Church Family
              </h2>
              <p className="text-slate-600 text-base leading-relaxed max-w-[60ch]">
                At Hendrina Alliance Church, we believe that everyone has a place in God's family. Whether you're seeking spiritual growth, community connection, or simply exploring faith, we welcome you with open arms.
              </p>
              <p className="text-slate-600 text-base leading-relaxed max-w-[60ch]">
                Our mission is to love God, love people, and serve our community with the hope and grace of Jesus Christ. We invite you to join us on this journey of faith and discover the joy of belonging to a caring church family.
              </p>
              <div className="pt-2">
                <DirectionalButton
                  variant="alliance"
                  size="md"
                  onClick={() => onNavigate('about')}
                >
                  <span>Learn About Our Mission</span>
                  <ArrowRight className="w-4 h-4" />
                </DirectionalButton>
              </div>
            </RevealCard>

            <RevealCard delayMs={120} className="lg:col-span-6 relative">
              <div className="relative">
                <ViewfinderFrame
                  label="OUR FAMILY"
                  onClick={() => onNavigate('about')}
                  className="rounded-2xl shadow-card border border-slate-100"
                >
                  <OptimizedImage
                    src={communityImage}
                    alt="Community Gathering at Hendrina Alliance Church"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="w-full h-[360px] object-cover object-[50%_25%] transition-transform duration-700 group-hover:scale-105"
                  />
                </ViewfinderFrame>

                {/* Spinning Church Stamp Seal */}
                <div className="hidden sm:block absolute -bottom-8 -right-6 z-20">
                  <SpinningStamp
                    tone="alliance"
                    size="md"
                    text="WELCOME HOME • HENDRINA • "
                  />
                </div>
              </div>
            </RevealCard>
          </div>

          {/* Edge-Free Recreated Vision Poster Showcase */}
          <RevealCard variant="mask-up" delayMs={120} className="mt-10 sm:mt-14 lg:mt-20 flex justify-center">
            <div className="w-full max-w-md rounded-2xl overflow-hidden shadow-card bg-[#EFECE6]">
              <VisionPoster />
            </div>
          </RevealCard>
        </div>
      </section>

      {/* 4. Upcoming Events (Von Restorff "Next Up" + Card Slide-In) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream-50 border-y border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 tracking-tight">
              Upcoming Events
            </h2>
            <p className="text-slate-600 text-base mt-2">
              Join us for fellowship, outreach, and worship throughout the month.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-10 focus-stage">
            {upcomingEvents.map((ev, idx) => (
              <RevealCard key={ev.id} delayMs={idx * 70} className="focus-stage-item">
                <div
                  onClick={() => onNavigate('events')}
                  className={`h-full bg-white rounded-2xl p-6 border shadow-soft hover:shadow-card transition-all cursor-pointer flex gap-5 group relative ${
                    idx === 0 ? 'border-alliance-300 ring-1 ring-alliance-100' : 'border-slate-200/70'
                  }`}
                >
                  {idx === 0 && (
                    <span className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full bg-[#b91c1c] text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                      Next Up
                    </span>
                  )}

                  <div
                    className={`w-16 h-20 rounded-xl text-white flex flex-col items-center justify-center flex-shrink-0 shadow-sm ${
                      idx === 0 ? 'bg-[#b91c1c]' : 'bg-alliance-600'
                    }`}
                  >
                    <span className="text-2xl font-bold leading-none">{ev.day || '01'}</span>
                    <span className="text-[11px] font-semibold uppercase tracking-wider mt-1 text-white/90">
                      {ev.month || 'JUL'}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <h3 className="text-lg font-bold text-alliance-900 group-hover:text-alliance-600 transition-colors mb-1.5 leading-snug">
                      {ev.title}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-3 line-clamp-2">
                      {ev.summary}
                    </p>
                    <span className="text-xs font-semibold text-crimson-700 mt-auto">
                      {ev.time}
                    </span>
                  </div>
                </div>
              </RevealCard>
            ))}
          </div>

          <div className="text-center">
            <DirectionalButton
              variant="outline-alliance"
              size="md"
              onClick={() => onNavigate('events')}
            >
              View All Events
            </DirectionalButton>
          </div>
        </div>
      </section>

      {/* 5. Featured Sermon & Next Steps */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <RevealCard variant="mask-up" className="rounded-2xl bg-cream-50 border border-cream-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center shadow-soft">
            <ViewfinderFrame
              label="WATCH SERMON"
              onClick={() => onNavigate('sermons')}
              className="lg:col-span-6 cursor-pointer"
            >
              <OptimizedImage
                src={featuredSermon.thumbnail}
                alt={featuredSermon.title}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="w-full h-[280px] sm:h-[340px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-alliance-950/35 group-hover:bg-alliance-950/25 transition-colors flex items-center justify-center">
                <SwellingRing color="white" mode="always" rounded="full">
                  <div className="w-16 h-16 rounded-full bg-white text-alliance-700 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 ml-1 fill-alliance-700" />
                  </div>
                </SwellingRing>
              </div>
            </ViewfinderFrame>

            <div className="lg:col-span-6 p-8 sm:p-10 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-alliance-600">
                Latest Sermon
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-alliance-900 leading-tight">
                {featuredSermon.title}
              </h3>
              <p className="text-sm font-medium text-crimson-700">
                {featuredSermon.speaker} • {featuredSermon.scripture}
              </p>
              <p className="text-slate-600 text-sm leading-relaxed max-w-[55ch]">
                {featuredSermon.summary}
              </p>
              <div className="pt-2">
                <DirectionalButton
                  variant="alliance"
                  size="md"
                  onClick={() => onNavigate('sermons')}
                >
                  <Play className="w-4 h-4" />
                  <span>
                    {featureFlags.enableFillInTheBlankNotes
                      ? 'Watch & Fill Sermon Notes'
                      : 'Watch Latest Sermon'}
                  </span>
                </DirectionalButton>
              </div>
            </div>
          </RevealCard>

          {/* Subtle Next Steps Quick Bar */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 focus-stage">
            {[
              {
                label: 'Connect',
                desc: 'Join a service or group',
                icon: <Users className="w-5 h-5" />,
                tone: 'alliance',
                action: () => onNavigate('services')
              },
              ...(featureFlags.enablePublicPrayerForm
                ? [
                    {
                      label: 'Pray',
                      desc: 'Share a prayer request',
                      icon: <Sparkles className="w-5 h-5" />,
                      tone: 'alliance',
                      action: openPrayer
                    }
                  ]
                : []),
              {
                label: 'Contact',
                desc: 'Reach our church office',
                icon: <Mail className="w-5 h-5" />,
                tone: 'alliance',
                action: () => onNavigate('contact')
              },
              ...(featureFlags.enableOnlineGiving
                ? [
                    {
                      label: 'Give',
                      desc: 'Tithes & offerings',
                      icon: <Heart className="w-5 h-5" />,
                      tone: 'crimson',
                      action: openGive
                    }
                  ]
                : [])
            ].map((item, idx) => (
              <RevealCard key={item.label} delayMs={idx * 60} className="focus-stage-item">
                <button
                  type="button"
                  onClick={item.action}
                  className={`w-full p-5 rounded-xl bg-white border transition-all text-left flex items-center gap-3.5 group hover:-translate-y-0.5 hover:shadow-soft ${
                    item.tone === 'crimson'
                      ? 'border-slate-200 hover:border-crimson-200 hover:bg-crimson-50/40'
                      : 'border-slate-200 hover:border-alliance-300 hover:bg-alliance-50/40'
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                      item.tone === 'crimson'
                        ? 'bg-crimson-50 text-crimson-700 group-hover:bg-[#b91c1c] group-hover:text-white'
                        : 'bg-alliance-50 text-alliance-600 group-hover:bg-alliance-600 group-hover:text-white'
                    }`}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p
                      className={`font-bold text-sm ${
                        item.tone === 'crimson'
                          ? 'text-alliance-900 group-hover:text-crimson-700'
                          : 'text-alliance-900 group-hover:text-alliance-600'
                      }`}
                    >
                      {item.label}
                    </p>
                    <p className="text-xs text-slate-500">{item.desc}</p>
                  </div>
                </button>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5b. Life at Hendrina Alliance — Editorial Photo Gallery */}
      <ChurchMediaGallery />

      {/* 6. Call to Action Band (Geometric + Directional Fill Buttons) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-alliance-poly text-white text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight drop-shadow-sm">
            Ready to Join Our Community?
          </h2>
          <p className="text-white/90 text-base sm:text-lg leading-relaxed">
            We'd love to welcome you to our church family. Come as you are and discover the love of Christ in our community.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <DirectionalButton
              variant="white"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => openPlanVisit('9am')}
            >
              Plan Your Visit
            </DirectionalButton>
            <DirectionalButton
              variant="outline-white"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => onNavigate('contact')}
            >
              Get in Touch
            </DirectionalButton>
          </div>
        </div>
      </section>
    </div>
  );
};
