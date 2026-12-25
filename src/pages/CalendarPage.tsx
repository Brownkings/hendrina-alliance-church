import React, { useState } from 'react';
import {
  Clock,
  MapPin,
  ChevronDown,
  Check,
  Download,
  CheckCircle
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { ChurchEvent } from '../types';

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

  const categories = ['All', 'Outreach', 'Youth', 'Prayer & Intercession', 'Family'];

  const filteredEvents = events.filter(e =>
    selectedCategory === 'All' ? true : e.category === selectedCategory
  );

  const handleRSVP = (e: React.MouseEvent, eventId: string) => {
    e.stopPropagation();
    rsvpEvent(eventId);
    setRsvpedEvents(prev => ({ ...prev, [eventId]: true }));
  };

  const handleDownloadICS = (e: React.MouseEvent, event: ChurchEvent) => {
    e.stopPropagation();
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
      <section className="py-20 bg-cream-50 border-b border-cream-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <h2 className="text-3xl font-bold text-alliance-900">Upcoming Events</h2>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {categories.map(cat => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-alliance-600 text-white shadow-sm'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-alliance-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredEvents.map(ev => {
              const isOpen = openEventId === ev.id;
              const hasRSVPed = rsvpedEvents[ev.id];

              return (
                <div
                  key={ev.id}
                  className={`bg-white rounded-2xl border transition-all overflow-hidden shadow-soft ${
                    isOpen ? 'border-alliance-400 shadow-card' : 'border-slate-200/80'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenEventId(isOpen ? null : ev.id)}
                    className="w-full p-6 text-left flex flex-col sm:flex-row sm:items-center gap-5"
                  >
                    <div className="w-20 h-24 rounded-xl bg-alliance-600 text-white flex flex-col items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold leading-none">{ev.day || '05'}</span>
                      <span className="text-xs font-semibold uppercase tracking-wider mt-1 text-alliance-100">
                        {ev.month || 'JUL'}
                      </span>
                      <span className="text-[10px] text-alliance-200 mt-0.5">{ev.year || '2026'}</span>
                    </div>

                    <div className="flex-1 space-y-1.5">
                      <h3 className="text-xl font-bold text-alliance-900">{ev.title}</h3>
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
                        className={`w-5 h-5 text-alliance-600 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-4 border-t border-slate-100 space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                        <div className="md:col-span-5 rounded-xl overflow-hidden h-44 bg-slate-100">
                          <img src={ev.image} alt={ev.title} className="w-full h-full object-cover" />
                        </div>
                        <div className="md:col-span-7 space-y-3">
                          <p className="text-slate-700 text-sm leading-relaxed">{ev.fullDetails}</p>
                          <p className="text-xs text-slate-500">
                            <strong className="text-alliance-900">Led by:</strong> {ev.speakerOrLeader}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                        <div className="flex flex-wrap items-center gap-2.5">
                          {featureFlags.enableEventRSVP && (
                            <button
                              type="button"
                              onClick={e => handleRSVP(e, ev.id)}
                              disabled={hasRSVPed}
                              className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                                hasRSVPed
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-alliance-600 hover:bg-alliance-700 text-white'
                              }`}
                            >
                              {hasRSVPed && <Check className="w-3.5 h-3.5" />}
                              <span>{hasRSVPed ? 'Registered' : 'Register'}</span>
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={e => handleDownloadICS(e, ev)}
                            className="px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5"
                          >
                            <Download className="w-3.5 h-3.5" />
                            <span>Add to Calendar (.ics)</span>
                          </button>
                        </div>
                        <span className="text-xs text-slate-500">{ev.rsvpCount} registered</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Regular Programs */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 text-center mb-12">
            Regular Programs
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {regularPrograms.map(prog => (
              <div
                key={prog.id}
                className="rounded-2xl p-6 bg-cream-50 border border-cream-200 flex flex-col justify-between space-y-4"
              >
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
            ))}
          </div>
        </div>
      </section>

      {/* Annual Events */}
      <section className="py-20 bg-cream-50 border-y border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 text-center mb-12">
            Annual Events
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {annualEvents.map(ev => (
              <div
                key={ev.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-200/70 shadow-soft hover:shadow-card transition-all flex flex-col"
              >
                <div className="h-44 overflow-hidden">
                  <img
                    src={getImageBySlot(ev.imageSlot, ev.fallbackImage)}
                    alt={ev.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-alliance-900 mb-2">{ev.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-4 flex-1">
                    {ev.description}
                  </p>
                  <span className="text-xs font-semibold text-alliance-600">{ev.timing}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stay Connected / Newsletter Signup */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900">Stay Connected</h2>
              <p className="text-slate-600 text-base leading-relaxed">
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
            </div>

            <div className="lg:col-span-6">
              <div className="bg-cream-50 rounded-2xl p-8 border border-cream-200">
                <h3 className="text-xl font-bold text-alliance-900 mb-5">Newsletter Signup</h3>
                {newsletterSent ? (
                  <div className="text-center py-6 space-y-2">
                    <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto" />
                    <p className="font-bold text-alliance-900">You're Subscribed!</p>
                    <p className="text-sm text-slate-600">
                      Thank you, {newsletter.name}. We'll keep you updated.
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
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={newsletter.name}
                        onChange={e => setNewsletter({ ...newsletter, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={newsletter.email}
                        onChange={e => setNewsletter({ ...newsletter, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3 rounded-xl bg-alliance-600 hover:bg-alliance-700 text-white font-semibold text-sm shadow-sm transition-colors"
                    >
                      Subscribe
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
