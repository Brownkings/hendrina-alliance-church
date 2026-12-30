import React, { useMemo, useState } from 'react';
import {
  Plus,
  Printer,
  Download,
  Trash2,
  Pencil,
  Save,
  X,
  SlidersHorizontal,
  Phone,
  Mail,
  MapPin,
  Landmark,
  CalendarDays
} from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { Calendar2027Event, Calendar2027Settings, CalendarScope } from '../../types';
import { MONTH_NAMES, MONTH_SHORT_NAMES } from '../../data/calendar2027Data';
import { CHURCH_CONTACT } from '../../data/initialData';
import { TacsaLogoSvg } from '../ui/TacsaLogoSvg';
import { DirectionalButton } from '../ui/DirectionalButton';
import { DrawnInput, DrawnSelect } from '../ui/FormFields';
import { ExpandableSurface } from '../ui/ExpandableSurface';
import { RubberBandStrip } from '../ui/RubberBandStrip';
import { assetUrl } from '../../utils/assetUrl';

const DAY_HEADERS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];

function getScopeColorHex(scope: CalendarScope): string {
  if (scope === 'national') return '#b91c1c';
  if (scope === 'district') return '#047857';
  return '#15438b';
}

function getScopeBadgeClasses(scope: CalendarScope): string {
  if (scope === 'national') return 'bg-crimson-50 text-[#b91c1c] border-crimson-200';
  if (scope === 'district') return 'bg-emerald-50 text-emerald-800 border-emerald-200';
  return 'bg-alliance-50 text-alliance-700 border-alliance-200';
}

function parseDaysExpression(rawLabel: string, month: number, year: number): number[] {
  const maxDay = new Date(year, month + 1, 0).getDate();
  const result = new Set<number>();
  const trimmed = rawLabel.trim();
  if (!trimmed) return [];

  for (const part of trimmed.split(',')) {
    const seg = part.trim();
    const rangeMatch = seg.match(/^(\d{1,2})\s*[-–]\s*(\d{1,2})$/);
    if (rangeMatch) {
      const start = Number(rangeMatch[1]);
      const end = Number(rangeMatch[2]);
      if (start >= 1 && start <= maxDay) {
        if (end >= start) {
          for (let d = start; d <= Math.min(end, maxDay); d++) result.add(d);
        } else {
          // Cross-month range e.g. 28 - 2: highlight start..endOfMonth
          for (let d = start; d <= maxDay; d++) result.add(d);
        }
      }
    } else if (/^\d{1,2}$/.test(seg)) {
      const d = Number(seg);
      if (d >= 1 && d <= maxDay) result.add(d);
    }
  }
  return Array.from(result).sort((a, b) => a - b);
}

interface CalendarGridCell {
  day: number;
  isOverflow?: boolean;
  label: string;
}

function buildMonthCells(year: number, month: number, overflowDays: number[]): CalendarGridCell[] {
  const firstDow = new Date(year, month, 1).getDay();
  const totalDays = new Date(year, month + 1, 0).getDate();
  const cells: (CalendarGridCell | null)[] = [];

  for (let i = 0; i < firstDow; i++) cells.push(null);
  for (let d = 1; d <= totalDays; d++) {
    cells.push({ day: d, label: String(d) });
  }
  const nextMonthNum = ((month + 1) % 12) + 1;
  for (const od of overflowDays) {
    if (cells.length % 7 !== 0) {
      cells.push({ day: od, isOverflow: true, label: `${od}/${nextMonthNum}` });
    }
  }
  while (cells.length % 7 !== 0) cells.push(null);
  return cells as CalendarGridCell[];
}

interface CalendarMonthSheetProps {
  month: number;
  events: Calendar2027Event[];
  settings: Calendar2027Settings;
  scopeFilter?: 'all' | CalendarScope;
  interactive?: boolean;
  onDayClick?: (day: number) => void;
  onEditEvent?: (event: Calendar2027Event) => void;
  onDeleteEvent?: (id: string) => void;
}

export const CalendarMonthSheet: React.FC<CalendarMonthSheetProps> = ({
  month,
  events,
  settings,
  scopeFilter = 'all',
  interactive = false,
  onDayClick,
  onEditEvent,
  onDeleteEvent
}) => {
  const monthEvents = useMemo(
    () =>
      events
        .filter(e => e.month === month)
        .filter(e => (scopeFilter === 'all' ? true : e.scope === scopeFilter)),
    [events, month, scopeFilter]
  );

  const nationalDistrictEvents = monthEvents.filter(
    e => e.scope === 'national' || e.scope === 'district'
  );
  const localEvents = monthEvents.filter(e => e.scope === 'local');

  const overflowDays = useMemo(() => {
    const s = new Set<number>();
    for (const e of monthEvents) {
      if (e.overflowNextDays) {
        for (const d of e.overflowNextDays) s.add(d);
      }
    }
    return Array.from(s).sort((a, b) => a - b);
  }, [monthEvents]);

  const cells = useMemo(
    () => buildMonthCells(settings.year, month, overflowDays),
    [settings.year, month, overflowDays]
  );
  const weeks = cells.length / 7;

  const getEventsForCell = (cell: CalendarGridCell | null): Calendar2027Event[] => {
    if (!cell) return [];
    if (cell.isOverflow) {
      return monthEvents.filter(e => e.overflowNextDays?.includes(cell.day));
    }
    return monthEvents.filter(e => e.days.includes(cell.day));
  };

  const extraNatDistLines = Math.max(0, 5 - nationalDistrictEvents.length);
  const extraLocalLines = Math.max(0, 7 - localEvents.length);

  return (
    <div
      style={{ WebkitPrintColorAdjust: 'exact', printColorAdjust: 'exact' }}
      className="bg-white rounded-xl border border-slate-200 shadow-soft overflow-hidden text-slate-900 print:rounded-none print:border-0 print:shadow-none"
    >
      {/* Decorative Geometric Top Banner */}
      <div className="bg-alliance-poly relative px-4 py-3.5 sm:px-5 sm:py-4 print:px-4 print:py-3 text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0f2559]/35 via-transparent to-[#7f1d1d]/30 pointer-events-none"
        />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Left: Emblem + Church Branding + Year Theme */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="bg-white rounded-xl p-1.5 shadow-md flex-shrink-0">
              <TacsaLogoSvg
                variant="blue"
                mode="static"
                className="h-12 sm:h-14 print:h-12 w-auto block"
              />
            </div>
            <div className="min-w-0">
              <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-white/85 leading-tight">
                The Alliance Church in South Africa • {settings.npoReg}
              </p>
              <h2 className="text-xl sm:text-2xl print:text-[22px] font-extrabold text-white leading-tight tracking-tight drop-shadow-sm">
                {settings.churchName}
              </h2>
              <p className="text-xs font-semibold text-amber-200 leading-tight mt-0.5">
                {settings.year} Theme: {settings.theme}
              </p>
            </div>
          </div>

          {/* Right: Year / Month + Theme & Side Note Callout */}
          <div className="flex items-end justify-between md:justify-end gap-4 flex-shrink-0">
            <div className="text-left md:text-right leading-none">
              <p className="text-xl sm:text-2xl font-extrabold text-white/55 tracking-wider">
                {settings.year}
              </p>
              <p className="text-2xl sm:text-3xl print:text-2xl font-serif italic font-bold text-white -mt-0.5 drop-shadow-sm">
                {MONTH_NAMES[month]}
              </p>
            </div>
            <div className="bg-white/15 backdrop-blur-sm border-l-2 border-white/85 rounded-r-lg px-3 py-1.5 text-left max-w-[235px]">
              <p className="text-xs sm:text-[13px] font-serif italic font-semibold text-white leading-snug">
                &lsquo;{settings.theme}&rsquo;
              </p>
              <p className="text-[9.5px] sm:text-[10px] font-extrabold uppercase tracking-wider text-white/90 mt-0.5">
                {settings.scripture}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-3 sm:p-4 lg:p-5 print:p-3 flex flex-col gap-2.5">
        {/* Main Body: Left Vertical Spine + 7-Col Grid + Right Events Sidebar */}
        <div className="flex flex-col xl:flex-row print:flex-row gap-3">
          {/* Calendar Grid Wrapper */}
          <div className="flex-1 min-w-0 flex gap-1.5">
            {/* Vertical Brand Spine + Geometric Accent Bar */}
            <div className="hidden sm:flex print:flex items-center justify-center gap-1 w-6 flex-shrink-0">
              <span aria-hidden="true" className="w-1 self-stretch rounded-full bg-alliance-poly" />
              <span
                style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
                className="text-[8px] font-bold uppercase tracking-[0.14em] text-[#15438b]/80 whitespace-nowrap"
              >
                {settings.scripture} • {settings.churchName}
              </span>
            </div>

            <div className="flex-1 min-w-0 overflow-x-auto">
              <table className="w-full min-w-[540px] print:min-w-0 border-collapse table-fixed border border-slate-300">
                <thead>
                  <tr className="bg-alliance-poly text-white">
                    {DAY_HEADERS.map(d => (
                      <th
                        key={d}
                        className="py-1.5 px-1 text-[9px] sm:text-[10px] font-extrabold tracking-wider text-white border border-white/25 text-center bg-transparent"
                      >
                        {d}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: weeks }).map((_, wIdx) => (
                    <tr key={wIdx}>
                      {cells.slice(wIdx * 7, wIdx * 7 + 7).map((cell, cIdx) => {
                        const cellEvents = getEventsForCell(cell);
                        const primaryEvent =
                          cellEvents.find(e => e.scope === 'national') ||
                          cellEvents.find(e => e.scope === 'district') ||
                          cellEvents[0];
                        const numColor = primaryEvent
                          ? getScopeColorHex(primaryEvent.scope)
                          : '#334155';

                        return (
                          <td
                            key={cIdx}
                            onClick={() => {
                              if (interactive && cell && !cell.isOverflow && onDayClick) {
                                onDayClick(cell.day);
                              }
                            }}
                            className={`align-top border border-slate-300 p-1 sm:p-1.5 h-16 sm:h-[72px] print:h-[68px] transition-colors ${
                              cell
                                ? interactive && !cell.isOverflow
                                  ? 'bg-white hover:bg-alliance-50/40 cursor-pointer'
                                  : 'bg-white'
                                : 'bg-slate-50/70'
                            }`}
                          >
                            {cell && (
                              <div className="h-full flex flex-col justify-between">
                                <div className="flex items-start justify-between gap-1">
                                  <span className="flex items-center gap-0.5 flex-wrap pt-0.5">
                                    {cellEvents.map(ev => (
                                      <span
                                        key={ev.id}
                                        title={ev.title}
                                        style={{ backgroundColor: getScopeColorHex(ev.scope) }}
                                        className="w-1.5 h-1.5 rounded-full inline-block"
                                      />
                                    ))}
                                  </span>
                                  <span
                                    style={{ color: numColor }}
                                    className={`${
                                      cellEvents.length > 0
                                        ? 'text-sm sm:text-base font-extrabold'
                                        : 'text-xs font-semibold'
                                    } leading-none`}
                                  >
                                    {cell.label}
                                  </span>
                                </div>

                                {cellEvents.length > 0 && (
                                  <div className="space-y-0.5 mt-0.5 overflow-hidden">
                                    {cellEvents.slice(0, 2).map(ev => (
                                      <p
                                        key={ev.id}
                                        style={{ color: getScopeColorHex(ev.scope) }}
                                        className="text-[7px] sm:text-[8px] print:text-[7.5px] font-bold uppercase leading-[1.15] truncate"
                                      >
                                        {ev.title}
                                      </p>
                                    ))}
                                    {cellEvents.length > 2 && (
                                      <p className="text-[7px] font-semibold text-slate-400 leading-none">
                                        +{cellEvents.length - 2} more
                                      </p>
                                    )}
                                  </div>
                                )}
                              </div>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Events Sidebar */}
          <div className="xl:w-64 print:w-56 flex-shrink-0 flex flex-col gap-3">
            {/* National & District Events */}
            <div>
              <div className="bg-crimson-50 border-l-4 border-[#b91c1c] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#b91c1c]">
                National &amp; District Events
              </div>
              <div className="divide-y divide-slate-200 border-b border-slate-200">
                {nationalDistrictEvents.map(ev => (
                  <div
                    key={ev.id}
                    className="py-1.5 px-1 flex items-start justify-between gap-1.5 group"
                  >
                    <p
                      style={{ color: getScopeColorHex(ev.scope) }}
                      className="text-[10px] font-extrabold uppercase leading-snug"
                    >
                      <span>{ev.dateLabel}</span>{' '}
                      <span className="font-bold">{ev.title}</span>
                    </p>
                    {interactive && (
                      <span className="flex items-center gap-0.5 flex-shrink-0 opacity-70 group-hover:opacity-100 no-print">
                        {onEditEvent && (
                          <button
                            type="button"
                            aria-label={`Edit ${ev.title}`}
                            onClick={() => onEditEvent(ev)}
                            className="p-0.5 rounded hover:bg-alliance-50 text-alliance-700"
                          >
                            <Pencil className="w-3 h-3" />
                          </button>
                        )}
                        {onDeleteEvent && (
                          <button
                            type="button"
                            aria-label={`Delete ${ev.title}`}
                            onClick={() => onDeleteEvent(ev.id)}
                            className="p-0.5 rounded hover:bg-crimson-50 text-crimson-600"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </span>
                    )}
                  </div>
                ))}
                {Array.from({ length: extraNatDistLines }).map((_, i) => (
                  <div key={`nd-empty-${i}`} className="h-5 print:h-4" />
                ))}
              </div>
            </div>

            {/* Local Hendrina Events */}
            <div>
              <div className="bg-[#e8edf5] border-l-4 border-[#15438b] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#15438b]">
                Local Hendrina Events
              </div>
              <div className="divide-y divide-slate-200 border-b border-slate-200">
                {localEvents.map(ev => (
                  <div
                    key={ev.id}
                    className="py-1.5 px-1 flex items-start justify-between gap-1.5 group"
                  >
                    <p className="text-[10px] font-extrabold uppercase leading-snug text-[#15438b]">
                      <span>{ev.dateLabel}</span>{' '}
                      <span className="font-bold">{ev.title}</span>
                    </p>
                    {interactive && (
                      <span className="flex items-center gap-0.5 flex-shrink-0 opacity-70 group-hover:opacity-100 no-print">
                        {onEditEvent && (
                          <button
                            type="button"
                            aria-label={`Edit ${ev.title}`}
                            onClick={() => onEditEvent(ev)}
                            className="p-0.5 rounded hover:bg-alliance-50 text-[#15438b]"
                          >
                            <Pencil className="w-3 h-3" />
                          </button>
                        )}
                        {onDeleteEvent && (
                          <button
                            type="button"
                            aria-label={`Delete ${ev.title}`}
                            onClick={() => onDeleteEvent(ev.id)}
                            className="p-0.5 rounded hover:bg-crimson-50 text-crimson-600"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        )}
                      </span>
                    )}
                  </div>
                ))}
                {Array.from({ length: extraLocalLines }).map((_, i) => (
                  <div key={`loc-empty-${i}`} className="h-5 print:h-4" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Branded Hendrina Alliance Church Footer + 3-Color Legend */}
        <div className="pt-1.5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 text-[9.5px] sm:text-[10px] font-semibold text-slate-700">
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1">
            <span className="inline-flex items-center gap-1">
              <Phone className="w-3 h-3 text-[#15438b]" />
              <span>{CHURCH_CONTACT.phone}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="w-3 h-3 text-[#15438b]" />
              <span>{CHURCH_CONTACT.email}</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#15438b]" />
              <span>{CHURCH_CONTACT.street}, KwaZamokuhle</span>
            </span>
            <span className="inline-flex items-center gap-1">
              <Landmark className="w-3 h-3 text-[#15438b]" />
              <span>FNB: 62894109241 (Branch 250655)</span>
            </span>
          </div>

          <div className="flex items-center gap-3 text-[9.5px] font-bold uppercase tracking-wider">
            <span className="inline-flex items-center gap-1 text-[#15438b]">
              <span className="w-2 h-2 rounded-full bg-[#15438b]" />
              <span>Local Church</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[#b91c1c]">
              <span className="w-2 h-2 rounded-full bg-[#b91c1c]" />
              <span>National</span>
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-800">
              <span className="w-2 h-2 rounded-full bg-emerald-700" />
              <span>District</span>
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Geometric Accent Trim */}
      <div aria-hidden="true" className="h-1.5 w-full bg-alliance-poly" />
    </div>
  );
};

interface ChurchCalendar2027StudioProps {
  canEdit: boolean;
  onNotify: (msg: string) => void;
}

export const ChurchCalendar2027Studio: React.FC<ChurchCalendar2027StudioProps> = ({
  canEdit,
  onNotify
}) => {
  const {
    calendar2027Events,
    addCalendar2027Event,
    updateCalendar2027Event,
    deleteCalendar2027Event,
    calendar2027Settings,
    updateCalendar2027Settings
  } = useChurch();

  const [activeMonth, setActiveMonth] = useState(0); // January 2027
  const [scopeFilter, setScopeFilter] = useState<'all' | CalendarScope>('all');
  const [printMode, setPrintMode] = useState<'single' | 'all'>('single');

  const [showEventForm, setShowEventForm] = useState(false);
  const [showSettingsForm, setShowSettingsForm] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);

  const [formTitle, setFormTitle] = useState('');
  const [formDateLabel, setFormDateLabel] = useState('1');
  const [formScope, setFormScope] = useState<CalendarScope>('local');
  const [formNotes, setFormNotes] = useState('');

  const handleOpenAddForDay = (day: number) => {
    if (!canEdit) return;
    setEditingEventId(null);
    setFormDateLabel(String(day));
    setFormTitle('');
    setFormScope('local');
    setFormNotes('');
    setShowEventForm(true);
  };

  const handleStartEdit = (ev: Calendar2027Event) => {
    setEditingEventId(ev.id);
    setFormDateLabel(ev.dateLabel);
    setFormTitle(ev.title);
    setFormScope(ev.scope);
    setFormNotes(ev.notes || '');
    setShowEventForm(true);
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formDateLabel.trim()) return;
    const days = parseDaysExpression(formDateLabel, activeMonth, calendar2027Settings.year);
    if (editingEventId) {
      updateCalendar2027Event(editingEventId, {
        month: activeMonth,
        days,
        dateLabel: formDateLabel.trim(),
        title: formTitle.trim(),
        scope: formScope,
        notes: formNotes.trim() || undefined
      });
      onNotify(`Updated "${formTitle.trim()}"`);
    } else {
      addCalendar2027Event({
        month: activeMonth,
        days,
        dateLabel: formDateLabel.trim(),
        title: formTitle.trim(),
        scope: formScope,
        notes: formNotes.trim() || undefined
      });
      onNotify(`Added "${formTitle.trim()}" to ${MONTH_NAMES[activeMonth]}`);
    }
    setEditingEventId(null);
    setFormTitle('');
    setFormNotes('');
    setShowEventForm(false);
  };

  const handlePrint = (mode: 'single' | 'all') => {
    setPrintMode(mode);
    window.setTimeout(() => window.print(), 60);
  };

  const monthCounts = useMemo(() => {
    const counts = Array(12).fill(0) as number[];
    for (const ev of calendar2027Events) {
      if (ev.month >= 0 && ev.month < 12) counts[ev.month] += 1;
    }
    return counts;
  }, [calendar2027Events]);

  const pdfHref = assetUrl('/downloads/Hendrina-Alliance-Church-2027-Calendar.pdf');

  return (
    <div className="space-y-3">
      {/* Screen-only Admin Controls */}
      <div className="no-print space-y-3">
        {/* Top Action Toolbar */}
        <div className="bg-white rounded-xl p-3 border border-slate-200/80 shadow-soft flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-alliance-600" />
            <span className="text-xs font-bold text-alliance-900">
              {calendar2027Settings.year} Church Calendar
            </span>
            <span className="px-2 py-0.5 rounded bg-alliance-50 text-alliance-700 text-[10px] font-bold">
              {calendar2027Events.length} events
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {canEdit && (
              <>
                <DirectionalButton
                  variant={showEventForm ? 'outline-alliance' : 'crimson'}
                  size="sm"
                  className="h-8 px-3 text-xs"
                  onClick={() => {
                    if (showEventForm) {
                      setShowEventForm(false);
                      setEditingEventId(null);
                    } else {
                      setEditingEventId(null);
                      setFormDateLabel('1');
                      setFormTitle('');
                      setFormScope('local');
                      setFormNotes('');
                      setShowEventForm(true);
                    }
                  }}
                >
                  {showEventForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  <span>{showEventForm ? 'Close' : 'Add Event'}</span>
                </DirectionalButton>

                <button
                  type="button"
                  onClick={() => setShowSettingsForm(v => !v)}
                  className={`h-8 px-2.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                    showSettingsForm
                      ? 'bg-alliance-50 border-alliance-300 text-alliance-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-cream-50'
                  }`}
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Theme</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => handlePrint('single')}
              className="h-8 px-2.5 rounded-lg border border-slate-200 bg-white hover:bg-cream-50 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-alliance-600" />
              <span>Print {MONTH_SHORT_NAMES[activeMonth]}</span>
            </button>

            <button
              type="button"
              onClick={() => handlePrint('all')}
              className="h-8 px-2.5 rounded-lg border border-alliance-200 bg-alliance-50 hover:bg-alliance-100 text-alliance-800 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print All 12</span>
            </button>

            <a
              href={pdfHref}
              download="Hendrina-Alliance-Church-2027-Calendar.pdf"
              className="h-8 px-3 rounded-lg bg-alliance-600 hover:bg-alliance-700 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
          </div>
        </div>

        {/* Collapsible Branding / Theme Editor */}
        {canEdit && (
          <ExpandableSurface open={showSettingsForm}>
            <div className="bg-white rounded-xl p-3.5 border border-slate-200/80 shadow-soft grid grid-cols-1 md:grid-cols-4 gap-3">
              <DrawnInput
                id="cal-church-name"
                label="Church Name"
                value={calendar2027Settings.churchName}
                onChange={e => updateCalendar2027Settings({ churchName: e.target.value })}
              />
              <DrawnInput
                id="cal-theme"
                label="2027 Theme"
                value={calendar2027Settings.theme}
                onChange={e => updateCalendar2027Settings({ theme: e.target.value })}
              />
              <DrawnInput
                id="cal-scripture"
                label="Side Note / Motto"
                value={calendar2027Settings.scripture}
                onChange={e => updateCalendar2027Settings({ scripture: e.target.value })}
              />
              <DrawnInput
                id="cal-npo"
                label="NPO / Registration"
                value={calendar2027Settings.npoReg}
                onChange={e => updateCalendar2027Settings({ npoReg: e.target.value })}
              />
            </div>
          </ExpandableSurface>
        )}

        {/* Collapsible Add / Edit Event Form */}
        {canEdit && (
          <ExpandableSurface open={showEventForm}>
            <form
              onSubmit={handleSaveEvent}
              className="bg-white rounded-xl p-3.5 border border-slate-200/80 shadow-soft space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-alliance-900">
                  {editingEventId
                    ? `Edit Event — ${MONTH_NAMES[activeMonth]}`
                    : `Add Event to ${MONTH_NAMES[activeMonth]} ${calendar2027Settings.year}`}
                </span>
                <span className="text-[11px] text-slate-500">
                  Tip: Click any day cell below to pre-fill date
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                <div className="md:col-span-2">
                  <DrawnInput
                    id="cal-ev-day"
                    label="Day(s) *"
                    required
                    placeholder="e.g. 15, 12-14, or TBC"
                    value={formDateLabel}
                    onChange={e => setFormDateLabel(e.target.value)}
                  />
                </div>
                <div className="md:col-span-2">
                  <DrawnSelect
                    id="cal-ev-scope"
                    label="Category"
                    value={formScope}
                    onChange={e => setFormScope(e.target.value as CalendarScope)}
                  >
                    <option value="local">Local Church</option>
                    <option value="district">District</option>
                    <option value="national">National</option>
                  </DrawnSelect>
                </div>
                <div className="md:col-span-4">
                  <DrawnInput
                    id="cal-ev-title"
                    label="Event Title *"
                    required
                    placeholder="e.g. Youth Praise Night"
                    value={formTitle}
                    onChange={e => setFormTitle(e.target.value)}
                  />
                </div>
                <div className="md:col-span-2">
                  <DrawnInput
                    id="cal-ev-notes"
                    label="Notes"
                    placeholder="Optional"
                    value={formNotes}
                    onChange={e => setFormNotes(e.target.value)}
                  />
                </div>
                <div className="md:col-span-2">
                  <DirectionalButton
                    type="submit"
                    variant="crimson"
                    size="sm"
                    className="w-full h-11 text-xs"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{editingEventId ? 'Save' : 'Add'}</span>
                  </DirectionalButton>
                </div>
              </div>
            </form>
          </ExpandableSurface>
        )}

        {/* 12-Month Switcher + Scope Filter */}
        <div className="bg-white rounded-xl px-3 py-2 border border-slate-200/80 shadow-soft flex flex-col lg:flex-row lg:items-center justify-between gap-2">
          <RubberBandStrip innerClassName="flex items-center gap-1 py-0.5">
            {MONTH_SHORT_NAMES.map((m, idx) => {
              const active = activeMonth === idx;
              return (
                <button
                  key={m}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveMonth(idx)}
                  className={`h-8 px-2.5 rounded-lg text-[11px] font-bold whitespace-nowrap inline-flex items-center gap-1 transition-all active:scale-95 ${
                    active
                      ? 'bg-alliance-600 text-white shadow-sm'
                      : 'bg-cream-50 text-slate-700 hover:bg-alliance-50 hover:text-alliance-800'
                  }`}
                >
                  <span>{m}</span>
                  <span
                    className={`px-1 rounded text-[9px] leading-tight ${
                      active ? 'bg-white/20 text-white' : 'bg-white text-slate-500'
                    }`}
                  >
                    {monthCounts[idx]}
                  </span>
                </button>
              );
            })}
          </RubberBandStrip>

          <div className="flex items-center gap-1 flex-shrink-0">
            {(['all', 'district', 'national', 'local'] as const).map(sc => {
              const active = scopeFilter === sc;
              return (
                <button
                  key={sc}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setScopeFilter(sc)}
                  className={`h-7 px-2 rounded-md text-[10px] font-bold uppercase border transition-all ${
                    active
                      ? sc === 'all'
                        ? 'bg-alliance-900 text-white border-alliance-900'
                        : getScopeBadgeClasses(sc) + ' ring-1 ring-current'
                      : 'bg-white border-slate-200 text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {sc}
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive Active Month Sheet */}
        <CalendarMonthSheet
          month={activeMonth}
          events={calendar2027Events}
          settings={calendar2027Settings}
          scopeFilter={scopeFilter}
          interactive={canEdit}
          onDayClick={handleOpenAddForDay}
          onEditEvent={canEdit ? handleStartEdit : undefined}
          onDeleteEvent={
            canEdit
              ? id => {
                  const target = calendar2027Events.find(e => e.id === id);
                  deleteCalendar2027Event(id);
                  if (target) onNotify(`Deleted "${target.title}"`);
                }
              : undefined
          }
        />
      </div>

      {/* Print-Only Container (single month or all 12 months A4 landscape) */}
      <div className="print-only-calendar">
        {(printMode === 'all' ? Array.from({ length: 12 }, (_, i) => i) : [activeMonth]).map(
          m => (
            <div key={m} className="calendar-print-page">
              <CalendarMonthSheet
                month={m}
                events={calendar2027Events}
                settings={calendar2027Settings}
                scopeFilter={printMode === 'all' ? 'all' : scopeFilter}
              />
            </div>
          )
        )}
      </div>
    </div>
  );
};
