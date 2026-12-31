import React, { useState, useEffect } from 'react';
import {
  Clock,
  Music,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  Calendar,
  MapPin,
  Printer,
  Check,
  Sparkles
} from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { CHURCH_CONTACT } from '../../data/initialData';
import { SelectableCard } from '../ui/SelectableCard';
import { DrawnInput, ResizingTextarea } from '../ui/FormFields';
import { DirectionalButton } from '../ui/DirectionalButton';
import { SplitButton } from '../ui/SplitButton';
import { SpinningStamp } from '../ui/SpinningStamp';
import { SwellingRing } from '../ui/SwellingRing';
import { ChurchLogo } from './ChurchLogo';
import { SuccessPulse } from '../ui/SuccessPulse';

export interface RoadToTicketFlowProps {
  initialService?: string;
  notchBgClass?: string;
  onDone?: () => void;
}

const SERVICE_OPTIONS = [
  {
    id: '9am',
    title: 'Sunday 9:00 AM',
    subtitle: 'Morning Worship',
    description: 'Traditional hymns, biblical teaching & kids church',
    badge: 'Most Popular',
    icon: <Clock className="w-5 h-5" />
  },
  {
    id: '11am',
    title: 'Sunday 11:00 AM',
    subtitle: 'Contemporary Worship',
    description: 'Live worship team, youth & kids, coffee fellowship after',
    icon: <Music className="w-5 h-5" />
  },
  {
    id: 'wednesday',
    title: 'Wednesday 7:00 PM',
    subtitle: 'Midweek Bible Study',
    description: 'In-depth Scripture study, prayer & small groups',
    icon: <BookOpen className="w-5 h-5" />
  }
];

const KIDS_OPTIONS = ['None', '1', '2', '3+'];

export const RoadToTicketFlow: React.FC<RoadToTicketFlowProps> = ({
  initialService = '9am',
  notchBgClass = 'bg-white',
  onDone
}) => {
  const { featureFlags, getImageBySlot, submitContactMessage } = useChurch();
  const logoUrl = getImageBySlot('Church Logo', '/images/tacsa-logo.png');

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedServiceId, setSelectedServiceId] = useState(initialService);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [kids, setKids] = useState('None');
  const [questions, setQuestions] = useState('');

  useEffect(() => {
    setSelectedServiceId(initialService || '9am');
  }, [initialService]);

  const serviceObj = SERVICE_OPTIONS.find(s => s.id === selectedServiceId) || SERVICE_OPTIONS[0];
  const progressWidth = step === 1 ? '33%' : step === 2 ? '66%' : '100%';
  const passCode = `HAC-${(name.trim().slice(0, 3) || 'GST').toUpperCase()}-${String(
    new Date().getDate()
  ).padStart(2, '0')}26`;

  const handleDownloadICS = () => {
    const ics = `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Hendrina Alliance Church//EN
BEGIN:VEVENT
SUMMARY:Visit Hendrina Alliance Church (${serviceObj.title})
DESCRIPTION:${serviceObj.subtitle} - ${serviceObj.description}. Guest: ${name || 'Welcome Friend'}.
LOCATION:${CHURCH_CONTACT.street}, ${CHURCH_CONTACT.area}
STATUS:CONFIRMED
END:VEVENT
END:VCALENDAR`;
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'Hendrina_Alliance_Welcome_Pass.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleReset = () => {
    setStep(1);
    setName('');
    setEmail('');
    setKids('None');
    setQuestions('');
  };

  return (
    <div className="space-y-6">
      {/* Connected Stepper Road (Uniform Connectedness + Goal-Gradient + Parkinson's Law) */}
      <div>
        <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 mb-3">
          <span>{step === 3 ? 'Your Welcome Pass is ready' : '3 quick steps • Takes ~30 seconds'}</span>
          <span className="text-alliance-700 font-bold">Step {step} of 3</span>
        </div>

        <div className="relative">
          {/* Background track */}
          <div className="h-1 bg-slate-200 rounded-full w-full absolute top-4 left-0 right-0" />
          {/* Active progress fill */}
          <div
            style={{ width: progressWidth }}
            className="h-1 bg-gradient-to-r from-alliance-600 to-[#b91c1c] rounded-full absolute top-4 left-0 transition-all duration-500 ease-out"
          />

          <div className="relative flex justify-between">
            {[
              { id: 1, label: 'Pick Service' },
              { id: 2, label: 'Your Details' },
              { id: 3, label: 'Welcome Pass' }
            ].map(stop => {
              const isActive = step === stop.id;
              const isDone = step > stop.id;
              return (
                <button
                  key={stop.id}
                  type="button"
                  disabled={stop.id > step && step < 3}
                  onClick={() => {
                    if (stop.id < step) setStep(stop.id as 1 | 2 | 3);
                  }}
                  className="flex flex-col items-center gap-1.5 bg-transparent focus:outline-none disabled:cursor-default"
                >
                  {isActive ? (
                    <SwellingRing color={stop.id === 3 ? 'crimson' : 'alliance'} mode="always" rounded="full">
                      <span
                        className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center shadow-sm ${
                          stop.id === 3
                            ? 'bg-[#b91c1c] text-white'
                            : 'bg-alliance-600 text-white'
                        }`}
                      >
                        {stop.id === 3 ? <Sparkles className="w-4 h-4" /> : stop.id}
                      </span>
                    </SwellingRing>
                  ) : (
                    <span
                      className={`w-8 h-8 rounded-full text-xs font-bold flex items-center justify-center border-2 transition-colors ${
                        isDone
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-white border-slate-300 text-slate-400'
                      }`}
                    >
                      {isDone ? <Check className="w-4 h-4 stroke-[3]" /> : stop.id}
                    </span>
                  )}
                  <span
                    className={`text-[11px] font-semibold ${
                      isActive ? 'text-alliance-900' : isDone ? 'text-emerald-700' : 'text-slate-400'
                    }`}
                  >
                    {stop.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* STEP 1: Pick Service (Default Effect + Color on Select) */}
      {step === 1 && (
        <div className="space-y-3 animate-in fade-in duration-200">
          {SERVICE_OPTIONS.map(opt => (
            <SelectableCard
              key={opt.id}
              selected={selectedServiceId === opt.id}
              onSelect={() => setSelectedServiceId(opt.id)}
              title={opt.title}
              subtitle={opt.subtitle}
              description={opt.description}
              badge={opt.badge}
              icon={opt.icon}
              accent={opt.id === '11am' ? 'crimson' : 'alliance'}
            />
          ))}

          <div className="pt-3 flex justify-end">
            <DirectionalButton variant="crimson" size="md" onClick={() => setStep(2)}>
              <span>Continue to Your Details</span>
              <ArrowRight className="w-4 h-4" />
            </DirectionalButton>
          </div>
        </div>
      )}

      {/* STEP 2: Minimal Details (Occam's Razor + Drawn Focus Line + Resizing Field) */}
      {step === 2 && (
        <form
          onSubmit={e => {
            e.preventDefault();
            const parts = name.trim().split(/\s+/);
            const firstName = parts[0] || 'Guest';
            const lastName = parts.slice(1).join(' ');
            submitContactMessage({
              firstName,
              lastName,
              email: email.trim(),
              subject: 'visit',
              message: [
                `Welcome Pass: ${passCode}`,
                `Service: ${serviceObj.title} (${serviceObj.subtitle})`,
                `Kids: ${kids}`,
                questions.trim() ? `Questions: ${questions.trim()}` : ''
              ]
                .filter(Boolean)
                .join(' | '),
              newsletter: false
            });
            setStep(3);
          }}
          className="space-y-4 animate-in fade-in duration-200"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <DrawnInput
              id="rtt-name"
              label="Full Name *"
              type="text"
              required
              placeholder="Your name"
              value={name}
              onChange={e => setName(e.target.value)}
            />
            <DrawnInput
              id="rtt-email"
              label="Email Address *"
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-2">
              Bringing children? (Optional)
            </span>
            <div className="grid grid-cols-4 gap-2">
              {KIDS_OPTIONS.map(opt => (
                <button
                  key={opt}
                  type="button"
                  aria-pressed={kids === opt}
                  onClick={() => setKids(opt)}
                  className={`py-2 rounded-xl text-xs font-semibold border transition-all ${
                    kids === opt
                      ? 'bg-alliance-600 border-alliance-600 text-white shadow-sm'
                      : 'bg-cream-50 border-cream-200 text-slate-700 hover:border-alliance-300'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            {featureFlags.enableKidsCheckinHighlight && (
              <p className="mt-2 px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-medium flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0" />
                <span>
                  Secure Kids Check-In &amp; vetted teachers available during every Sunday service.
                </span>
              </p>
            )}
          </div>

          <ResizingTextarea
            id="rtt-questions"
            label="Questions or prayer needs? (Optional)"
            minRows={2}
            placeholder="Let our welcome team know anything helpful..."
            value={questions}
            onChange={e => setQuestions(e.target.value)}
          />

          <div className="pt-3 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-alliance-700 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>

            <DirectionalButton type="submit" variant="crimson" size="md">
              <span>Generate Welcome Pass</span>
              <ArrowRight className="w-4 h-4" />
            </DirectionalButton>
          </div>
        </form>
      )}

      {/* STEP 3: Peak-End Perforated Digital Sunday Welcome Pass */}
      {step === 3 && (
        <div className="space-y-5 animate-in fade-in zoom-in-95 duration-300">
          <div className="relative rounded-2xl overflow-visible shadow-card border border-slate-200 bg-white">
            {/* Top Geometric Ticket Header */}
            <div className="bg-alliance-poly text-white p-5 sm:p-6 rounded-t-2xl flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-white p-1.5 flex items-center justify-center flex-shrink-0">
                  <ChurchLogo
                    src={logoUrl}
                    alt="TACSA Logo"
                    className="w-full h-full object-contain block"
                  />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-alliance-200">
                    VIP Welcome Pass
                  </p>
                  <h4 className="text-lg font-bold leading-tight">Hendrina Alliance Church</h4>
                </div>
              </div>

              <SuccessPulse active={step === 3} tone="emerald" rounded="lg" className="flex-shrink-0">
                <span className="px-2.5 py-1 rounded-lg bg-white/15 backdrop-blur-sm text-[11px] font-mono font-bold tracking-wider whitespace-nowrap">
                  {passCode}
                </span>
              </SuccessPulse>
            </div>

            {/* Perforated Tear Line with Semicircular Notches */}
            <div className="relative h-6 flex items-center">
              <div className={`ticket-notch-left ${notchBgClass} border-r border-slate-200`} />
              <div className="w-full border-t-2 border-dashed border-slate-200 mx-4" />
              <div className={`ticket-notch-right ${notchBgClass} border-l border-slate-200`} />
            </div>

            {/* Ticket Body + Spinning Stamp */}
            <div className="px-6 pb-6 pt-1 relative">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm pr-0 sm:pr-24">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Guest Name
                  </p>
                  <p className="font-bold text-alliance-900 text-base">{name || 'Honoured Guest'}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Selected Service
                  </p>
                  <p className="font-bold text-[#b91c1c] text-base">{serviceObj.title}</p>
                  <p className="text-xs text-slate-500">{serviceObj.subtitle}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Location
                  </p>
                  <p className="text-slate-700 font-medium text-xs leading-snug">
                    {CHURCH_CONTACT.street}, {CHURCH_CONTACT.area}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Children's Church
                  </p>
                  <p className="text-slate-700 font-medium text-xs">
                    {kids === 'None' ? 'No children checked in' : `${kids} child(ren) — welcome tags ready!`}
                  </p>
                </div>
              </div>

              <div className="hidden sm:block absolute right-5 bottom-4">
                <SpinningStamp
                  size="sm"
                  tone="cream"
                  text="WELCOME HOME • YOU BELONG • "
                />
              </div>

              <div className="sm:hidden flex justify-center pt-4">
                <SpinningStamp
                  size="sm"
                  tone="cream"
                  text="WELCOME HOME • YOU BELONG • "
                />
              </div>

              <p className="mt-4 pt-3 border-t border-slate-100 text-xs italic text-slate-500 max-w-md">
                "The Lord bless you and keep you; the Lord make His face shine on you." — Numbers 6:24-25
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <SplitButton
              variant="alliance"
              size="sm"
              ariaLabel="More welcome pass actions"
              label={
                <>
                  <Calendar className="w-4 h-4" />
                  <span>Add to Calendar (.ics)</span>
                </>
              }
              onPrimaryClick={handleDownloadICS}
              items={[
                {
                  label: 'Get Directions',
                  description: 'Open in Google Maps',
                  icon: <MapPin className="w-4 h-4" />,
                  onClick: () =>
                    window.open(
                      'https://maps.google.com/?q=438+Ackermans+Street+KwaZamokuhle+Hendrina',
                      '_blank',
                      'noopener,noreferrer'
                    )
                },
                {
                  label: 'Print Welcome Pass',
                  description: 'Save PDF or hard copy',
                  icon: <Printer className="w-4 h-4" />,
                  onClick: () => window.print()
                }
              ]}
            />

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="text-xs font-semibold text-slate-500 hover:text-alliance-700"
              >
                Plan another
              </button>
              {onDone && (
                <DirectionalButton variant="outline-alliance" size="sm" onClick={onDone}>
                  Done
                </DirectionalButton>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
