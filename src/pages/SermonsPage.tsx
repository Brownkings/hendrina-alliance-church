import React, { useState } from 'react';
import {
  Play,
  Pause,
  Video,
  Headphones,
  BookOpen,
  User,
  Tag,
  Info,
  CheckCircle,
  EyeOff,
  RotateCcw,
  Printer,
  Search,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { Sermon } from '../types';
import { ViewfinderFrame } from '../components/ui/ViewfinderFrame';
import { SwellingRing } from '../components/ui/SwellingRing';
import { ResizingBlankInput, DrawnInput, DrawnSelect } from '../components/ui/FormFields';
import { RevealCard } from '../components/ui/RevealCard';
import { OptimizedImage } from '../components/ui/OptimizedImage';
import { RubberBandStrip } from '../components/ui/RubberBandStrip';
import { BlurIconSwap } from '../components/ui/BlurIconSwap';
import { SuccessPulse } from '../components/ui/SuccessPulse';
import { useInteractionFrequency } from '../hooks/useInteractionFrequency';

interface SermonsPageProps {
  onPlanVisit: () => void;
}

export const SermonsPage: React.FC<SermonsPageProps> = () => {
  const {
    sermons,
    featureFlags,
    sermonNotesAnswers,
    setSermonNoteAnswer,
    resetSermonNotes
  } = useChurch();

  const [selectedSermon, setSelectedSermon] = useState<Sermon>(
    sermons.find(s => s.isFeatured) || sermons[0]
  );
  const [mediaMode, setMediaMode] = useState<'video' | 'audio'>('video');
  const [activeTab, setActiveTab] = useState<'info' | 'scripture' | 'speaker' | 'topic'>('info');
  const [showCheck, setShowCheck] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpeaker, setSelectedSpeaker] = useState('All');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [savePulseKey, setSavePulseKey] = useState(0);
  const tabFreq = useInteractionFrequency('sermon-tabs');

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
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      s.title.toLowerCase().includes(q) ||
      s.scripture.toLowerCase().includes(q) ||
      s.series.toLowerCase().includes(q) ||
      s.topic.toLowerCase().includes(q);
    const matchesSpeaker = selectedSpeaker === 'All' || s.speaker === selectedSpeaker;
    return matchesSearch && matchesSpeaker;
  });

  return (
    <div className="bg-cream-50 min-h-screen">
      {/* Header */}
      <section className="bg-alliance-poly text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            Sermon Library &amp; Notes
          </h1>
          <p className="text-alliance-100 text-base sm:text-lg font-normal">
            Watch, listen, and follow along with interactive fill-in-the-blank sermon notes.
          </p>
        </div>
      </section>

      {/* Featured Sermon Player */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-16">
        <div className="bg-white rounded-2xl shadow-card overflow-hidden border border-slate-200/80">
          {/* Format Toggle Bar */}
          <div className="bg-alliance-900 px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 text-white">
            <div className="flex items-center rounded-lg bg-alliance-950/60 p-1">
              <button
                type="button"
                onClick={() => setMediaMode('video')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  mediaMode === 'video' ? 'bg-white text-alliance-900' : 'text-alliance-100 hover:text-white'
                }`}
              >
                <Video className="w-3.5 h-3.5" />
                <span>Sermon Video</span>
              </button>
              <button
                type="button"
                onClick={() => setMediaMode('audio')}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-xs font-semibold transition-all ${
                  mediaMode === 'audio' ? 'bg-white text-alliance-900' : 'text-alliance-100 hover:text-white'
                }`}
              >
                <Headphones className="w-3.5 h-3.5" />
                <span>Sermon Audio</span>
              </button>
            </div>

            <span className="px-3 py-1 rounded-full bg-white/15 text-alliance-100 text-xs font-medium">
              {selectedSermon.date}
            </span>
          </div>

          {/* Player Body */}
          {mediaMode === 'video' ? (
            <ViewfinderFrame label="PLAY MESSAGE" className="aspect-video w-full bg-alliance-950 cursor-pointer">
              <OptimizedImage
                src={selectedSermon.thumbnail}
                alt={selectedSermon.title}
                priority
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="w-full h-full object-cover opacity-85 group-hover:scale-102 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-alliance-950/45 flex flex-col items-center justify-center text-center p-6">
                <SwellingRing color="white" mode="always" rounded="full">
                  <div className="w-20 h-20 rounded-full bg-white text-alliance-700 flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform">
                    <Play className="w-9 h-9 ml-1 fill-alliance-700" />
                  </div>
                </SwellingRing>
                <h2 className="text-xl sm:text-3xl font-bold text-white mt-6">
                  {selectedSermon.title}
                </h2>
                <p className="text-alliance-100 text-sm font-medium mt-1">
                  {selectedSermon.speaker} • {selectedSermon.scripture}
                </p>
              </div>
            </ViewfinderFrame>
          ) : (
            <div className="p-10 text-white bg-gradient-to-br from-alliance-900 to-alliance-800 flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-2xl bg-white/15 flex items-center justify-center mb-4">
                <Headphones className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-1">{selectedSermon.title}</h2>
              <p className="text-alliance-200 text-sm mb-6">
                {selectedSermon.speaker} • Audio Edition
              </p>
              <div className="w-full max-w-md space-y-3">
                <div className="flex justify-between text-xs text-alliance-200">
                  <span>12:45</span>
                  <span>42:18</span>
                </div>
                <div className="w-full h-2 bg-alliance-950/60 rounded-full overflow-hidden">
                  <div className="h-full w-1/3 bg-white rounded-full" />
                </div>
                <SwellingRing
                  color="white"
                  mode={isPlayingAudio ? 'always' : 'hover'}
                  rounded="full"
                  className="mt-2 mx-auto"
                >
                  <button
                    type="button"
                    aria-label={isPlayingAudio ? 'Pause sermon audio' : 'Play sermon audio'}
                    onClick={() => setIsPlayingAudio(!isPlayingAudio)}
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
              </div>
            </div>
          )}

          {/* Metadata Tabs (Progressive Disclosure) */}
          <div className="p-6 sm:p-8 border-b border-slate-100">
            <RubberBandStrip innerClassName="flex border-b border-slate-200 gap-6 mb-6 min-w-max">
              {(
                [
                  { id: 'info', label: 'Info & Summary', icon: Info },
                  { id: 'scripture', label: 'Scripture', icon: BookOpen },
                  { id: 'speaker', label: 'Speaker', icon: User },
                  { id: 'topic', label: 'Topic & Series', icon: Tag }
                ] as const
              ).map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      tabFreq.record();
                      setActiveTab(tab.id);
                    }}
                    style={{ transitionDuration: `${tabFreq.durationMs(180)}ms` }}
                    className={`min-h-[44px] pb-3 text-sm font-semibold flex items-center gap-1.5 border-b-2 transition-all whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'border-[#b91c1c] text-alliance-800'
                        : 'border-transparent text-slate-500 hover:text-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </RubberBandStrip>

            {activeTab === 'info' && (
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-alliance-900">{selectedSermon.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed max-w-[70ch]">
                  {selectedSermon.fullDescription}
                </p>
              </div>
            )}

            {activeTab === 'scripture' && (
              <div className="p-4 rounded-xl bg-alliance-50 border border-alliance-100">
                <span className="text-xs font-bold uppercase tracking-wider text-alliance-600 block mb-1">
                  Anchor Passage
                </span>
                <p className="text-lg font-bold text-alliance-900">{selectedSermon.scripture}</p>
              </div>
            )}

            {activeTab === 'speaker' && (
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-alliance-600 text-white flex items-center justify-center font-bold text-lg">
                  {selectedSermon.speaker.charAt(0)}
                </div>
                <div>
                  <h4 className="text-lg font-bold text-alliance-900">{selectedSermon.speaker}</h4>
                  <p className="text-sm font-medium text-crimson-700">{selectedSermon.speakerRole}</p>
                </div>
              </div>
            )}

            {activeTab === 'topic' && (
              <div className="flex flex-wrap gap-2">
                <span className="px-3.5 py-1.5 rounded-full bg-alliance-50 text-alliance-700 text-xs font-semibold">
                  Series: {selectedSermon.series}
                </span>
                <span className="px-3.5 py-1.5 rounded-full bg-crimson-50 text-crimson-700 text-xs font-semibold">
                  Topic: {selectedSermon.topic}
                </span>
              </div>
            )}
          </div>

          {/* Interactive Fill-in-the-Blank Notes (Zeigarnik + Goal-Gradient + Resizing Field + Drawn Focus Line) */}
          {featureFlags.enableFillInTheBlankNotes && (
            <div className="p-6 sm:p-8 bg-cream-50">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <h3 className="text-xl font-bold text-alliance-900 flex flex-wrap items-center gap-2">
                    <Sparkles className="w-5 h-5 text-alliance-600" />
                    <span>Fill-in-the-Blank Sermon Notes</span>
                    {savePulseKey > 0 && (
                      <SuccessPulse triggerKey={savePulseKey} tone="emerald" rounded="full">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-semibold">
                          <CheckCircle className="w-3 h-3" />
                          <span>Saved</span>
                        </span>
                      </SuccessPulse>
                    )}
                  </h3>
                  <p className="text-xs text-slate-600 mt-0.5">
                    Type straight into the blanks — fields expand as you write and save automatically.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCheck(!showCheck)}
                    className={`min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors active:scale-95 ${
                      showCheck
                        ? 'bg-alliance-600 text-white'
                        : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <BlurIconSwap
                      active={showCheck}
                      idleIcon={<CheckCircle className="w-4 h-4" />}
                      activeIcon={<EyeOff className="w-4 h-4" />}
                      className="w-4 h-4"
                    />
                    <span>{showCheck ? 'Hide Check' : 'Check Answers'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    aria-label="Print Notes"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 active:scale-95 transition-all"
                    title="Print Notes"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetSermonNotes(selectedSermon.id);
                      setShowCheck(false);
                      setSavePulseKey(0);
                    }}
                    aria-label="Reset Notes"
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 active:scale-95 transition-all"
                    title="Reset"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Zeigarnik & Goal-Gradient Live Progress Bar */}
              <div className="mb-5">
                <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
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

              <div className="bg-white rounded-xl p-6 border border-slate-200/80 space-y-4">
                {selectedSermon.fillInTheBlankNotes.map(note => {
                  const currentVal = userAnswers[note.id] || '';
                  const isCorrect =
                    currentVal.trim().toLowerCase() === note.blankAnswer.trim().toLowerCase();
                  const status =
                    showCheck && currentVal ? (isCorrect ? 'correct' : 'wrong') : 'idle';
                  return (
                    <div
                      key={note.id}
                      className="text-sm sm:text-base text-slate-800 leading-loose flex flex-wrap items-baseline gap-1.5 pb-3 border-b border-slate-100 last:border-none last:pb-0"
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
            </div>
          )}
        </div>
      </section>

      {/* Up Next (Uniform Connectedness) */}
      {upNextInSeries.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <h3 className="text-2xl font-bold text-alliance-900 mb-6">
            Up Next in "{selectedSermon.series}"
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 focus-stage">
            {upNextInSeries.map((s, idx) => (
              <RevealCard key={s.id} delayMs={idx * 60} className="focus-stage-item">
                <div
                  onClick={() => {
                    setSelectedSermon(s);
                    setShowCheck(false);
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-soft hover:shadow-card transition-all cursor-pointer group"
                >
                  <ViewfinderFrame label="WATCH NEXT" className="aspect-video">
                    <OptimizedImage
                      src={s.thumbnail}
                      alt={s.title}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </ViewfinderFrame>
                  <div className="p-5">
                    <span className="text-xs font-semibold text-alliance-600">{s.date}</span>
                    <h4 className="font-bold text-alliance-900 text-lg mt-1 group-hover:text-alliance-600">
                      {s.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                      <span>{s.speaker}</span>
                      <ChevronRight className="w-3.5 h-3.5 ml-auto" />
                    </p>
                  </div>
                </div>
              </RevealCard>
            ))}
          </div>
        </section>
      )}

      {/* Full Archive */}
      <section className="bg-white py-12 sm:py-16 lg:py-20 border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <h2 className="text-3xl font-bold text-alliance-900">Sermon Archive</h2>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-52">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 z-10 pointer-events-none" />
                <DrawnInput
                  placeholder="Search sermons..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="pl-9"
                />
              </div>
              <div className="w-48">
                <DrawnSelect
                  aria-label="Filter sermons by speaker"
                  value={selectedSpeaker}
                  onChange={e => setSelectedSpeaker(e.target.value)}
                >
                  {speakers.map(spk => (
                    <option key={spk} value={spk}>
                      {spk === 'All' ? 'All Speakers' : spk}
                    </option>
                  ))}
                </DrawnSelect>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 focus-stage">
            {filteredSermons.map((s, idx) => (
              <RevealCard key={s.id} delayMs={idx * 55} className="focus-stage-item">
                <div
                  onClick={() => {
                    setSelectedSermon(s);
                    setShowCheck(false);
                    window.scrollTo({ top: 180, behavior: 'smooth' });
                  }}
                  className={`h-full bg-cream-50 rounded-2xl overflow-hidden border transition-all cursor-pointer group ${
                    selectedSermon.id === s.id
                      ? 'border-alliance-600 ring-2 ring-alliance-100'
                      : 'border-cream-200 hover:border-alliance-300'
                  }`}
                >
                  <ViewfinderFrame label="LISTEN" className="aspect-video">
                    <OptimizedImage
                      src={s.thumbnail}
                      alt={s.title}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                  </ViewfinderFrame>
                  <div className="p-5 space-y-2">
                    <span className="text-xs font-semibold text-crimson-700">{s.series}</span>
                    <h3 className="text-lg font-bold text-alliance-900 group-hover:text-alliance-600">
                      {s.title}
                    </h3>
                    <p className="text-slate-600 text-xs line-clamp-2">{s.summary}</p>
                    <p className="text-xs text-slate-500 pt-1">
                      <strong>{s.speaker}</strong> • {s.scripture}
                    </p>
                  </div>
                </div>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
