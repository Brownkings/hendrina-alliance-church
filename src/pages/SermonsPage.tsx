import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Pause,
  Video,
  Headphones,
  BookOpen,
  CheckCircle,
  EyeOff,
  RotateCcw,
  RotateCw,
  Printer,
  Search,
  Sparkles,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  Share2,
  X
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { Sermon } from '../types';
import { ViewfinderFrame } from '../components/ui/ViewfinderFrame';
import { SwellingRing } from '../components/ui/SwellingRing';
import { ResizingBlankInput } from '../components/ui/FormFields';
import { RevealCard } from '../components/ui/RevealCard';
import { OptimizedImage } from '../components/ui/OptimizedImage';
import { RubberBandStrip } from '../components/ui/RubberBandStrip';
import { BlurIconSwap } from '../components/ui/BlurIconSwap';
import { SuccessPulse } from '../components/ui/SuccessPulse';
import { ExpandableSurface } from '../components/ui/ExpandableSurface';
import { LeaderAvatar } from '../components/common/LeaderAvatar';

interface SermonsPageProps {
  onPlanVisit: () => void;
}

const SPEED_OPTIONS = [1, 1.25, 1.5, 2] as const;

function toEmbedUrl(rawUrl: string): string | null {
  if (!rawUrl || !rawUrl.trim()) return null;
  const url = rawUrl.trim();
  const watchMatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
  const base = watchMatch
    ? `https://www.youtube.com/embed/${watchMatch[1]}`
    : url;
  const sep = base.includes('?') ? '&' : '?';
  return base.includes('autoplay=') ? base : `${base}${sep}autoplay=1&rel=0`;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export const SermonsPage: React.FC<SermonsPageProps> = () => {
  const {
    sermons,
    staff,
    featureFlags,
    sermonNotesAnswers,
    setSermonNoteAnswer,
    resetSermonNotes
  } = useChurch();

  const defaultSermon = sermons.find(s => s.isFeatured) || sermons[0];
  const [selectedSermonId, setSelectedSermonId] = useState<string>(defaultSermon?.id || '');
  const selectedSermon: Sermon =
    sermons.find(s => s.id === selectedSermonId) || defaultSermon;

  const [mediaMode, setMediaMode] = useState<'video' | 'audio'>('video');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);

  // Real HTML5 audio state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [audioCurrent, setAudioCurrent] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);

  // Notes & UI state
  const [showCheck, setShowCheck] = useState(false);
  const [mobileNotesOpen, setMobileNotesOpen] = useState(false);
  const [descExpanded, setDescExpanded] = useState(false);
  const [savePulseKey, setSavePulseKey] = useState(0);
  const [copiedNotes, setCopiedNotes] = useState(false);
  const [copyNotesPulseKey, setCopyNotesPulseKey] = useState(0);
  const [sharedMsg, setSharedMsg] = useState(false);
  const [sharePulseKey, setSharePulseKey] = useState(0);

  // Archive filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpeaker, setSelectedSpeaker] = useState('All');

  // Stop playback and reset transient state when switching sermons
  const selectSermon = (sermon: Sermon) => {
    setSelectedSermonId(sermon.id);
    setShowCheck(false);
    setIsVideoPlaying(false);
    setDescExpanded(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlayingAudio(false);
    setAudioCurrent(0);
    setAudioDuration(0);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  // Sync audio playbackRate whenever user toggles speed
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, selectedSermon?.id, mediaMode]);

  // Pause audio if user switches back to video mode
  useEffect(() => {
    if (mediaMode === 'video' && audioRef.current) {
      audioRef.current.pause();
      setIsPlayingAudio(false);
    }
  }, [mediaMode]);

  if (!selectedSermon) {
    return (
      <div className="bg-cream-50 min-h-screen flex items-center justify-center p-8 text-center">
        <p className="text-slate-600 text-sm">No sermons published yet.</p>
      </div>
    );
  }

  const matchedStaff = staff.find(
    m =>
      m.name.toLowerCase().includes(selectedSermon.speaker.toLowerCase()) ||
      selectedSermon.speaker.toLowerCase().includes(m.name.toLowerCase())
  );

  const embedUrl = toEmbedUrl(selectedSermon.videoUrl);
  const userAnswers = sermonNotesAnswers[selectedSermon.id] || {};
  const totalBlanks = selectedSermon.fillInTheBlankNotes.length;
  const filledBlanks = selectedSermon.fillInTheBlankNotes.filter(
    n => (userAnswers[n.id] || '').trim().length > 0
  ).length;
  const progressPct = totalBlanks > 0 ? Math.round((filledBlanks / totalBlanks) * 100) : 0;

  const speakers: string[] = ['All', ...Array.from(new Set(sermons.map(s => s.speaker)))];

  const upNextInSeries = sermons.filter(
    s => s.id !== selectedSermon.id && s.series === selectedSermon.series
  );

  const filteredSermons = sermons.filter(s => {
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      s.title.toLowerCase().includes(q) ||
      s.scripture.toLowerCase().includes(q) ||
      s.series.toLowerCase().includes(q) ||
      s.topic.toLowerCase().includes(q) ||
      s.speaker.toLowerCase().includes(q);
    const matchesSpeaker = selectedSpeaker === 'All' || s.speaker === selectedSpeaker;
    return matchesSearch && matchesSpeaker;
  });

  const handleToggleAudio = () => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => setIsPlayingAudio(false));
    } else {
      el.pause();
    }
  };

  const handleSkipAudio = (deltaSeconds: number) => {
    const el = audioRef.current;
    if (!el) return;
    const max = Number.isFinite(el.duration) && el.duration > 0 ? el.duration : audioDuration || 0;
    const next = Math.max(0, Math.min(max || el.currentTime + Math.max(0, deltaSeconds), el.currentTime + deltaSeconds));
    el.currentTime = next;
    setAudioCurrent(next);
  };

  const handleCycleSpeed = () => {
    const idx = SPEED_OPTIONS.indexOf(playbackRate as (typeof SPEED_OPTIONS)[number]);
    const next = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    setPlaybackRate(next);
  };

  const handleShare = () => {
    const shareText = `${selectedSermon.title} — ${selectedSermon.speaker} (${selectedSermon.scripture})\n${window.location.href}`;
    if (navigator.share) {
      navigator
        .share({
          title: selectedSermon.title,
          text: `${selectedSermon.title} — ${selectedSermon.speaker} (${selectedSermon.scripture})`,
          url: window.location.href
        })
        .catch(() => undefined);
    } else if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => undefined);
    }
    setSharedMsg(true);
    setSharePulseKey(k => k + 1);
    window.setTimeout(() => setSharedMsg(false), 2000);
  };

  const handleCopyNotes = () => {
    const lines = [
      selectedSermon.title,
      `${selectedSermon.speaker} · ${selectedSermon.scripture}`,
      '',
      ...selectedSermon.fillInTheBlankNotes.map(n => {
        const val = (userAnswers[n.id] || '').trim() || '_____';
        return `• ${n.prefixText} ${val} ${n.suffixText}`.replace(/\s+/g, ' ').trim();
      })
    ];
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(lines.join('\n')).catch(() => undefined);
    }
    setCopiedNotes(true);
    setCopyNotesPulseKey(k => k + 1);
    window.setTimeout(() => setCopiedNotes(false), 2000);
  };

  const renderNotesBody = () => (
    <div className="space-y-4">
      {totalBlanks === 0 ? (
        <div className="rounded-xl bg-white border border-slate-200/80 p-6 text-center space-y-1.5">
          <BookOpen className="w-6 h-6 text-alliance-400 mx-auto" />
          <p className="text-sm font-semibold text-alliance-900">
            No fill-in-the-blank prompts yet
          </p>
          <p className="text-xs text-slate-500">
            Pastors can add interactive note blanks for this message from the Admin Console.
          </p>
        </div>
      ) : (
        <>
          {/* Notes Action Toolbar */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowCheck(!showCheck)}
              className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors active:scale-95 ${
                showCheck
                  ? 'bg-alliance-600 text-white'
                  : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <BlurIconSwap
                active={showCheck}
                idleIcon={<CheckCircle className="w-3.5 h-3.5" />}
                activeIcon={<EyeOff className="w-3.5 h-3.5" />}
                className="w-3.5 h-3.5"
              />
              <span>{showCheck ? 'Hide Check' : 'Check'}</span>
            </button>

            <SuccessPulse triggerKey={copyNotesPulseKey} tone="emerald" rounded="lg">
              <button
                type="button"
                onClick={handleCopyNotes}
                className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 border transition-colors active:scale-95 ${
                  copiedNotes
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                    : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <BlurIconSwap
                  active={copiedNotes}
                  idleIcon={<Copy className="w-3.5 h-3.5" />}
                  activeIcon={<Check className="w-3.5 h-3.5" />}
                  className="w-3.5 h-3.5"
                />
                <span>{copiedNotes ? 'Copied!' : 'Copy Notes'}</span>
              </button>
            </SuccessPulse>

            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print Notes"
              title="Print Notes"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 active:scale-95 transition-all"
            >
              <Printer className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                resetSermonNotes(selectedSermon.id);
                setShowCheck(false);
                setSavePulseKey(0);
              }}
              aria-label="Reset Notes"
              title="Reset Notes"
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 active:scale-95 transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Live Progress Bar */}
          <div>
            <div className="flex items-center justify-between text-xs font-semibold mb-1">
              <span className={progressPct === 100 ? 'text-emerald-700' : 'text-alliance-800'}>
                {progressPct === 100
                  ? 'All notes complete — well done!'
                  : `${filledBlanks} of ${totalBlanks} blanks filled`}
              </span>
              <span className="text-slate-500">{progressPct}%</span>
            </div>
            <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-cream-200">
              <div
                style={{ width: `${progressPct}%` }}
                className={`h-full rounded-full transition-all duration-300 ease-out ${
                  progressPct === 100
                    ? 'bg-emerald-500'
                    : 'bg-gradient-to-r from-alliance-600 to-[#b91c1c]'
                }`}
              />
            </div>
          </div>

          {/* Blank Prompts */}
          <div className="bg-white rounded-xl p-4 sm:p-5 border border-slate-200/80 space-y-3.5 lg:max-h-[430px] lg:overflow-y-auto custom-scrollbar">
            {selectedSermon.fillInTheBlankNotes.map(note => {
              const currentVal = userAnswers[note.id] || '';
              const isCorrect =
                currentVal.trim().toLowerCase() === note.blankAnswer.trim().toLowerCase();
              const status =
                showCheck && currentVal ? (isCorrect ? 'correct' : 'wrong') : 'idle';
              return (
                <div
                  key={note.id}
                  className="text-sm text-slate-800 leading-loose flex flex-wrap items-baseline gap-1.5 pb-3 border-b border-slate-100 last:border-none last:pb-0"
                >
                  <span>{note.prefixText}</span>
                  <span className="inline-flex flex-col items-center">
                    <ResizingBlankInput
                      status={status}
                      value={currentVal}
                      placeholder="type here"
                      onChange={e => {
                        setSermonNoteAnswer(selectedSermon.id, note.id, e.target.value);
                        setSavePulseKey(k => k + 1);
                      }}
                    />
                    {showCheck && (
                      <span className="text-[11px] text-slate-500 font-medium mt-0.5">
                        ({note.blankAnswer})
                      </span>
                    )}
                  </span>
                  <span>{note.suffixText}</span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );

  const notesEnabled = featureFlags.enableFillInTheBlankNotes;

  return (
    <div className="bg-cream-50 min-h-screen">
      {/* Compact Page Header */}
      <section className="bg-alliance-poly text-white py-10 sm:py-14 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight mb-2">
            Sermon Library &amp; Notes
          </h1>
          <p className="text-alliance-100 text-sm sm:text-lg font-normal">
            Watch, listen, and follow along with interactive fill-in-the-blank notes.
          </p>
        </div>
      </section>

      {/* Split-Screen Watch + Take Notes Studio */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-12 sm:mb-16">
        <div
          className={`bg-white rounded-2xl shadow-card overflow-hidden border border-slate-200/80 ${
            notesEnabled ? 'grid grid-cols-1 lg:grid-cols-12' : ''
          }`}
        >
          {/* LEFT: Player + Clean Metadata Strip */}
          <div className={notesEnabled ? 'lg:col-span-7 flex flex-col min-w-0' : 'flex flex-col'}>
            {/* Format Toggle Bar */}
            <div className="bg-alliance-900 px-4 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-white">
              <div className="flex items-center rounded-lg bg-alliance-950/60 p-1">
                <button
                  type="button"
                  onClick={() => setMediaMode('video')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                    mediaMode === 'video'
                      ? 'bg-white text-alliance-900'
                      : 'text-alliance-100 hover:text-white'
                  }`}
                >
                  <Video className="w-3.5 h-3.5" />
                  <span>Video</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMediaMode('audio')}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                    mediaMode === 'audio'
                      ? 'bg-white text-alliance-900'
                      : 'text-alliance-100 hover:text-white'
                  }`}
                >
                  <Headphones className="w-3.5 h-3.5" />
                  <span>Audio</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                {mediaMode === 'video' && isVideoPlaying && (
                  <button
                    type="button"
                    onClick={() => setIsVideoPlaying(false)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 hover:bg-white/25 text-white text-[11px] font-semibold transition-colors"
                  >
                    <X className="w-3 h-3" />
                    <span>Back to Poster</span>
                  </button>
                )}
                <span className="px-2.5 py-1 rounded-full bg-white/10 text-alliance-100 text-[11px] font-medium whitespace-nowrap">
                  {selectedSermon.date}
                </span>
              </div>
            </div>

            {/* Real Video Click-to-Play Facade / Live Iframe OR Real HTML5 Audio Player */}
            {mediaMode === 'video' ? (
              isVideoPlaying && embedUrl ? (
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src={embedUrl}
                    title={selectedSermon.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                </div>
              ) : (
                <ViewfinderFrame
                  label="PLAY MESSAGE"
                  onClick={() => {
                    if (embedUrl) {
                      setIsVideoPlaying(true);
                    } else {
                      setMediaMode('audio');
                    }
                  }}
                  className="aspect-video w-full bg-alliance-950 cursor-pointer"
                >
                  <OptimizedImage
                    src={selectedSermon.thumbnail}
                    alt={selectedSermon.title}
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-alliance-950/45 flex flex-col items-center justify-center text-center p-5">
                    <SwellingRing color="white" mode="always" rounded="full">
                      <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white text-alliance-700 flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform">
                        <Play className="w-7 h-7 sm:w-9 sm:h-9 ml-1 fill-alliance-700" />
                      </div>
                    </SwellingRing>
                    <p className="mt-4 px-3 py-1 rounded-full bg-alliance-950/60 backdrop-blur-sm text-white/95 text-[11px] font-semibold uppercase tracking-wider">
                      {embedUrl ? 'Click to Watch' : 'Listen to Audio Edition'}
                    </p>
                  </div>
                </ViewfinderFrame>
              )
            ) : (
              <div className="p-6 sm:p-10 text-white bg-gradient-to-br from-alliance-900 via-alliance-800 to-[#7f1d1d]/90 flex flex-col items-center text-center">
                <audio
                  ref={audioRef}
                  src={selectedSermon.audioUrl}
                  preload="metadata"
                  onLoadedMetadata={e => {
                    const dur = e.currentTarget.duration;
                    if (Number.isFinite(dur)) setAudioDuration(dur);
                  }}
                  onTimeUpdate={e => setAudioCurrent(e.currentTarget.currentTime)}
                  onPlay={() => setIsPlayingAudio(true)}
                  onPause={() => setIsPlayingAudio(false)}
                  onEnded={() => setIsPlayingAudio(false)}
                />

                <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center mb-3">
                  <Headphones className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-lg sm:text-2xl font-bold leading-tight">
                  {selectedSermon.title}
                </h2>
                <p className="text-alliance-100 text-xs sm:text-sm mt-1 mb-5">
                  {selectedSermon.speaker} • Audio Edition
                </p>

                <div className="w-full max-w-md space-y-3">
                  {/* Interactive Scrub Bar */}
                  <div className="space-y-1">
                    <input
                      type="range"
                      aria-label="Audio playback position"
                      min={0}
                      max={audioDuration > 0 ? audioDuration : 100}
                      step={0.5}
                      value={audioDuration > 0 ? Math.min(audioCurrent, audioDuration) : 0}
                      disabled={audioDuration <= 0}
                      onChange={e => {
                        const val = Number(e.target.value);
                        if (audioRef.current) audioRef.current.currentTime = val;
                        setAudioCurrent(val);
                      }}
                      className="w-full h-1.5 accent-[#ef4444] cursor-pointer disabled:opacity-50"
                    />
                    <div className="flex justify-between text-[11px] font-mono text-alliance-100/90">
                      <span>{formatTime(audioCurrent)}</span>
                      <span>{audioDuration > 0 ? formatTime(audioDuration) : '--:--'}</span>
                    </div>
                  </div>

                  {/* Podcast Controls: -15s · Play/Pause · +15s · Speed */}
                  <div className="flex items-center justify-center gap-4 pt-1">
                    <button
                      type="button"
                      aria-label="Skip back 15 seconds"
                      onClick={() => handleSkipAudio(-15)}
                      className="h-10 px-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold inline-flex items-center gap-1 transition-colors active:scale-95"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>15s</span>
                    </button>

                    <SwellingRing
                      color="white"
                      mode={isPlayingAudio ? 'always' : 'hover'}
                      rounded="full"
                    >
                      <button
                        type="button"
                        aria-label={isPlayingAudio ? 'Pause sermon audio' : 'Play sermon audio'}
                        onClick={handleToggleAudio}
                        className="w-14 h-14 rounded-full bg-white text-alliance-800 flex items-center justify-center shadow-lg active:scale-95 transition-transform"
                      >
                        <BlurIconSwap
                          active={isPlayingAudio}
                          idleIcon={<Play className="w-6 h-6 ml-0.5 fill-alliance-800" />}
                          activeIcon={<Pause className="w-6 h-6 fill-alliance-800" />}
                          className="w-6 h-6"
                        />
                      </button>
                    </SwellingRing>

                    <button
                      type="button"
                      aria-label="Skip forward 15 seconds"
                      onClick={() => handleSkipAudio(15)}
                      className="h-10 px-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold inline-flex items-center gap-1 transition-colors active:scale-95"
                    >
                      <span>15s</span>
                      <RotateCw className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      aria-label={`Playback speed ${playbackRate}x`}
                      onClick={handleCycleSpeed}
                      className="h-10 min-w-[50px] px-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-colors active:scale-95"
                    >
                      {playbackRate}×
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Unified Clean Metadata Header Strip (Replaces 4 Fragmented Tabs) */}
            <div className="p-5 sm:p-6 space-y-3.5 flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {selectedSermon.series && (
                  <span className="px-2.5 py-1 rounded-full bg-alliance-50 text-alliance-700 text-[11px] font-bold">
                    {selectedSermon.series}
                  </span>
                )}
                {selectedSermon.scripture && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-crimson-50 text-crimson-700 text-[11px] font-bold">
                    <BookOpen className="w-3 h-3" />
                    <span>{selectedSermon.scripture}</span>
                  </span>
                )}
                {selectedSermon.topic && (
                  <span className="px-2.5 py-1 rounded-full bg-cream-100 text-slate-600 text-[11px] font-semibold">
                    {selectedSermon.topic}
                  </span>
                )}
              </div>

              <div className="space-y-1.5">
                <h2 className="text-xl sm:text-2xl font-bold text-alliance-900 leading-tight">
                  {selectedSermon.title}
                </h2>
                <p
                  className={`text-slate-600 text-sm leading-relaxed ${
                    descExpanded ? '' : 'line-clamp-3 sm:line-clamp-none'
                  }`}
                >
                  {selectedSermon.fullDescription || selectedSermon.summary}
                </p>
                {(selectedSermon.fullDescription || '').length > 150 && (
                  <button
                    type="button"
                    onClick={() => setDescExpanded(v => !v)}
                    className="sm:hidden text-xs font-bold text-alliance-700"
                  >
                    {descExpanded ? 'Show less' : 'Read more'}
                  </button>
                )}
              </div>

              {/* Speaker Avatar + Share Button */}
              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <LeaderAvatar
                    name={selectedSermon.speaker}
                    src={matchedStaff?.image}
                    size="sm"
                    tone="alliance"
                  />
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-alliance-900 truncate">
                      {selectedSermon.speaker}
                    </p>
                    <p className="text-[11px] font-medium text-crimson-700 truncate">
                      {selectedSermon.speakerRole}
                    </p>
                  </div>
                </div>

                <SuccessPulse triggerKey={sharePulseKey} tone="emerald" rounded="lg">
                  <button
                    type="button"
                    onClick={handleShare}
                    className={`min-h-[38px] px-3.5 py-1.5 rounded-lg border text-xs font-semibold inline-flex items-center gap-1.5 transition-colors active:scale-95 ${
                      sharedMsg
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-alliance-300 hover:text-alliance-800'
                    }`}
                  >
                    <BlurIconSwap
                      active={sharedMsg}
                      idleIcon={<Share2 className="w-3.5 h-3.5" />}
                      activeIcon={<Check className="w-3.5 h-3.5" />}
                      className="w-3.5 h-3.5"
                    />
                    <span>{sharedMsg ? 'Link Copied!' : 'Share'}</span>
                  </button>
                </SuccessPulse>
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive Fill-in-the-Blank Notes Studio (Desktop Split / Mobile Collapsible) */}
          {notesEnabled && (
            <div className="lg:col-span-5 bg-cream-50 border-t lg:border-t-0 lg:border-l border-slate-200/80 flex flex-col min-w-0">
              {/* Mobile Collapsible Header Button */}
              <button
                type="button"
                aria-expanded={mobileNotesOpen}
                onClick={() => setMobileNotesOpen(v => !v)}
                className="lg:hidden w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left bg-cream-100/70 hover:bg-cream-100 transition-colors"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-alliance-600 text-white flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-bold text-alliance-900">
                      Sermon Notes
                    </span>
                    <span className="block text-[11px] font-medium text-slate-600">
                      {totalBlanks > 0
                        ? `${filledBlanks}/${totalBlanks} blanks filled · ${
                            mobileNotesOpen ? 'Hide' : 'Open Notes'
                          }`
                        : 'No prompts yet'}
                    </span>
                  </span>
                </span>
                <BlurIconSwap
                  active={mobileNotesOpen}
                  idleIcon={<ChevronDown className="w-5 h-5 text-alliance-700" />}
                  activeIcon={<ChevronUp className="w-5 h-5 text-alliance-700" />}
                  className="w-5 h-5 flex-shrink-0"
                />
              </button>

              {/* Desktop Always-Visible Header */}
              <div className="hidden lg:flex items-center justify-between gap-2 px-5 pt-5 pb-3">
                <div>
                  <h3 className="text-base font-bold text-alliance-900 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-alliance-600" />
                    <span>Interactive Notes</span>
                  </h3>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Auto-saved as you watch or listen.
                  </p>
                </div>
                {savePulseKey > 0 && (
                  <SuccessPulse triggerKey={savePulseKey} tone="emerald" rounded="full">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
                      <CheckCircle className="w-3 h-3" />
                      <span>Saved</span>
                    </span>
                  </SuccessPulse>
                )}
              </div>

              {/* Mobile Expandable Body */}
              <div className="lg:hidden">
                <ExpandableSurface open={mobileNotesOpen}>
                  <div className="px-4 pb-5 pt-3">{renderNotesBody()}</div>
                </ExpandableSurface>
              </div>

              {/* Desktop Always-Visible Body */}
              <div className="hidden lg:block px-5 pb-5 flex-1">{renderNotesBody()}</div>
            </div>
          )}
        </div>
      </section>

      {/* Up Next in Series */}
      {upNextInSeries.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 sm:mb-16">
          <h3 className="text-xl sm:text-2xl font-bold text-alliance-900 mb-4 sm:mb-6">
            Up Next in &ldquo;{selectedSermon.series}&rdquo;
          </h3>

          {/* Mobile compact row card */}
          <div className="md:hidden bg-white rounded-2xl border border-slate-200/80 shadow-soft divide-y divide-slate-100 overflow-hidden">
            {upNextInSeries.map(s => (
              <button
                key={s.id}
                type="button"
                onClick={() => selectSermon(s)}
                className="w-full min-h-[72px] p-3 flex items-center gap-3 text-left active:bg-cream-50 transition-colors"
              >
                <OptimizedImage
                  src={s.thumbnail}
                  alt={s.title}
                  sizes="80px"
                  className="w-20 h-14 rounded-lg object-cover flex-shrink-0"
                />
                <span className="flex-1 min-w-0">
                  <span className="block text-[10px] font-bold uppercase text-alliance-600">
                    {s.date}
                  </span>
                  <span className="block text-sm font-bold text-alliance-900 truncate">
                    {s.title}
                  </span>
                  <span className="block text-xs text-slate-500 truncate">{s.speaker}</span>
                </span>
                <ChevronRight className="w-4 h-4 text-alliance-600 flex-shrink-0" />
              </button>
            ))}
          </div>

          {/* Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 focus-stage">
            {upNextInSeries.map((s, idx) => (
              <RevealCard key={s.id} delayMs={idx * 60} className="focus-stage-item">
                <div
                  onClick={() => selectSermon(s)}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-soft hover:shadow-card transition-all cursor-pointer group flex items-center gap-4 p-3"
                >
                  <OptimizedImage
                    src={s.thumbnail}
                    alt={s.title}
                    sizes="120px"
                    className="w-28 h-20 rounded-xl object-cover flex-shrink-0 group-hover:scale-105 transition-transform"
                  />
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-semibold text-alliance-600">{s.date}</span>
                    <h4 className="font-bold text-alliance-900 text-sm mt-0.5 line-clamp-2 group-hover:text-alliance-700">
                      {s.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 truncate">{s.speaker}</p>
                  </div>
                </div>
              </RevealCard>
            ))}
          </div>
        </section>
      )}

      {/* Sermon Archive (Mobile Podcast List / Desktop 3-Col Grid + Speaker Pills) */}
      <section className="bg-white py-10 sm:py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-alliance-900">Sermon Archive</h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                {filteredSermons.length} messages available
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3 min-w-0">
              <div className="relative w-full sm:w-56 flex-shrink-0">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  aria-label="Search sermons"
                  placeholder="Search sermons..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full h-10 pl-9 pr-3 rounded-full bg-cream-50 border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-alliance-500"
                />
              </div>

              <RubberBandStrip innerClassName="flex items-center gap-1.5 py-0.5">
                {speakers.map(spk => {
                  const isActive = selectedSpeaker === spk;
                  return (
                    <button
                      key={spk}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedSpeaker(spk)}
                      className={`h-9 px-3.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all active:scale-95 ${
                        isActive
                          ? 'bg-alliance-600 text-white shadow-sm'
                          : 'bg-cream-50 border border-cream-200 text-slate-700 hover:border-alliance-300'
                      }`}
                    >
                      {spk === 'All' ? 'All Speakers' : spk}
                    </button>
                  );
                })}
              </RubberBandStrip>
            </div>
          </div>

          {/* Mobile Unified Podcast-Style Episode List */}
          <div className="md:hidden bg-white rounded-2xl border border-slate-200/80 shadow-soft divide-y divide-slate-100 overflow-hidden">
            {filteredSermons.map(s => {
              const isSelected = selectedSermon.id === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => selectSermon(s)}
                  className={`w-full min-h-[76px] p-3 flex items-center gap-3 text-left transition-colors ${
                    isSelected ? 'bg-alliance-50/60' : 'active:bg-cream-50'
                  }`}
                >
                  <div className="relative w-20 h-14 rounded-lg overflow-hidden flex-shrink-0">
                    <OptimizedImage
                      src={s.thumbnail}
                      alt={s.title}
                      sizes="80px"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="flex-1 min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-crimson-700 truncate">
                      {s.series}
                    </span>
                    <span className="block text-sm font-bold text-alliance-900 leading-tight truncate mt-0.5">
                      {s.title}
                    </span>
                    <span className="block text-[11px] text-slate-500 truncate mt-0.5">
                      {s.speaker} • {s.scripture}
                    </span>
                  </span>
                  {isSelected ? (
                    <span className="px-2 py-1 rounded-full bg-[#b91c1c] text-white text-[9px] font-bold uppercase tracking-wider flex-shrink-0">
                      Playing
                    </span>
                  ) : (
                    <span className="w-9 h-9 rounded-full bg-cream-100 text-alliance-700 flex items-center justify-center flex-shrink-0">
                      <Play className="w-4 h-4 ml-0.5 fill-alliance-700" />
                    </span>
                  )}
                </button>
              );
            })}
            {filteredSermons.length === 0 && (
              <div className="p-8 text-center text-xs text-slate-500">
                No sermons match your search.
              </div>
            )}
          </div>

          {/* Desktop 3-Column Visual Grid */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 focus-stage">
            {filteredSermons.map((s, idx) => {
              const isSelected = selectedSermon.id === s.id;
              return (
                <RevealCard key={s.id} delayMs={idx * 50} className="focus-stage-item">
                  <div
                    onClick={() => selectSermon(s)}
                    className={`h-full bg-cream-50 rounded-2xl overflow-hidden border transition-all cursor-pointer group flex flex-col ${
                      isSelected
                        ? 'border-alliance-600 ring-2 ring-alliance-100'
                        : 'border-cream-200 hover:border-alliance-300'
                    }`}
                  >
                    <ViewfinderFrame label={isSelected ? 'NOW PLAYING' : 'LISTEN'} className="aspect-video relative">
                      <OptimizedImage
                        src={s.thumbnail}
                        alt={s.title}
                        sizes="(max-width: 1024px) 50vw, 33vw"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                      {isSelected && (
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#b91c1c] text-white text-[10px] font-bold uppercase tracking-wider shadow-sm">
                          Now Playing
                        </span>
                      )}
                    </ViewfinderFrame>
                    <div className="p-5 space-y-2 flex-1 flex flex-col">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-crimson-700 truncate">
                          {s.series}
                        </span>
                        {s.fillInTheBlankNotes.length > 0 && (
                          <span className="px-2 py-0.5 rounded bg-white border border-cream-200 text-[10px] font-semibold text-alliance-700 whitespace-nowrap">
                            {s.fillInTheBlankNotes.length} notes
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-alliance-900 group-hover:text-alliance-600 leading-snug">
                        {s.title}
                      </h3>
                      <p className="text-slate-600 text-xs line-clamp-2 flex-1">{s.summary}</p>
                      <p className="text-xs text-slate-500 pt-1">
                        <strong>{s.speaker}</strong> • {s.scripture}
                      </p>
                    </div>
                  </div>
                </RevealCard>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
