import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Pause,
  Play,
  X
} from 'lucide-react';
import { OptimizedImage } from '../ui/OptimizedImage';
import { ViewfinderFrame } from '../ui/ViewfinderFrame';
import { RubberBandStrip, RubberBandStripHandle } from '../ui/RubberBandStrip';
import { assetUrl } from '../../utils/assetUrl';

export type GalleryCategory = 'all' | 'fellowships' | 'kids-youth' | 'outreach';

interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, 'all'>;
  tag: string;
  orientation: 'landscape' | 'portrait';
  focalClass?: string;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  // Landscape (8) — Track 1: Gatherings & Fellowships editorial carousel
  {
    id: 'youth-great',
    src: '/images/youth-fellowship.jpg',
    title: 'Youth Holding "GREAT"',
    subtitle: 'Bold faith, laughter, and worship in the next generation.',
    category: 'kids-youth',
    tag: 'Youth Fellowship',
    orientation: 'landscape',
    focalClass: 'object-[50%_35%]'
  },
  {
    id: 'kids-exterior',
    src: '/images/kids-ministry.jpg',
    title: "Children's Church at Our Sanctuary",
    subtitle: 'Growing together right outside our home in Hendrina.',
    category: 'kids-youth',
    tag: 'Kids Ministry',
    orientation: 'landscape',
    focalClass: 'object-[50%_45%]'
  },
  {
    id: 'mens-fellowship',
    src: '/images/mens-fellowship.jpg',
    title: "Mega Men's Fellowship",
    subtitle: 'Brotherhood, dignity, and iron sharpening iron.',
    category: 'fellowships',
    tag: "Men's Ministry",
    orientation: 'landscape',
    focalClass: 'object-[50%_32%]'
  },
  {
    id: 'ladies-fellowship',
    src: '/images/community-fellowship.jpg',
    title: 'Mega Ladies Fellowship',
    subtitle: 'Strength, prayer, and unity in our main sanctuary.',
    category: 'fellowships',
    tag: "Women's Ministry",
    orientation: 'landscape',
    focalClass: 'object-[50%_35%]'
  },
  {
    id: 'ladies-celebration',
    src: '/images/ladies-celebration.jpg',
    title: 'Ladies Special Day Celebration',
    subtitle: 'Joyful fellowship in colour, worship, and thanksgiving.',
    category: 'fellowships',
    tag: 'Special Event',
    orientation: 'landscape',
    focalClass: 'object-[50%_38%]'
  },
  {
    id: 'family-fun-soccer',
    src: '/images/family-fun-soccer.jpg',
    title: 'Family Fun Day Soccer & Brotherhood',
    subtitle: 'Friendly matches bringing young and old together on the field.',
    category: 'outreach',
    tag: 'Family Fun Day',
    orientation: 'landscape',
    focalClass: 'object-[50%_28%]'
  },
  {
    id: 'bokaap-vision-trip',
    src: '/images/bokaap-vision-trip.jpg',
    title: 'Sharing Our Vision Across South Africa',
    subtitle: 'Follow Jesus • Find Freedom • Discover Purpose • Make a Difference.',
    category: 'outreach',
    tag: 'Fellowship Trip',
    orientation: 'landscape',
    focalClass: 'object-[50%_38%]'
  },
  {
    id: 'civic-prayer',
    src: '/images/civic-prayer.jpg',
    title: 'Civic & Community Prayer for Hendrina',
    subtitle: 'Standing together in prayer for leaders and families in our town.',
    category: 'outreach',
    tag: 'Community Prayer',
    orientation: 'landscape',
    focalClass: 'object-[50%_32%]'
  },

  // Portrait (5) — Track 2: Moments in Focus (3:4 frames, zero clipped heads)
  {
    id: 'family-fun-sack-race',
    src: '/images/family-fun-sack-race.jpg',
    title: 'Family Fun Day Sack Race',
    subtitle: 'Friendly laughter and energy across the sports field.',
    category: 'outreach',
    tag: 'Fun Day',
    orientation: 'portrait',
    focalClass: 'object-[50%_65%]'
  },
  {
    id: 'kids-jumping-castle',
    src: '/images/kids-jumping-castle.jpg',
    title: 'Kids Jumping Castle Fun',
    subtitle: 'A joyful day built for families and children.',
    category: 'kids-youth',
    tag: 'Kids Fun',
    orientation: 'portrait',
    focalClass: 'object-[50%_32%]'
  },
  {
    id: 'kids-thumbs-up',
    src: '/images/kids-thumbs-up.jpg',
    title: 'Joyful Next Generation',
    subtitle: 'Big smiles from our Hendrina church family.',
    category: 'kids-youth',
    tag: 'NextGen',
    orientation: 'portrait',
    focalClass: 'object-[50%_22%]'
  },
  {
    id: 'health-outreach',
    src: '/images/health-outreach.jpg',
    title: 'Community Health Screening',
    subtitle: 'Serving our neighbours practically with free care.',
    category: 'outreach',
    tag: 'Outreach',
    orientation: 'portrait',
    focalClass: 'object-[50%_20%]'
  },
  {
    id: 'family-fun-fellowship',
    src: '/images/family-fun-fellowship.jpg',
    title: 'Church Family Outdoors',
    subtitle: 'Warm conversations across every generation.',
    category: 'fellowships',
    tag: 'Fellowship',
    orientation: 'portrait',
    focalClass: 'object-[50%_25%]'
  }
];

const FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'fellowships', label: 'Fellowships' },
  { id: 'kids-youth', label: 'Kids & Youth' },
  { id: 'outreach', label: 'Outreach & Fun Day' }
];

function detectActiveSlide(el: HTMLDivElement, slideCount: number): number {
  if (slideCount <= 1) return 0;
  const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
  if (maxScroll > 0 && el.scrollLeft >= maxScroll - 8) {
    return slideCount - 1;
  }
  const slides = el.querySelectorAll<HTMLElement>('[data-slide-idx]');
  let closestIdx = 0;
  let closestDist = Infinity;
  slides.forEach(slide => {
    const dist = Math.abs(slide.offsetLeft - el.scrollLeft);
    if (dist < closestDist) {
      closestDist = dist;
      closestIdx = Number(slide.dataset.slideIdx || 0);
    }
  });
  return Math.max(0, Math.min(slideCount - 1, closestIdx));
}

function scrollStripToSlide(
  strip: RubberBandStripHandle | null,
  idx: number,
  instant = false
) {
  const el = strip?.getElement();
  if (!el) return;
  const slide = el.querySelector<HTMLElement>(`[data-slide-idx="${idx}"]`);
  if (!slide) return;
  const padLeft = parseFloat(window.getComputedStyle(el).paddingLeft || '0') || 0;
  const targetLeft =
    idx === 0
      ? 0
      : Math.max(
          0,
          slide.getBoundingClientRect().left -
            el.getBoundingClientRect().left +
            el.scrollLeft -
            padLeft
        );
  el.scrollTo({ left: targetLeft, behavior: instant ? 'auto' : 'smooth' });
}

export const ChurchMediaGallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeLandscapeIdx, setActiveLandscapeIdx] = useState(0);
  const [activePortraitIdx, setActivePortraitIdx] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isHoveringLandscape, setIsHoveringLandscape] = useState(false);
  const [isHoveringPortrait, setIsHoveringPortrait] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isPageVisible, setIsPageVisible] = useState(true);

  const touchStartXRef = useRef<number | null>(null);
  const pointerDownXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);
  const landscapeStripRef = useRef<RubberBandStripHandle>(null);
  const portraitStripRef = useRef<RubberBandStripHandle>(null);
  const landscapePauseUntilRef = useRef(0);
  const portraitPauseUntilRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const onVis = () => setIsPageVisible(document.visibilityState !== 'hidden');
    onVis();
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const filteredPhotos = useMemo(() => {
    if (activeFilter === 'all') return GALLERY_PHOTOS;
    return GALLERY_PHOTOS.filter(p => p.category === activeFilter);
  }, [activeFilter]);

  const landscapePhotos = useMemo(
    () => filteredPhotos.filter(p => p.orientation === 'landscape'),
    [filteredPhotos]
  );

  const portraitPhotos = useMemo(
    () => filteredPhotos.filter(p => p.orientation === 'portrait'),
    [filteredPhotos]
  );

  const filterCounts = useMemo(
    () => ({
      all: GALLERY_PHOTOS.length,
      fellowships: GALLERY_PHOTOS.filter(p => p.category === 'fellowships').length,
      'kids-youth': GALLERY_PHOTOS.filter(p => p.category === 'kids-youth').length,
      outreach: GALLERY_PHOTOS.filter(p => p.category === 'outreach').length
    }),
    []
  );

  const goLandscape = useCallback(
    (targetIdx: number) => {
      if (landscapePhotos.length === 0) return;
      const wrapped = (targetIdx + landscapePhotos.length) % landscapePhotos.length;
      setActiveLandscapeIdx(wrapped);
      scrollStripToSlide(landscapeStripRef.current, wrapped, reducedMotion);
    },
    [landscapePhotos.length, reducedMotion]
  );

  const goPortrait = useCallback(
    (targetIdx: number) => {
      if (portraitPhotos.length === 0) return;
      const wrapped = (targetIdx + portraitPhotos.length) % portraitPhotos.length;
      setActivePortraitIdx(wrapped);
      scrollStripToSlide(portraitStripRef.current, wrapped, reducedMotion);
    },
    [portraitPhotos.length, reducedMotion]
  );

  // Track 1 gentle auto-slide (3500ms). Immune to Android synthetic mouseenter lock.
  useEffect(() => {
    if (
      !autoPlay ||
      !isPageVisible ||
      isHoveringLandscape ||
      lightboxIndex !== null ||
      landscapePhotos.length <= 1
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      if (Date.now() < landscapePauseUntilRef.current) return;
      const el = landscapeStripRef.current?.getElement();
      if (!el || el.scrollWidth <= el.clientWidth + 4) return;
      setActiveLandscapeIdx(prev => {
        const next = (prev + 1) % landscapePhotos.length;
        scrollStripToSlide(landscapeStripRef.current, next, reducedMotion);
        return next;
      });
    }, 3500);
    return () => window.clearInterval(timer);
  }, [
    autoPlay,
    isPageVisible,
    isHoveringLandscape,
    lightboxIndex,
    landscapePhotos.length,
    reducedMotion
  ]);

  // Track 2 staggered gentle auto-slide (4200ms) when track overflows horizontally.
  useEffect(() => {
    if (
      !autoPlay ||
      !isPageVisible ||
      isHoveringPortrait ||
      lightboxIndex !== null ||
      portraitPhotos.length <= 1
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      if (Date.now() < portraitPauseUntilRef.current) return;
      const el = portraitStripRef.current?.getElement();
      if (!el || el.scrollWidth <= el.clientWidth + 4) return;
      setActivePortraitIdx(prev => {
        const next = (prev + 1) % portraitPhotos.length;
        scrollStripToSlide(portraitStripRef.current, next, reducedMotion);
        return next;
      });
    }, 4200);
    return () => window.clearInterval(timer);
  }, [
    autoPlay,
    isPageVisible,
    isHoveringPortrait,
    lightboxIndex,
    portraitPhotos.length,
    reducedMotion
  ]);

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerDownXRef.current = e.clientX;
    didDragRef.current = false;
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerDownXRef.current === null) return;
    if (Math.abs(e.clientX - pointerDownXRef.current) > 8) {
      didDragRef.current = true;
    }
  };

  const handleTrackPointerEnd = () => {
    pointerDownXRef.current = null;
  };

  const openLightbox = (photoId: string) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    const idx = filteredPhotos.findIndex(p => p.id === photoId);
    if (idx >= 0) setLightboxIndex(idx);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () => {
    setLightboxIndex(prev =>
      prev === null ? null : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  };

  const showNext = () => {
    setLightboxIndex(prev => (prev === null ? null : (prev + 1) % filteredPhotos.length));
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [lightboxIndex, filteredPhotos.length]);

  const activePhoto = lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  const renderCard = (
    photo: GalleryPhoto,
    aspectClass: string,
    sizes: string,
    compact = false
  ) => (
    <ViewfinderFrame
      label="VIEW"
      onClick={() => openLightbox(photo.id)}
      className={`h-full rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-card transition-all duration-300 bg-alliance-950 cursor-pointer ${aspectClass}`}
    >
      <OptimizedImage
        src={assetUrl(photo.src)}
        alt={`${photo.title} — ${photo.subtitle}`}
        sizes={sizes}
        draggable={false}
        className={`w-full h-full object-cover select-none ${photo.focalClass || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
      />

      {/* Subtle top-right zoom affordance */}
      <div className="pointer-events-none absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-alliance-950/45 backdrop-blur-sm border border-white/20 text-white/90 flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
        <Maximize2 className="w-3.5 h-3.5" />
      </div>

      {/* Clean editorial caption pinned to bottom edge */}
      <div
        className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-alliance-950/90 via-alliance-950/45 to-transparent ${
          compact ? 'pt-10 pb-3 px-3.5' : 'pt-14 pb-4 px-5'
        }`}
      >
        <span
          className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-1.5 backdrop-blur-sm ${
            photo.category === 'outreach'
              ? 'bg-crimson-600/90 text-white'
              : 'bg-alliance-600/90 text-white'
          }`}
        >
          {photo.tag}
        </span>
        <h3
          className={`font-bold text-white leading-snug drop-shadow-sm ${
            compact ? 'text-sm' : 'text-base sm:text-lg'
          }`}
        >
          {photo.title}
        </h3>
        {!compact && (
          <p className="text-white/80 text-xs sm:text-sm leading-relaxed mt-0.5 line-clamp-2 max-w-[46ch]">
            {photo.subtitle}
          </p>
        )}
      </div>
    </ViewfinderFrame>
  );

  return (
    <section
      id="gallery"
      className="py-12 sm:py-16 lg:py-20 bg-cream-50 border-t border-cream-200 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-crimson-600 mb-2">
              <Camera className="w-3.5 h-3.5" />
              Life at Hendrina Alliance
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900 tracking-tight leading-tight">
              Moments From Our Church Family
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
              Swipe, drag, or use the arrows to browse real worship, fellowship, next-generation joy, and outreach across Hendrina &amp; KwaZamokuhle.
            </p>
          </div>

          {/* Hick's Law Compact Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter church photos by ministry"
            className="flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap no-scrollbar"
          >
            {FILTERS.map(f => {
              const isActive = activeFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(f.id);
                    setActiveLandscapeIdx(0);
                    setActivePortraitIdx(0);
                    landscapeStripRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                    portraitStripRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                  }}
                  className={`flex-shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 border ${
                    isActive
                      ? 'bg-alliance-600 text-white border-alliance-600 shadow-sm'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-alliance-300 hover:text-alliance-700'
                  }`}
                >
                  <span>{f.label}</span>
                  <span
                    className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none ${
                      isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {filterCounts[f.id]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ================================================================= */}
        {/* TRACK 1: LANDSCAPE CAROUSEL ("Gatherings & Fellowships")          */}
        {/* ================================================================= */}
        {landscapePhotos.length > 0 && (
          <div
            className="space-y-4"
            onPointerEnter={e => {
              if (e.pointerType === 'mouse') setIsHoveringLandscape(true);
            }}
            onPointerLeave={e => {
              if (e.pointerType === 'mouse') setIsHoveringLandscape(false);
            }}
          >
            {/* Header & Controls */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-alliance-700 whitespace-nowrap">
                  <span className="sm:hidden">Gatherings</span>
                  <span className="hidden sm:inline">Gatherings &amp; Fellowships</span>
                </span>
                <span className="flex-shrink-0 text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600 tabular-nums">
                  {Math.min(activeLandscapeIdx + 1, landscapePhotos.length)} / {landscapePhotos.length}
                </span>
              </div>

              {landscapePhotos.length > 1 && (
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setAutoPlay(prev => !prev)}
                    aria-label={autoPlay ? 'Pause auto-slide' : 'Resume auto-slide'}
                    className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-full text-xs font-semibold border transition-all duration-200 ${
                      autoPlay
                        ? 'bg-alliance-50 border-alliance-200 text-alliance-700 hover:bg-alliance-100'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-alliance-300 hover:text-alliance-700'
                    }`}
                  >
                    {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span className="hidden sm:inline">{autoPlay ? 'Auto' : 'Paused'}</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Previous gathering slide"
                    onClick={() => {
                      landscapePauseUntilRef.current = Date.now() + 2800;
                      goLandscape(activeLandscapeIdx - 1);
                    }}
                    className="w-10 h-10 rounded-full bg-white border border-slate-200 text-alliance-800 hover:bg-alliance-600 hover:text-white hover:border-alliance-600 active:scale-95 transition-all flex items-center justify-center shadow-sm"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next gathering slide"
                    onClick={() => {
                      landscapePauseUntilRef.current = Date.now() + 2800;
                      goLandscape(activeLandscapeIdx + 1);
                    }}
                    className="w-10 h-10 rounded-full bg-white border border-slate-200 text-alliance-800 hover:bg-alliance-600 hover:text-white hover:border-alliance-600 active:scale-95 transition-all flex items-center justify-center shadow-sm"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Sliding Track */}
            <div
              onTouchStart={() => {
                // Bounded 6s cap so swallowed touchend during vertical scroll can never lock auto-slide
                landscapePauseUntilRef.current = Date.now() + 6000;
              }}
              onTouchEnd={() => {
                landscapePauseUntilRef.current = Date.now() + 2800;
              }}
              onTouchCancel={() => {
                landscapePauseUntilRef.current = Date.now() + 2800;
              }}
              onPointerDown={handleTrackPointerDown}
              onPointerMove={handleTrackPointerMove}
              onPointerUp={handleTrackPointerEnd}
              onPointerLeave={handleTrackPointerEnd}
              className="relative"
            >
              <RubberBandStrip
                ref={landscapeStripRef}
                onScroll={el => setActiveLandscapeIdx(detectActiveSlide(el, landscapePhotos.length))}
                className="pb-2 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 scroll-smooth cursor-grab active:cursor-grabbing"
                innerClassName="relative flex gap-4 sm:gap-6 focus-stage"
              >
                {landscapePhotos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    data-slide-idx={idx}
                    className="focus-stage-item flex-shrink-0 snap-start w-[86vw] max-w-[360px] sm:max-w-none sm:w-[62%] lg:w-[calc(50%-12px)] xl:w-[calc(44%-12px)]"
                  >
                    {renderCard(
                      photo,
                      'aspect-[4/3] lg:aspect-[16/10]',
                      '(max-width: 640px) 86vw, (max-width: 1024px) 62vw, 45vw',
                      false
                    )}
                  </div>
                ))}
              </RubberBandStrip>
            </div>

            {/* Progress Dots */}
            {landscapePhotos.length > 1 && (
              <div
                aria-label="Gatherings slide pagination"
                className="flex items-center justify-center gap-0.5 pt-1"
              >
                {landscapePhotos.map((photo, idx) => {
                  const isActive = idx === activeLandscapeIdx;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      aria-label={`Go to slide ${idx + 1}: ${photo.title}`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={() => goLandscape(idx)}
                      className="p-1.5 group/dot focus:outline-none"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'w-7 bg-alliance-600'
                            : 'w-2 bg-slate-300 group-hover/dot:bg-alliance-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ================================================================= */}
        {/* TRACK 2: PORTRAIT CAROUSEL ("Moments in Focus")                   */}
        {/* ================================================================= */}
        {portraitPhotos.length > 0 && (
          <div
            className={landscapePhotos.length > 0 ? 'mt-10 sm:mt-12 space-y-4' : 'space-y-4'}
            onPointerEnter={e => {
              if (e.pointerType === 'mouse') setIsHoveringPortrait(true);
            }}
            onPointerLeave={e => {
              if (e.pointerType === 'mouse') setIsHoveringPortrait(false);
            }}
          >
            {/* Header & Controls */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-alliance-700 whitespace-nowrap">
                  Moments in Focus
                </span>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600 tabular-nums">
                  {Math.min(activePortraitIdx + 1, portraitPhotos.length)} / {portraitPhotos.length}
                </span>
              </div>
              <div className="hidden sm:block h-px flex-1 bg-cream-200" />
              {portraitPhotos.length > 1 && (
                <div className="flex items-center gap-2 ml-auto flex-shrink-0">
                  <button
                    type="button"
                    aria-label="Previous portrait slide"
                    onClick={() => {
                      portraitPauseUntilRef.current = Date.now() + 2800;
                      goPortrait(activePortraitIdx - 1);
                    }}
                    className="w-10 h-10 rounded-full bg-white border border-slate-200 text-alliance-800 hover:bg-[#b91c1c] hover:text-white hover:border-[#b91c1c] active:scale-95 transition-all flex items-center justify-center shadow-sm"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next portrait slide"
                    onClick={() => {
                      portraitPauseUntilRef.current = Date.now() + 2800;
                      goPortrait(activePortraitIdx + 1);
                    }}
                    className="w-10 h-10 rounded-full bg-white border border-slate-200 text-alliance-800 hover:bg-[#b91c1c] hover:text-white hover:border-[#b91c1c] active:scale-95 transition-all flex items-center justify-center shadow-sm"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {/* Sliding Track */}
            <div
              onTouchStart={() => {
                portraitPauseUntilRef.current = Date.now() + 6000;
              }}
              onTouchEnd={() => {
                portraitPauseUntilRef.current = Date.now() + 2800;
              }}
              onTouchCancel={() => {
                portraitPauseUntilRef.current = Date.now() + 2800;
              }}
              onPointerDown={handleTrackPointerDown}
              onPointerMove={handleTrackPointerMove}
              onPointerUp={handleTrackPointerEnd}
              onPointerLeave={handleTrackPointerEnd}
            >
              <RubberBandStrip
                ref={portraitStripRef}
                onScroll={el => setActivePortraitIdx(detectActiveSlide(el, portraitPhotos.length))}
                className="pb-2 snap-x snap-mandatory -mx-4 px-4 sm:mx-0 sm:px-0 scroll-smooth cursor-grab active:cursor-grabbing"
                innerClassName="relative flex gap-3.5 sm:gap-4 focus-stage"
              >
                {portraitPhotos.map((photo, idx) => (
                  <div
                    key={photo.id}
                    data-slide-idx={idx}
                    className="focus-stage-item flex-shrink-0 snap-start w-[66vw] max-w-[250px] sm:max-w-none sm:w-[245px] lg:w-[265px]"
                  >
                    {renderCard(
                      photo,
                      'aspect-[3/4]',
                      '(max-width: 640px) 66vw, 265px',
                      true
                    )}
                  </div>
                ))}
              </RubberBandStrip>
            </div>

            {/* Progress Dots */}
            {portraitPhotos.length > 1 && (
              <div
                aria-label="Moments in Focus slide pagination"
                className="flex items-center justify-center gap-0.5 pt-1"
              >
                {portraitPhotos.map((photo, idx) => {
                  const isActive = idx === activePortraitIdx;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      aria-label={`Go to portrait slide ${idx + 1}: ${photo.title}`}
                      aria-current={isActive ? 'true' : undefined}
                      onClick={() => goPortrait(idx)}
                      className="p-1.5 group/dot focus:outline-none"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all duration-300 ${
                          isActive
                            ? 'w-7 bg-[#b91c1c]'
                            : 'w-2 bg-slate-300 group-hover/dot:bg-crimson-300'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>

      {/* =================================================================== */}
      {/* FULLSCREEN SWIPEABLE LIGHTBOX                                       */}
      {/* =================================================================== */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
          onTouchStart={e => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={e => {
            if (touchStartXRef.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
            const delta = endX - touchStartXRef.current;
            touchStartXRef.current = null;
            if (Math.abs(delta) > 45) {
              if (delta > 0) showPrev();
              else showNext();
            }
          }}
          className="fixed inset-0 z-[70] bg-alliance-950/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6 animate-fadeIn"
        >
          {/* Top Bar */}
          <div
            onClick={e => e.stopPropagation()}
            className="w-full max-w-5xl flex items-center justify-between mb-3 px-1"
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/80">
              <span className="px-2.5 py-1 rounded-full bg-white/10 text-white">
                {lightboxIndex + 1} / {filteredPhotos.length}
              </span>
              <span className="hidden sm:inline">{activePhoto.tag}</span>
            </span>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Close photo viewer"
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/15"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Image Stage */}
          <div
            onClick={e => e.stopPropagation()}
            className="relative flex items-center justify-center w-full max-w-5xl flex-1 min-h-0"
          >
            {filteredPhotos.length > 1 && (
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous photo"
                className="hidden sm:flex absolute left-0 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white items-center justify-center transition-colors border border-white/15 backdrop-blur-sm"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <img
              src={assetUrl(activePhoto.src)}
              alt={activePhoto.title}
              className="max-h-[72vh] max-w-[92vw] sm:max-w-[calc(100%-7rem)] w-auto h-auto object-contain rounded-2xl shadow-2xl border border-white/10"
            />

            {filteredPhotos.length > 1 && (
              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="hidden sm:flex absolute right-0 z-10 w-11 h-11 rounded-full bg-white/10 hover:bg-white/25 text-white items-center justify-center transition-colors border border-white/15 backdrop-blur-sm"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>

          {/* Caption & Mobile Nav Controls */}
          <div
            onClick={e => e.stopPropagation()}
            className="w-full max-w-2xl mt-4 text-center space-y-3"
          >
            <div>
              <span
                className={`inline-block sm:hidden rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider mb-1.5 ${
                  activePhoto.category === 'outreach'
                    ? 'bg-crimson-600 text-white'
                    : 'bg-alliance-600 text-white'
                }`}
              >
                {activePhoto.tag}
              </span>
              <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">
                {activePhoto.title}
              </h3>
              <p className="text-white/75 text-xs sm:text-sm mt-1">
                {activePhoto.subtitle}
              </p>
            </div>

            {filteredPhotos.length > 1 && (
              <div className="flex sm:hidden items-center justify-center gap-4 pt-1">
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photo"
                  className="w-11 h-11 rounded-full bg-white/10 active:bg-white/25 text-white flex items-center justify-center border border-white/15"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-[11px] font-medium text-white/60">
                  Swipe left or right
                </span>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="w-11 h-11 rounded-full bg-white/10 active:bg-white/25 text-white flex items-center justify-center border border-white/15"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
