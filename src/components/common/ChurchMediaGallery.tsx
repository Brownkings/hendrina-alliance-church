import React, { useEffect, useImperativeHandle, useMemo, useRef, useState } from 'react';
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
  // Landscape (8) — Track 1: glides smoothly LEFT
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

  // Portrait (5) — Track 2: glides smoothly RIGHT (opposing ribbon)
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

interface GlidingTrackHandle {
  nudge: (deltaPx: number) => void;
  reset: () => void;
}

interface GlidingTrackProps {
  photos: GalleryPhoto[];
  baseSpeed: number; // +px/s moves left, -px/s moves right
  paused: boolean;
  gapClass: string;
  gapPx: number;
  slideClassName: string;
  aspectClass: string;
  sizes: string;
  compact?: boolean;
  trackLabel: string;
  onOpenPhoto: (photoId: string) => void;
}

const GlidingTrack = React.forwardRef<GlidingTrackHandle, GlidingTrackProps>(
  (
    {
      photos,
      baseSpeed,
      paused,
      gapClass,
      gapPx,
      slideClassName,
      aspectClass,
      sizes,
      compact = false,
      trackLabel,
      onOpenPhoto
    },
    ref
  ) => {
    const trackRef = useRef<HTMLDivElement | null>(null);
    const firstSetRef = useRef<HTMLDivElement | null>(null);
    const halfWidthRef = useRef(0);
    const offsetRef = useRef(0);
    const currentSpeedRef = useRef(paused ? 0 : baseSpeed);
    const momentumVelRef = useRef(0);
    const impulseRef = useRef(0);
    const isHoveringRef = useRef(false);
    const isDraggingRef = useRef(false);
    const pausedPropRef = useRef(paused);
    const baseSpeedRef = useRef(baseSpeed);
    const didDragRef = useRef(false);

    pausedPropRef.current = paused;
    baseSpeedRef.current = baseSpeed;

    const shouldLoop = photos.length >= 2;

    const dragRef = useRef<{
      active: boolean;
      mode: 'none' | 'touch' | 'mouse';
      startX: number;
      startY: number;
      lastX: number;
      lastTime: number;
      axisLock: 'none' | 'x' | 'y';
      dragVel: number;
    }>({
      active: false,
      mode: 'none',
      startX: 0,
      startY: 0,
      lastX: 0,
      lastTime: 0,
      axisLock: 'none',
      dragVel: 0
    });

    const applyTransform = () => {
      const el = trackRef.current;
      if (!el) return;
      el.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
    };

    const wrapOffset = () => {
      const hw = halfWidthRef.current;
      if (hw <= 0) return;
      while (offsetRef.current >= hw) offsetRef.current -= hw;
      while (offsetRef.current < 0) offsetRef.current += hw;
    };

    useImperativeHandle(ref, () => ({
      nudge: (deltaPx: number) => {
        impulseRef.current += deltaPx;
      },
      reset: () => {
        offsetRef.current = 0;
        momentumVelRef.current = 0;
        impulseRef.current = 0;
        applyTransform();
      }
    }));

    // Measure exact loop width dynamically with ResizeObserver
    useEffect(() => {
      const firstSet = firstSetRef.current;
      if (!firstSet || !shouldLoop) {
        halfWidthRef.current = 0;
        offsetRef.current = 0;
        applyTransform();
        return;
      }

      const measure = () => {
        const w = firstSet.offsetWidth;
        if (w > 0) {
          halfWidthRef.current = w + gapPx;
          // Start reverse track offset partway so the right ribbon feels immediately full
          if (offsetRef.current === 0 && baseSpeedRef.current < 0) {
            offsetRef.current = halfWidthRef.current * 0.45;
          }
          wrapOffset();
          applyTransform();
        }
      };

      measure();
      const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
      ro?.observe(firstSet);
      window.addEventListener('resize', measure);
      return () => {
        ro?.disconnect();
        window.removeEventListener('resize', measure);
      };
    }, [photos, gapPx, shouldLoop]);

    // 60/120fps continuous GPU gliding loop (zero React re-renders per frame)
    useEffect(() => {
      if (!shouldLoop) return;
      let rafId = 0;
      let lastTs = performance.now();

      const tick = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
        lastTs = now;

        const hw = halfWidthRef.current;
        if (hw > 0) {
          if (!isDraggingRef.current) {
            const targetSpeed =
              pausedPropRef.current || isHoveringRef.current ? 0 : baseSpeedRef.current;
            // Smooth ease-in/ease-out velocity lerp
            currentSpeedRef.current +=
              (targetSpeed - currentSpeedRef.current) * Math.min(1, dt * 6);

            // Smooth momentum decay after touch swipe / mouse drag
            if (Math.abs(momentumVelRef.current) > 0.5) {
              offsetRef.current += momentumVelRef.current * dt;
              momentumVelRef.current *= Math.pow(0.06, dt);
            } else {
              momentumVelRef.current = 0;
            }

            // Smooth cushioned nudge impulse from Prev/Next buttons
            if (Math.abs(impulseRef.current) > 0.4) {
              const step = impulseRef.current * Math.min(1, dt * 6.5);
              offsetRef.current += step;
              impulseRef.current -= step;
            } else {
              impulseRef.current = 0;
            }

            offsetRef.current += currentSpeedRef.current * dt;
            wrapOffset();
            applyTransform();
          }
        }

        rafId = window.requestAnimationFrame(tick);
      };

      rafId = window.requestAnimationFrame(tick);
      return () => window.cancelAnimationFrame(rafId);
    }, [shouldLoop]);

    // Touch handlers — strictly vertical-scroll safe on Android/iOS
    const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
      if (!shouldLoop || e.touches.length !== 1) return;
      const t = e.touches[0];
      didDragRef.current = false;
      momentumVelRef.current = 0;
      impulseRef.current = 0;
      dragRef.current = {
        active: true,
        mode: 'touch',
        startX: t.clientX,
        startY: t.clientY,
        lastX: t.clientX,
        lastTime: performance.now(),
        axisLock: 'none',
        dragVel: 0
      };
    };

    const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
      const d = dragRef.current;
      if (!d.active || d.mode !== 'touch' || e.touches.length !== 1) return;
      const t = e.touches[0];
      const totalDx = t.clientX - d.startX;
      const totalDy = t.clientY - d.startY;

      if (d.axisLock === 'none') {
        if (Math.abs(totalDx) < 6 && Math.abs(totalDy) < 6) return;
        d.axisLock = Math.abs(totalDy) > Math.abs(totalDx) ? 'y' : 'x';
        if (d.axisLock === 'x') {
          isDraggingRef.current = true;
        }
      }

      if (d.axisLock === 'y') return;

      if (Math.abs(totalDx) > 8) didDragRef.current = true;

      const now = performance.now();
      const dt = Math.max(0.008, (now - d.lastTime) / 1000);
      const dx = t.clientX - d.lastX;
      d.lastX = t.clientX;
      d.lastTime = now;

      const instantVel = -dx / dt;
      d.dragVel = d.dragVel * 0.6 + instantVel * 0.4;

      offsetRef.current -= dx;
      wrapOffset();
      applyTransform();
    };

    const endTouch = () => {
      const d = dragRef.current;
      if (!d.active || d.mode !== 'touch') return;
      if (d.axisLock === 'x') {
        momentumVelRef.current = Math.max(-950, Math.min(950, d.dragVel));
      }
      d.active = false;
      d.mode = 'none';
      d.axisLock = 'none';
      isDraggingRef.current = false;
    };

    // Mouse drag handlers (desktop only — never hijack touch taps)
    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (!shouldLoop || e.pointerType !== 'mouse' || e.button !== 0) return;
      didDragRef.current = false;
      momentumVelRef.current = 0;
      impulseRef.current = 0;
      isDraggingRef.current = true;
      dragRef.current = {
        active: true,
        mode: 'mouse',
        startX: e.clientX,
        startY: e.clientY,
        lastX: e.clientX,
        lastTime: performance.now(),
        axisLock: 'x',
        dragVel: 0
      };
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      const d = dragRef.current;
      if (!d.active || d.mode !== 'mouse' || e.pointerType !== 'mouse') return;
      const totalDx = e.clientX - d.startX;
      if (Math.abs(totalDx) > 8) didDragRef.current = true;

      const now = performance.now();
      const dt = Math.max(0.008, (now - d.lastTime) / 1000);
      const dx = e.clientX - d.lastX;
      d.lastX = e.clientX;
      d.lastTime = now;

      const instantVel = -dx / dt;
      d.dragVel = d.dragVel * 0.6 + instantVel * 0.4;

      offsetRef.current -= dx;
      wrapOffset();
      applyTransform();
    };

    const endMouse = (e: React.PointerEvent<HTMLDivElement>) => {
      const d = dragRef.current;
      if (!d.active || d.mode !== 'mouse' || e.pointerType !== 'mouse') return;
      momentumVelRef.current = Math.max(-950, Math.min(950, d.dragVel));
      d.active = false;
      d.mode = 'none';
      isDraggingRef.current = false;
    };

    const handleCardClick = (photoId: string) => {
      if (didDragRef.current) {
        didDragRef.current = false;
        return;
      }
      onOpenPhoto(photoId);
    };

    const renderPhotoCard = (photo: GalleryPhoto) => (
      <div key={photo.id} className={`flex-shrink-0 ${slideClassName}`}>
        <ViewfinderFrame
          label="VIEW"
          onClick={() => handleCardClick(photo.id)}
          className={`h-full rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-card transition-shadow duration-300 bg-alliance-950 cursor-pointer ${aspectClass}`}
        >
          <OptimizedImage
            src={assetUrl(photo.src)}
            alt={`${photo.title} — ${photo.subtitle}`}
            sizes={sizes}
            lazy={false}
            draggable={false}
            className={`w-full h-full object-cover select-none ${photo.focalClass || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
          />

          {/* Subtle top-right zoom affordance */}
          <div className="pointer-events-none absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-alliance-950/45 backdrop-blur-sm border border-white/20 text-white/90 flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
            <Maximize2 className="w-3.5 h-3.5" />
          </div>

          {/* Crisp bottom-edge editorial caption */}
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
      </div>
    );

    if (!shouldLoop) {
      return (
        <div className="flex flex-wrap gap-4">
          {photos.map(photo => renderPhotoCard(photo))}
        </div>
      );
    }

    return (
      <div
        role="region"
        aria-label={trackLabel}
        onPointerEnter={e => {
          if (e.pointerType === 'mouse') isHoveringRef.current = true;
        }}
        onPointerLeave={e => {
          if (e.pointerType === 'mouse') {
            isHoveringRef.current = false;
            endMouse(e);
          }
        }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={endTouch}
        onTouchCancel={endTouch}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endMouse}
        onPointerCancel={endMouse}
        style={{ touchAction: 'pan-y' }}
        className="relative overflow-hidden -mx-4 sm:mx-0 select-none cursor-grab active:cursor-grabbing py-1"
      >
        {/* Soft left & right fade masks on tablet/desktop */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-14 z-20 bg-gradient-to-r from-cream-50 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-14 z-20 bg-gradient-to-l from-cream-50 to-transparent"
        />

        <div
          ref={trackRef}
          data-glide-track="true"
          style={{ willChange: 'transform', transform: 'translate3d(0, 0, 0)' }}
          className={`flex w-max ${gapClass}`}
        >
          {/* Set 1 (primary accessible set) */}
          <div ref={firstSetRef} className={`flex flex-shrink-0 ${gapClass} pl-4 sm:pl-0`}>
            {photos.map(photo => renderPhotoCard(photo))}
          </div>

          {/* Set 2 (seamless loop clone, hidden from screen readers) */}
          <div aria-hidden="true" className={`flex flex-shrink-0 ${gapClass}`}>
            {photos.map(photo => renderPhotoCard(photo))}
          </div>
        </div>
      </div>
    );
  }
);

GlidingTrack.displayName = 'GlidingTrack';

export const ChurchMediaGallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isGliding, setIsGliding] = useState(true);
  const [isPageVisible, setIsPageVisible] = useState(true);
  const touchStartXRef = useRef<number | null>(null);
  const landscapeTrackRef = useRef<GlidingTrackHandle>(null);
  const portraitTrackRef = useRef<GlidingTrackHandle>(null);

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

  const effectivePaused = !isGliding || !isPageVisible || lightboxIndex !== null;

  const openLightbox = (photoId: string) => {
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
              Swipe, drag, or tap any photo to zoom into worship, fellowship, next-generation joy, and outreach across Hendrina &amp; KwaZamokuhle.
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
                    landscapeTrackRef.current?.reset();
                    portraitTrackRef.current?.reset();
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
        {/* TRACK 1: CONTINUOUS LEFT-GLIDING LANDSCAPE RIBBON                 */}
        {/* ================================================================= */}
        {landscapePhotos.length > 0 && (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-alliance-700 whitespace-nowrap">
                  <span className="sm:hidden">Gatherings</span>
                  <span className="hidden sm:inline">Gatherings &amp; Fellowships</span>
                </span>
                <span className="flex-shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                  {landscapePhotos.length} photos
                </span>
              </div>

              {landscapePhotos.length >= 2 && (
                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsGliding(prev => !prev)}
                    aria-label={isGliding ? 'Pause smooth glide' : 'Resume smooth glide'}
                    className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-full text-xs font-semibold border transition-all duration-200 ${
                      isGliding
                        ? 'bg-alliance-50 border-alliance-200 text-alliance-700 hover:bg-alliance-100'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-alliance-300 hover:text-alliance-700'
                    }`}
                  >
                    {isGliding ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span className="hidden sm:inline">{isGliding ? 'Gliding' : 'Paused'}</span>
                  </button>
                  <button
                    type="button"
                    aria-label="Glide gatherings left"
                    onClick={() => landscapeTrackRef.current?.nudge(-360)}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200 text-alliance-800 hover:bg-alliance-600 hover:text-white hover:border-alliance-600 active:scale-95 transition-all flex items-center justify-center shadow-sm"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Glide gatherings right"
                    onClick={() => landscapeTrackRef.current?.nudge(360)}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200 text-alliance-800 hover:bg-alliance-600 hover:text-white hover:border-alliance-600 active:scale-95 transition-all flex items-center justify-center shadow-sm"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              )}
            </div>

            <GlidingTrack
              ref={landscapeTrackRef}
              photos={landscapePhotos}
              baseSpeed={34}
              paused={effectivePaused}
              gapClass="gap-5"
              gapPx={20}
              slideClassName="w-[82vw] max-w-[340px] sm:max-w-none sm:w-[440px] lg:w-[500px]"
              aspectClass="aspect-[4/3] lg:aspect-[16/10]"
              sizes="(max-width: 640px) 82vw, (max-width: 1024px) 440px, 500px"
              trackLabel="Gatherings and Fellowships photo ribbon"
              onOpenPhoto={openLightbox}
            />
          </div>
        )}

        {/* ================================================================= */}
        {/* TRACK 2: CONTINUOUS RIGHT-GLIDING PORTRAIT RIBBON                 */}
        {/* ================================================================= */}
        {portraitPhotos.length > 0 && (
          <div className={landscapePhotos.length > 0 ? 'mt-10 sm:mt-12 space-y-3.5' : 'space-y-3.5'}>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-alliance-700 whitespace-nowrap">
                  Moments in Focus
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-slate-600">
                  {portraitPhotos.length} photos
                </span>
              </div>
              <div className="hidden sm:block h-px flex-1 bg-cream-200" />
              {portraitPhotos.length >= 2 && (
                <div className="flex items-center gap-2 ml-auto flex-shrink-0">
                  <button
                    type="button"
                    aria-label="Glide portraits left"
                    onClick={() => portraitTrackRef.current?.nudge(-280)}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200 text-alliance-800 hover:bg-[#b91c1c] hover:text-white hover:border-[#b91c1c] active:scale-95 transition-all flex items-center justify-center shadow-sm"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Glide portraits right"
                    onClick={() => portraitTrackRef.current?.nudge(280)}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-slate-200 text-alliance-800 hover:bg-[#b91c1c] hover:text-white hover:border-[#b91c1c] active:scale-95 transition-all flex items-center justify-center shadow-sm"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              )}
            </div>

            <GlidingTrack
              ref={portraitTrackRef}
              photos={portraitPhotos}
              baseSpeed={-26}
              paused={effectivePaused}
              gapClass="gap-4"
              gapPx={16}
              slideClassName="w-[62vw] max-w-[230px] sm:max-w-none sm:w-[245px] lg:w-[260px]"
              aspectClass="aspect-[3/4]"
              sizes="(max-width: 640px) 62vw, 260px"
              compact
              trackLabel="Moments in Focus portrait photo ribbon"
              onOpenPhoto={openLightbox}
            />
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
