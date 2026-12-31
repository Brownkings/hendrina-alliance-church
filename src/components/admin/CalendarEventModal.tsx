import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  CalendarDays,
  CalendarRange,
  HelpCircle,
  Minus,
  Plus,
  Pencil,
  Trash2,
  Save,
  Check
} from 'lucide-react';
import { Calendar2027Event, CalendarScope } from '../../types';
import { MONTH_NAMES, MONTH_SHORT_NAMES } from '../../data/calendar2027Data';
import { DrawnInput, DrawnSelect } from '../ui/FormFields';
import { DirectionalButton } from '../ui/DirectionalButton';

type DateMode = 'single' | 'range' | 'tbc';

interface CalendarEventModalProps {
  isOpen: boolean;
  year: number;
  initialMonth: number;
  initialDay: number | null;
  editingEvent: Calendar2027Event | null;
  allEvents: Calendar2027Event[];
  onClose: () => void;
  onSave: (payload: Omit<Calendar2027Event, 'id'>, editingId: string | null) => void;
  onDelete: (id: string) => void;
  onSelectEditEvent: (ev: Calendar2027Event | null) => void;
}

const SCOPE_OPTIONS: {
  id: CalendarScope;
  label: string;
  dotColor: string;
  activeClass: string;
  idleClass: string;
}[] = [
  {
    id: 'local',
    label: 'Local Church',
    dotColor: '#15438b',
    activeClass: 'bg-alliance-50 border-[#15438b] text-[#15438b] ring-2 ring-[#15438b]/20',
    idleClass: 'bg-white border-slate-200 text-slate-700 hover:border-alliance-300'
  },
  {
    id: 'national',
    label: 'National',
    dotColor: '#b91c1c',
    activeClass: 'bg-crimson-50 border-[#b91c1c] text-[#b91c1c] ring-2 ring-[#b91c1c]/20',
    idleClass: 'bg-white border-slate-200 text-slate-700 hover:border-crimson-300'
  },
  {
    id: 'district',
    label: 'District',
    dotColor: '#047857',
    activeClass: 'bg-emerald-50 border-[#047857] text-[#047857] ring-2 ring-[#047857]/20',
    idleClass: 'bg-white border-slate-200 text-slate-700 hover:border-emerald-300'
  }
];

function getScopeDotColor(scope: CalendarScope): string {
  if (scope === 'national') return '#b91c1c';
  if (scope === 'district') return '#047857';
  return '#15438b';
}

function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

function formatWeekdayLong(year: number, month: number, day: number): string {
  return new Intl.DateTimeFormat('en-ZA', { weekday: 'long' }).format(
    new Date(year, month, day)
  );
}

function formatWeekdayShort(year: number, month: number, day: number): string {
  return new Intl.DateTimeFormat('en-ZA', { weekday: 'short' }).format(
    new Date(year, month, day)
  );
}

export const CalendarEventModal: React.FC<CalendarEventModalProps> = ({
  isOpen,
  year,
  initialMonth,
  initialDay,
  editingEvent,
  allEvents,
  onClose,
  onSave,
  onDelete,
  onSelectEditEvent
}) => {
  const [dateMode, setDateMode] = useState<DateMode>('single');
  const [month, setMonth] = useState(initialMonth);
  const [startDay, setStartDay] = useState(1);
  const [endDay, setEndDay] = useState(1);
  const [scope, setScope] = useState<CalendarScope>('local');
  const [title, setTitle] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmFooterDelete, setConfirmFooterDelete] = useState(false);

  // Sync form state whenever modal opens or switches between Add and Edit
  useEffect(() => {
    if (!isOpen) return;
    setConfirmDeleteId(null);
    setConfirmFooterDelete(false);

    if (editingEvent) {
      const m = editingEvent.month;
      const maxD = getDaysInMonth(year, m);
      setMonth(m);
      setScope(editingEvent.scope);
      setTitle(editingEvent.title);
      setNotes(editingEvent.notes || '');

      const sortedDays = [...(editingEvent.days || [])].sort((a, b) => a - b);
      if (sortedDays.length === 0 || editingEvent.dateLabel.trim().toUpperCase() === 'TBC') {
        setDateMode('tbc');
        setStartDay(Math.min(Math.max(1, initialDay ?? 1), maxD));
        setEndDay(Math.min(Math.max(1, initialDay ?? 1), maxD));
      } else if (sortedDays.length > 1) {
        const s = Math.min(sortedDays[0], maxD);
        const e = Math.min(sortedDays[sortedDays.length - 1], maxD);
        setDateMode('range');
        setStartDay(s);
        setEndDay(Math.max(s, e));
      } else {
        const s = Math.min(sortedDays[0], maxD);
        setDateMode('single');
        setStartDay(s);
        setEndDay(s);
      }
    } else {
      const m = initialMonth;
      const maxD = getDaysInMonth(year, m);
      const d = Math.min(Math.max(1, initialDay ?? 1), maxD);
      setMonth(m);
      setDateMode('single');
      setStartDay(d);
      setEndDay(d);
      setScope('local');
      setTitle('');
      setNotes('');
    }
  }, [isOpen, editingEvent, initialMonth, initialDay, year]);

  // Body scroll lock & Escape key handler
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const maxDay = getDaysInMonth(year, month);

  const handleMonthChange = (nextMonth: number) => {
    const nextMax = getDaysInMonth(year, nextMonth);
    const clampedStart = Math.min(startDay, nextMax);
    const clampedEnd = Math.max(clampedStart, Math.min(endDay, nextMax));
    setMonth(nextMonth);
    setStartDay(clampedStart);
    setEndDay(clampedEnd);
    setConfirmDeleteId(null);
  };

  const handleStartDayChange = (nextStart: number) => {
    const clamped = Math.min(Math.max(1, nextStart), maxDay);
    setStartDay(clamped);
    if (dateMode === 'single' || endDay < clamped) {
      setEndDay(clamped);
    }
    setConfirmDeleteId(null);
  };

  const handleEndDayChange = (nextEnd: number) => {
    const clamped = Math.min(Math.max(startDay, nextEnd), maxDay);
    setEndDay(clamped);
  };

  const liveDateHeadline = useMemo(() => {
    if (dateMode === 'tbc') {
      return `${MONTH_NAMES[month]} ${year} · Date TBC`;
    }
    if (dateMode === 'range' && endDay > startDay) {
      const span = endDay - startDay + 1;
      return `${formatWeekdayShort(year, month, startDay)} ${startDay} – ${formatWeekdayShort(
        year,
        month,
        endDay
      )} ${endDay} ${MONTH_SHORT_NAMES[month]} ${year} (${span} days)`;
    }
    return `${formatWeekdayLong(year, month, startDay)}, ${startDay} ${MONTH_NAMES[month]} ${year}`;
  }, [dateMode, year, month, startDay, endDay]);

  const existingDayEvents = useMemo(() => {
    if (editingEvent || dateMode === 'tbc') return [];
    return allEvents.filter(ev => ev.month === month && ev.days.includes(startDay));
  }, [allEvents, editingEvent, dateMode, month, startDay]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    let days: number[] = [];
    let dateLabel = 'TBC';

    if (dateMode === 'single') {
      days = [startDay];
      dateLabel = String(startDay);
    } else if (dateMode === 'range') {
      const s = Math.min(startDay, endDay);
      const end = Math.max(startDay, endDay);
      days = Array.from({ length: end - s + 1 }, (_, i) => s + i);
      dateLabel = s === end ? String(s) : `${s} - ${end}`;
    }

    // Preserve overflowNextDays only when editing a multi-month event whose month/end still reaches month end
    const preserveOverflow =
      editingEvent &&
      editingEvent.overflowNextDays &&
      editingEvent.overflowNextDays.length > 0 &&
      editingEvent.month === month &&
      dateMode === 'range' &&
      endDay === maxDay
        ? editingEvent.overflowNextDays
        : undefined;

    onSave(
      {
        month,
        days,
        overflowNextDays: preserveOverflow,
        dateLabel,
        title: title.trim(),
        scope,
        notes: notes.trim() || undefined
      },
      editingEvent ? editingEvent.id : null
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cal-modal-title"
      className="no-print fixed inset-0 z-50 bg-alliance-950/60 backdrop-blur-sm flex items-end sm:items-center justify-center sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={e => e.stopPropagation()}
        className="bg-white w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[92dvh] flex flex-col border border-slate-200/80"
      >
        {/* Pinned Geometric Header showing the EXACT Date being manipulated */}
        <div className="bg-alliance-poly relative px-4 pt-2.5 pb-3.5 sm:px-5 sm:py-4 text-white flex-shrink-0">
          <div
            aria-hidden="true"
            className="sm:hidden w-10 h-1 rounded-full bg-white/40 mx-auto mb-2.5"
          />
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-white/80">
                {editingEvent ? 'Edit Calendar Event' : 'Add Calendar Event'}
              </p>
              <h2
                id="cal-modal-title"
                className="text-lg sm:text-xl font-extrabold leading-tight tracking-tight mt-0.5 drop-shadow-sm"
              >
                {liveDateHeadline}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close calendar event popup"
              onClick={onClose}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors active:scale-95 flex-shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Form wraps scrollable body + pinned footer */}
        <form onSubmit={handleSubmit} className="flex flex-col flex-1 min-h-0">
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {/* Existing events on this selected date */}
            {existingDayEvents.length > 0 && (
              <div className="rounded-xl bg-cream-50 border border-cream-200 p-3 space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-600">
                  Already on {startDay} {MONTH_SHORT_NAMES[month]} ({existingDayEvents.length})
                </p>
                <div className="space-y-1.5">
                  {existingDayEvents.map(ev => {
                    const isConfirming = confirmDeleteId === ev.id;
                    return (
                      <div
                        key={ev.id}
                        className="bg-white rounded-lg border border-slate-200/80 px-2.5 py-2 flex items-center justify-between gap-2"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span
                            style={{ backgroundColor: getScopeDotColor(ev.scope) }}
                            className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">{ev.title}</p>
                            <p className="text-[10px] font-medium text-slate-500">
                              {ev.dateLabel} ·{' '}
                              {ev.scope === 'local'
                                ? 'Local Church'
                                : ev.scope === 'national'
                                ? 'National'
                                : 'District'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <button
                            type="button"
                            onClick={() => onSelectEditEvent(ev)}
                            className="min-h-[34px] px-2.5 rounded-md bg-alliance-50 hover:bg-alliance-100 text-alliance-700 text-[11px] font-semibold inline-flex items-center gap-1 transition-colors"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (isConfirming) {
                                onDelete(ev.id);
                                setConfirmDeleteId(null);
                              } else {
                                setConfirmDeleteId(ev.id);
                              }
                            }}
                            className={`min-h-[34px] px-2 rounded-md text-[11px] font-semibold inline-flex items-center gap-1 transition-colors ${
                              isConfirming
                                ? 'bg-[#b91c1c] text-white'
                                : 'bg-crimson-50 hover:bg-crimson-100 text-[#b91c1c]'
                            }`}
                          >
                            {isConfirming ? (
                              <>
                                <Check className="w-3 h-3" />
                                <span>Sure?</span>
                              </>
                            ) : (
                              <Trash2 className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Section label when adding alongside existing events */}
            {existingDayEvents.length > 0 && (
              <div className="flex items-center gap-2">
                <span className="h-px flex-1 bg-slate-200" />
                <span className="text-[10px] font-bold uppercase tracking-wider text-alliance-700">
                  Add New Event
                </span>
                <span className="h-px flex-1 bg-slate-200" />
              </div>
            )}

            {/* 3-Mode Date Picker */}
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-1 rounded-xl">
                {[
                  { id: 'single' as DateMode, label: 'Single Day', icon: CalendarDays },
                  { id: 'range' as DateMode, label: 'Multi-Day', icon: CalendarRange },
                  { id: 'tbc' as DateMode, label: 'Date TBC', icon: HelpCircle }
                ].map(mode => {
                  const Icon = mode.icon;
                  const active = dateMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setDateMode(mode.id);
                        if (mode.id === 'range' && endDay <= startDay && startDay < maxDay) {
                          setEndDay(startDay + 1);
                        }
                      }}
                      className={`min-h-[40px] px-2 rounded-lg text-[11px] font-bold inline-flex items-center justify-center gap-1 transition-all active:scale-95 ${
                        active
                          ? 'bg-white text-alliance-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{mode.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Month + Day Controls */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                <div className={dateMode === 'tbc' ? 'sm:col-span-12' : 'sm:col-span-5'}>
                  <DrawnSelect
                    id="cal-modal-month"
                    label="Month"
                    value={String(month)}
                    onChange={e => handleMonthChange(Number(e.target.value))}
                  >
                    {MONTH_NAMES.map((mName, idx) => (
                      <option key={mName} value={idx}>
                        {mName} {year}
                      </option>
                    ))}
                  </DrawnSelect>
                </div>

                {dateMode === 'single' && (
                  <div className="sm:col-span-7">
                    <label
                      htmlFor="cal-modal-day"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-1"
                    >
                      Day
                    </label>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Previous day"
                        disabled={startDay <= 1}
                        onClick={() => handleStartDayChange(startDay - 1)}
                        className="min-w-[44px] min-h-[44px] rounded-xl border border-slate-200 bg-white hover:bg-alliance-50 disabled:opacity-40 text-alliance-800 flex items-center justify-center active:scale-95 transition-all"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <select
                        id="cal-modal-day"
                        value={startDay}
                        onChange={e => handleStartDayChange(Number(e.target.value))}
                        className="flex-1 h-11 px-3 py-0 leading-normal rounded-xl border border-slate-200 bg-white text-sm font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-alliance-500/30 focus:border-alliance-500"
                      >
                        {Array.from({ length: maxDay }, (_, i) => i + 1).map(d => (
                          <option key={d} value={d}>
                            {d} · {formatWeekdayShort(year, month, d)}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        aria-label="Next day"
                        disabled={startDay >= maxDay}
                        onClick={() => handleStartDayChange(startDay + 1)}
                        className="min-w-[44px] min-h-[44px] rounded-xl border border-slate-200 bg-white hover:bg-alliance-50 disabled:opacity-40 text-alliance-800 flex items-center justify-center active:scale-95 transition-all"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {dateMode === 'range' && (
                  <>
                    <div className="sm:col-span-3">
                      <DrawnSelect
                        id="cal-modal-start"
                        label="Start"
                        value={String(startDay)}
                        onChange={e => handleStartDayChange(Number(e.target.value))}
                      >
                        {Array.from({ length: maxDay }, (_, i) => i + 1).map(d => (
                          <option key={d} value={d}>
                            {d} ({formatWeekdayShort(year, month, d)})
                          </option>
                        ))}
                      </DrawnSelect>
                    </div>
                    <div className="sm:col-span-4">
                      <DrawnSelect
                        id="cal-modal-end"
                        label="End"
                        value={String(endDay)}
                        onChange={e => handleEndDayChange(Number(e.target.value))}
                      >
                        {Array.from({ length: maxDay - startDay + 1 }, (_, i) => startDay + i).map(
                          d => (
                            <option key={d} value={d}>
                              {d} ({formatWeekdayShort(year, month, d)})
                            </option>
                          )
                        )}
                      </DrawnSelect>
                    </div>
                  </>
                )}
              </div>

              {dateMode === 'tbc' && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900">
                  Saved in the <strong>{MONTH_NAMES[month]}</strong> sidebar as{' '}
                  <strong>TBC</strong> — no calendar cell highlighted until you pick a date later.
                </div>
              )}
            </div>

            {/* Color-Coded Category Cards */}
            <div className="space-y-1.5">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-600">
                Category &amp; Color
              </span>
              <div className="grid grid-cols-3 gap-2">
                {SCOPE_OPTIONS.map(opt => {
                  const active = scope === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setScope(opt.id)}
                      className={`min-h-[48px] px-2 py-2 rounded-xl border text-center flex flex-col items-center justify-center gap-1 transition-all active:scale-95 ${
                        active ? opt.activeClass : opt.idleClass
                      }`}
                    >
                      <span
                        style={{ backgroundColor: opt.dotColor }}
                        className="w-3 h-3 rounded-full"
                      />
                      <span className="text-[11px] font-bold leading-tight">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Title & Notes */}
            <div className="space-y-3">
              <DrawnInput
                id="cal-modal-title-input"
                label="Event Title *"
                required
                placeholder="e.g. Fasting and Prayer Revival"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />
              <DrawnInput
                id="cal-modal-notes-input"
                label="Notes (Optional)"
                placeholder="Time, venue, speaker, or reminder"
                value={notes}
                onChange={e => setNotes(e.target.value)}
              />
            </div>
          </div>

          {/* Pinned Action Footer */}
          <div className="border-t border-slate-200 bg-white px-4 py-3 sm:px-5 flex flex-wrap items-center justify-between gap-2 flex-shrink-0">
            <div className="flex items-center gap-1.5">
              {editingEvent ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      if (confirmFooterDelete) {
                        onDelete(editingEvent.id);
                        setConfirmFooterDelete(false);
                        onClose();
                      } else {
                        setConfirmFooterDelete(true);
                      }
                    }}
                    className={`min-h-[42px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors ${
                      confirmFooterDelete
                        ? 'bg-[#b91c1c] text-white'
                        : 'bg-crimson-50 text-[#b91c1c] hover:bg-crimson-100'
                    }`}
                  >
                    {confirmFooterDelete ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Confirm Delete</span>
                      </>
                    ) : (
                      <>
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectEditEvent(null)}
                    className="min-h-[42px] px-2.5 rounded-lg text-[11px] font-semibold text-alliance-700 hover:bg-alliance-50 transition-colors"
                  >
                    + New
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[42px] px-3 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              {editingEvent && (
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[42px] px-3 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
              )}
              <DirectionalButton
                type="submit"
                variant="crimson"
                size="sm"
                className="min-h-[42px] px-4 text-xs"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{editingEvent ? 'Save Changes' : 'Add to Calendar'}</span>
              </DirectionalButton>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
