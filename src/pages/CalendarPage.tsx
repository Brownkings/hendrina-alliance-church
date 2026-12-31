import React, { useState } from 'react';
import {
  Clock,
  MapPin,
  ChevronDown,
  Check,
  CalendarPlus,
  Download,
  CheckCircle
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { ChurchEvent } from '../types';
import { RevealCard } from '../components/ui/RevealCard';
import { SplitButton } from '../components/ui/SplitButton';
import { ViewfinderFrame } from '../components/ui/ViewfinderFrame';
import { DrawnInput } from '../components/ui/FormFields';
import { DirectionalButton } from '../components/ui/DirectionalButton';
import { OptimizedImage } from '../components/ui/OptimizedImage';
import { RubberBandStrip } from '../components/ui/RubberBandStrip';
import { ExpandableSurface } from '../components/ui/ExpandableSurface';
import { BlurIconSwap } from '../components/ui/BlurIconSwap';
import { SuccessPulse } from '../components/ui/SuccessPulse';
import { useInteractionFrequency } from '../hooks/useInteractionFrequency';

interface CalendarPageProps {
  onPlanVisit: () => void;
}

export const CalendarPage: React.FC<CalendarPageProps> = () => {
  const {
    events,
    regularPrograms,
    annualEvents,
    rsvpEvent,
    featureFlags,
    getImageBySlot
  } = useChurch();

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openEventId, setOpenEventId] = useState<string | null>(events[0]?.id || null);
  const [rsvpedEvents, setRsvpedEvents] = useState<Record<string, boolean>>({});
  const [newsletter, setNewsletter] = useState({ name: '', email: '' });
  const [newsletterSent, setNewsletterSent] = useState(false);
  const eventFreq = useInteractionFrequency('calendar-events');

  const categories = ['All', 'Outreach', 'Youth', 'Prayer & Intercession', 'Family'];

  const filteredEvents = events.filter(e =>
    selectedCategory === 'All' ? true : e.category === selectedCategory
  );

  const handleRSVP = (eventId: string) => {
    if (rsvpedEvents[eventId]) return;
    rsvpEvent(eventId);
    setRsvpedEvents(prev => ({ ...prev, [eventId]: true }));
  };

  const handleDownloadICS = (event: ChurchEvent) => {
    const icsContent = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Hendrina Alliance Church//EN
BEGIN:VEVENT
SUMMARY:${event.title}
DESCRIPTION:${event.summary}
LOCATION:${event.location}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', `${event.title.replace(/\s+/g, '_')}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-alliance-poly text-white py-16 sm:py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            Events &amp; Activities
          </h1>
          <p className="text-alliance-100 text-lg font-normal">
            Join us for fellowship, growth, and service opportunities throughout the year
          </p>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream-50 border-b border-cream-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <h2 className="text-3xl font-bold text-alliance-900">Upcoming Events</h2>

            {/* Color on Select Category Chips + Rubber Band Past the Edge */}
            <RubberBandStrip innerClassName="flex items-center gap-1.5 py-0.5">
              {categories.map(cat => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={selectedCategory === cat}
                  onClick={() => {
                    eventFreq.record();
                    setSelectedCategory(cat);
                  }}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 whitespace-nowrap active:scale-95 ${
                    selectedCategory === cat
                      ? 'bg-[#b91c1c] text-white shadow-sm scale-[1.03]'
                      : 'bg-white border border-slate-200 text-slate-600 hover:border-alliance-300 hover:text-alliance-700'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </RubberBandStrip>
          </div>

          <div className="space-y-4">
            {filteredEvents.map((ev, idx) => {
              const isOpen = openEventId === ev.id;
              const hasRSVPed = rsvpedEvents[ev.id];

              return (
                <RevealCard key={ev.id} delayMs={idx * 70}>
                  <div
                    className={`bg-white rounded-2xl border transition-all shadow-soft ${
                      isOpen ? 'border-alliance-400 shadow-card' : 'border-slate-200/80'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => {
                        eventFreq.record();
                        setOpenEventId(isOpen ? null : ev.id);
                      }}
                      className="w-full p-6 text-left flex flex-col sm:flex-row sm:items-center gap-5"
                    >
                      <div
                        className={`w-20 h-24 rounded-xl text-white flex flex-col items-center justify-center flex-shrink-0 ${
                          idx === 0 && selectedCategory === 'All' ? 'bg-[#b91c1c]' : 'bg-alliance-600'
                        }`}
                      >
                        <span className="text-2xl font-bold leading-none">{ev.day || '05'}</span>
                        <span className="text-xs font-semibold uppercase tracking-wider mt-1 text-white/90">
                          {ev.month || 'JUL'}
                        </span>
                        <span className="text-[10px] text-white/75 mt-0.5">{ev.year || '2026'}</span>
                      </div>

                      <div className="flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-xl font-bold text-alliance-900">{ev.title}</h3>
                          {idx === 0 && selectedCategory === 'All' && (
                            <span className="px-2 py-0.5 rounded-full bg-crimson-50 text-crimson-700 text-[10px] font-bold uppercase">
                              Next Up
                            </span>
                          )}
                        </div>
                        <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-slate-500">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-alliance-600" />
                            {ev.time}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-crimson-600" />
                            {ev.location}
                          </span>
                        </div>
                        <p className="text-slate-600 text-sm">{ev.summary}</p>
                      </div>

                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <ChevronDown
                          style={{ transitionDuration: `${eventFreq.durationMs(220)}ms` }}
                          className={`w-5 h-5 text-alliance-600 transition-transform ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </div>
                    </button>

                    <ExpandableSurface open={isOpen} motionScale={eventFreq.scale}>
                      <div className="px-6 pb-6 pt-4 border-t border-slate-100 space-y-5">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                          <ViewfinderFrame label="EVENT DETAILS" className="md:col-span-5 rounded-xl h-44 bg-slate-100">
                            <OptimizedImage
                              src={ev.image}
                              alt={ev.title}
                              sizes="(max-width: 768px) 100vw, 40vw"
                              className={`w-full h-full object-cover ${
                                ev.image.includes('sack-race')
                                  ? 'object-[50%_68%]'
                                  : ev.image.includes('health-outreach')
                                  ? 'object-[50%_22%]'
                                  : 'object-[50%_32%]'
                              }`}
                            />
                          </ViewfinderFrame>
                          <div className="md:col-span-7 space-y-3">
                            <p className="text-slate-700 text-sm leading-relaxed">{ev.fullDetails}</p>
                            <p className="text-xs text-slate-500">
                              <strong className="text-alliance-900">Led by:</strong> {ev.speakerOrLeader}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                          {featureFlags.enableEventRSVP ? (
                            <SuccessPulse active={Boolean(hasRSVPed)} tone="emerald" rounded="lg">
                              <SplitButton
                                variant={hasRSVPed ? 'alliance' : 'crimson'}
                                size="sm"
                                ariaLabel="More event actions"
                                label={
                                  <>
                                    <BlurIconSwap
                                      active={Boolean(hasRSVPed)}
                                      motionScale={eventFreq.scale}
                                      idleIcon={<CalendarPlus className="w-3.5 h-3.5" />}
                                      activeIcon={<Check className="w-3.5 h-3.5" />}
                                      className="w-3.5 h-3.5"
                                    />
                                    <span>{hasRSVPed ? 'Registered' : 'Register Free'}</span>
                                  </>
                                }
                                onPrimaryClick={() => handleRSVP(ev.id)}
                                items={[
                                  {
                                    label: 'Add to Calendar (.ics)',
                                    description: 'Google Calendar, Apple, Outlook',
                                    icon: <Download className="w-4 h-4" />,
                                    onClick: () => handleDownloadICS(ev)
                                  }
                                ]}
                              />
                            </SuccessPulse>
                          ) : (
                            <DirectionalButton
                              variant="outline-alliance"
                              size="sm"
                              onClick={() => handleDownloadICS(ev)}
                            >
                              <Download className="w-3.5 h-3.5" />
                              <span>Add to Calendar (.ics)</span>
                            </DirectionalButton>
                          )}
                          <span
                            className={`text-xs font-semibold transition-colors ${
                              hasRSVPed ? 'text-emerald-700' : 'text-slate-500'
                            }`}
                          >
                            {ev.rsvpCount} registered
                          </span>
                        </div>
                      </div>
                    </ExpandableSurface>
                  </div>
                </RevealCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Regular Programs */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 text-center mb-12">
            Regular Programs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 focus-stage">
            {regularPrograms.map((prog, idx) => (
              <RevealCard key={prog.id} delayMs={idx * 55} className="focus-stage-item">
                <div className="h-full rounded-2xl p-6 bg-cream-50 border border-cream-200 flex flex-col justify-between space-y-4 hover:border-alliance-300 transition-colors">
                  <div>
                    <h3 className="text-xl font-bold text-alliance-900">{prog.title}</h3>
                    <p className="text-xs font-semibold text-crimson-700 mt-1">{prog.schedule}</p>
                    <p className="text-slate-600 text-sm leading-relaxed mt-3">{prog.description}</p>
                  </div>
                  <div className="pt-3 border-t border-cream-200 flex flex-wrap justify-between gap-2 text-xs text-slate-600 font-medium">
                    <span>Location: {prog.location}</span>
                    <span>{prog.extra}</span>
                  </div>
                </div>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* Annual Events */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream-50 border-y border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 text-center mb-12">
            Annual Events
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 focus-stage">
            {annualEvents.map((ev, idx) => (
              <RevealCard key={ev.id} delayMs={idx * 60} className="focus-stage-item">
                <div className="h-full bg-white rounded-2xl overflow-hidden border border-slate-200/70 shadow-soft hover:shadow-card transition-all flex flex-col">
                  <ViewfinderFrame label="ANNUAL EVENT" className="h-44">
                    {(() => {
                      const annualImg = getImageBySlot(ev.imageSlot, ev.fallbackImage);
                      const focalClass = annualImg.includes('sack-race')
                        ? 'object-[50%_68%]'
                        : annualImg.includes('ladies-celebration')
                        ? 'object-[50%_45%]'
                        : annualImg.includes('kids-ministry')
                        ? 'object-[50%_45%]'
                        : 'object-center';
                      return (
                        <OptimizedImage
                          src={annualImg}
                          alt={ev.title}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                          className={`w-full h-full object-cover ${focalClass} group-hover:scale-105 transition-transform duration-500`}
                        />
                      );
                    })()}
                  </ViewfinderFrame>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="text-lg font-bold text-alliance-900 mb-2">{ev.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">
                      {ev.description}
                    </p>
                    <span className="text-xs font-semibold text-alliance-600">{ev.timing}</span>
                  </div>
                </div>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* Stay Connected / Newsletter Signup */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <RevealCard className="lg:col-span-6 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900">Stay Connected</h2>
              <p className="text-slate-600 text-base leading-relaxed max-w-[55ch]">
                Never miss an event or important announcement. Sign up for our newsletter to receive updates about upcoming events, special services, and church news.
              </p>
              <ul className="space-y-2 text-sm text-slate-700 pt-2">
                {[
                  'Weekly event updates',
                  'Special service announcements',
                  'Community outreach opportunities',
                  'Prayer requests and testimonies'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-alliance-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </RevealCard>

            <RevealCard delayMs={120} className="lg:col-span-6">
              <div className="bg-cream-50 rounded-2xl p-8 border border-cream-200">
                <h3 className="text-xl font-bold text-alliance-900 mb-5">Newsletter Signup</h3>
                {newsletterSent ? (
                  <div className="text-center py-6 space-y-2">
                    <SuccessPulse active={newsletterSent} tone="emerald" rounded="full">
                      <div className="w-14 h-14 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                        <CheckCircle className="w-8 h-8 text-emerald-600" />
                      </div>
                    </SuccessPulse>
                    <p className="font-bold text-alliance-900 pt-1">You're Subscribed!</p>
                    <p className="text-sm text-slate-600">
                      Thank you, {newsletter.name}. We'll keep you updated with church news.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={e => {
                      e.preventDefault();
                      setNewsletterSent(true);
                    }}
                    className="space-y-4"
                  >
                    <DrawnInput
                      id="newsletter-name"
                      label="Full Name *"
                      type="text"
                      required
                      placeholder="Your name"
                      value={newsletter.name}
                      onChange={e => setNewsletter({ ...newsletter, name: e.target.value })}
                    />
                    <DrawnInput
                      id="newsletter-email"
                      label="Email Address *"
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={newsletter.email}
                      onChange={e => setNewsletter({ ...newsletter, email: e.target.value })}
                    />
                    <DirectionalButton type="submit" variant="alliance" size="md" className="w-full">
                      Subscribe
                    </DirectionalButton>
                  </form>
                )}
              </div>
            </RevealCard>
          </div>
        </div>
      </section>
    </div>
  );
};
