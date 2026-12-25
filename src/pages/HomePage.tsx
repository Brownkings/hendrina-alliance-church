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
        onPlanVisit={() => onNavigate('services')}
        onWatchSermon={() => onNavigate('sermons')}
      />

      {/* 2. Quick Info 3-Card Section (Matches Old Site index.html) */}
      <section className="py-16 bg-cream-50 border-b border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {/* Service Times */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200/70 shadow-soft hover:shadow-card transition-all text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-alliance-50 text-alliance-600 flex items-center justify-center mb-5">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-alliance-900 mb-2">Service Times</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">
                Sunday: {CHURCH_CONTACT.sundayMorning} &amp; {CHURCH_CONTACT.sundayContemporary}
                <br />
                Wednesday: 6:00 PM
              </p>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="text-sm font-semibold text-alliance-600 hover:text-alliance-800 inline-flex items-center gap-1 transition-colors mt-auto"
              >
                <span>View Details</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Location */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200/70 shadow-soft hover:shadow-card transition-all text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-alliance-50 text-alliance-600 flex items-center justify-center mb-5">
                <MapPin className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-alliance-900 mb-2">Location</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">
                {CHURCH_CONTACT.street}
                <br />
                1098 KwaZamokuhle, Mpumalanga
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-sm font-semibold text-alliance-600 hover:text-alliance-800 inline-flex items-center gap-1 transition-colors mt-auto"
              >
                <span>Get Directions</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-2xl p-8 border border-slate-200/70 shadow-soft hover:shadow-card transition-all text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-alliance-50 text-alliance-600 flex items-center justify-center mb-5">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-alliance-900 mb-2">Contact</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-5">
                Phone: {CHURCH_CONTACT.phone}
                <br />
                Email: {CHURCH_CONTACT.email}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="text-sm font-semibold text-alliance-600 hover:text-alliance-800 inline-flex items-center gap-1 transition-colors mt-auto"
              >
                <span>Contact Us</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Welcome to Our Church Family + Vision Statement */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-crimson-600">
                Welcome Home
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 tracking-tight leading-tight">
                Welcome to Our Church Family
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                At Hendrina Alliance Church, we believe that everyone has a place in God's family. Whether you're seeking spiritual growth, community connection, or simply exploring faith, we welcome you with open arms.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                Our mission is to love God, love people, and serve our community with the hope and grace of Jesus Christ. We invite you to join us on this journey of faith and discover the joy of belonging to a caring church family.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-alliance-600 hover:bg-alliance-700 text-white font-semibold text-sm shadow-sm transition-all"
                >
                  <span>Learn About Our Mission</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden shadow-card border border-slate-100">
                <img
                  src={communityImage}
                  alt="Community Gathering at Hendrina Alliance Church"
                  className="w-full h-[360px] object-cover"
                />
              </div>
            </div>
          </div>

          {/* Vision Ribbon inspired by Assets/Pasted image.png */}
          <div className="mt-16 rounded-2xl bg-cream-50 border border-cream-200 px-6 py-8 sm:px-10 text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-crimson-700 mb-4">
              Hendrina Alliance Church Vision
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-base sm:text-xl font-bold text-alliance-600">
              <span className="px-4 py-1.5 rounded-full bg-alliance-600 text-white text-sm sm:text-base font-semibold">
                Follow Jesus
              </span>
              <span className="text-slate-300">•</span>
              <span>Find Freedom</span>
              <span className="text-slate-300">•</span>
              <span>Discover Purpose</span>
              <span className="text-slate-300">•</span>
              <span className="px-4 py-1.5 rounded-full bg-crimson-700 text-white text-sm sm:text-base font-semibold">
                Make a Difference
              </span>
              <span className="text-slate-500 font-medium text-sm sm:text-base">
                and <strong className="text-alliance-700">Share</strong> the same
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Upcoming Events (Matches Old Site 3-Card Date Block Grid) */}
      <section className="py-20 bg-cream-50 border-y border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 tracking-tight">
              Upcoming Events
            </h2>
            <p className="text-slate-600 text-base mt-2">
              Join us for fellowship, outreach, and worship throughout the month.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-10">
            {upcomingEvents.map(ev => (
              <div
                key={ev.id}
                onClick={() => onNavigate('events')}
                className="bg-white rounded-2xl p-6 border border-slate-200/70 shadow-soft hover:shadow-card transition-all cursor-pointer flex gap-5 group"
              >
                <div className="w-16 h-20 rounded-xl bg-alliance-600 text-white flex flex-col items-center justify-center flex-shrink-0 shadow-sm">
                  <span className="text-2xl font-bold leading-none">{ev.day || '01'}</span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider mt-1 text-alliance-100">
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
            ))}
          </div>

          <div className="text-center">
            <button
              type="button"
              onClick={() => onNavigate('events')}
              className="px-7 py-3 rounded-xl bg-white border border-alliance-600 text-alliance-600 hover:bg-alliance-600 hover:text-white font-semibold text-sm transition-all"
            >
              View All Events
            </button>
          </div>
        </div>
      </section>

      {/* 5. Featured Sermon & Next Steps (Preserves modern interactive features cleanly) */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-cream-50 border border-cream-200 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center shadow-soft">
            <div className="lg:col-span-6 relative group cursor-pointer" onClick={() => onNavigate('sermons')}>
              <img
                src={featuredSermon.thumbnail}
                alt={featuredSermon.title}
                className="w-full h-[280px] sm:h-[340px] object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-alliance-950/35 group-hover:bg-alliance-950/25 transition-colors flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-white text-alliance-700 flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <Play className="w-7 h-7 ml-1 fill-alliance-700" />
                </div>
              </div>
            </div>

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
              <p className="text-slate-600 text-sm leading-relaxed">
                {featuredSermon.summary}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('sermons')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-alliance-600 hover:bg-alliance-700 text-white font-semibold text-sm shadow-sm transition-all"
                >
                  <Play className="w-4 h-4" />
                  <span>
                    {featureFlags.enableFillInTheBlankNotes
                      ? 'Watch & Fill Sermon Notes'
                      : 'Watch Latest Sermon'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Subtle Next Steps Quick Bar */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="p-5 rounded-xl bg-white border border-slate-200 hover:border-alliance-300 hover:bg-alliance-50/40 transition-all text-left flex items-center gap-3.5 group"
            >
              <div className="w-10 h-10 rounded-lg bg-alliance-50 text-alliance-600 flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-alliance-900 text-sm group-hover:text-alliance-600">Connect</p>
                <p className="text-xs text-slate-500">Join a service or group</p>
              </div>
            </button>

            <button
              type="button"
              onClick={openPrayer}
              className="p-5 rounded-xl bg-white border border-slate-200 hover:border-alliance-300 hover:bg-alliance-50/40 transition-all text-left flex items-center gap-3.5 group"
            >
              <div className="w-10 h-10 rounded-lg bg-alliance-50 text-alliance-600 flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-alliance-900 text-sm group-hover:text-alliance-600">Pray</p>
                <p className="text-xs text-slate-500">Share a prayer request</p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="p-5 rounded-xl bg-white border border-slate-200 hover:border-alliance-300 hover:bg-alliance-50/40 transition-all text-left flex items-center gap-3.5 group"
            >
              <div className="w-10 h-10 rounded-lg bg-alliance-50 text-alliance-600 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <p className="font-bold text-alliance-900 text-sm group-hover:text-alliance-600">Contact</p>
                <p className="text-xs text-slate-500">Reach our church office</p>
              </div>
            </button>

            {featureFlags.enableOnlineGiving && (
              <button
                type="button"
                onClick={openGive}
                className="p-5 rounded-xl bg-white border border-slate-200 hover:border-crimson-200 hover:bg-crimson-50/40 transition-all text-left flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-lg bg-crimson-50 text-crimson-700 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-alliance-900 text-sm group-hover:text-crimson-700">Give</p>
                  <p className="text-xs text-slate-500">Tithes &amp; offerings</p>
                </div>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 6. Call to Action Band (Matches Old Site) */}
      <section className="py-20 bg-alliance-poly text-white text-center relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5 relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight drop-shadow-sm">
            Ready to Join Our Community?
          </h2>
          <p className="text-white/90 text-base sm:text-lg leading-relaxed">
            We'd love to welcome you to our church family. Come as you are and discover the love of Christ in our community.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={openPlanVisit}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white text-alliance-800 hover:bg-alliance-50 font-semibold text-sm shadow-md transition-all"
            >
              Plan Your Visit
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/75 font-semibold text-sm backdrop-blur-xs transition-all"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
