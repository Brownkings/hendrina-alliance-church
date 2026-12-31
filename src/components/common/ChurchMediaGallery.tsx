import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X
} from 'lucide-react';
import { OptimizedImage } from '../ui/OptimizedImage';
import { ViewfinderFrame } from '../ui/ViewfinderFrame';
import { RevealCard } from '../ui/RevealCard';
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
  featured?: boolean;
}

const GALLERY_PHOTOS: GalleryPhoto[] = [
  // Landscape (8) — Top 2 featured spotlights + 6 balanced 3x2 grid
  {
    id: 'youth-great',
    src: '/images/youth-fellowship.jpg',
    title: 'Youth Holding "GREAT"',
    subtitle: 'Bold faith, laughter, and worship in the next generation.',
    category: 'kids-youth',
    tag: 'Youth Fellowship',
    orientation: 'landscape',
    focalClass: 'object-[50%_35%]',
    featured: true
  },
  {
    id: 'kids-exterior',
    src: '/images/kids-ministry.jpg',
    title: "Children's Church at Our Sanctuary",
    subtitle: 'Growing together right outside our home in Hendrina.',
    category: 'kids-youth',
    tag: 'Kids Ministry',
    orientation: 'landscape',
    focalClass: 'object-[50%_45%]',
    featured: true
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

  // Portrait (5) — Matched 3:4 frames so zero heads or expressions are clipped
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

export const ChurchMediaGallery: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const landscapeStripRef = useRef<RubberBandStripHandle>(null);
  const portraitStripRef = useRef<RubberBandStripHandle>(null);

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

  const featuredSpotlights = useMemo(
    () => (activeFilter === 'all' ? landscapePhotos.filter(p => p.featured) : []),
    [activeFilter, landscapePhotos]
  );

  const standardLandscape = useMemo(
    () => (activeFilter === 'all' ? landscapePhotos.filter(p => !p.featured) : landscapePhotos),
    [activeFilter, landscapePhotos]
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

  const renderCard = (
    photo: GalleryPhoto,
    aspectClass: string,
    sizes: string,
    isSpotlight = false,
    delayMs = 0,
    compact = false
  ) => (
    <RevealCard key={photo.id} delayMs={delayMs} className="focus-stage-item h-full">
      <ViewfinderFrame
        label="VIEW"
        onClick={() => openLightbox(photo.id)}
        className={`h-full rounded-2xl border border-slate-200/80 shadow-soft hover:shadow-card transition-all duration-300 bg-alliance-950 cursor-pointer ${aspectClass}`}
      >
        <OptimizedImage
          src={assetUrl(photo.src)}
          alt={`${photo.title} — ${photo.subtitle}`}
          sizes={sizes}
          className={`w-full h-full object-cover ${photo.focalClass || 'object-center'} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
        />

        {/* Subtle top-right zoom affordance */}
        <div className="pointer-events-none absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-alliance-950/45 backdrop-blur-sm border border-white/20 text-white/90 flex items-center justify-center opacity-80 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
          <Maximize2 className="w-3.5 h-3.5" />
        </div>

        {/* Clean editorial caption pinned to bottom edge */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-alliance-950/90 via-alliance-950/45 to-transparent ${
            isSpotlight ? 'pt-14 pb-4 px-5' : compact ? 'pt-10 pb-3 px-3.5' : 'pt-12 pb-3.5 px-4'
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
              isSpotlight ? 'text-lg sm:text-xl' : compact ? 'text-sm' : 'text-base'
            }`}
          >
            {photo.title}
          </h3>
          {!compact && (
            <p
              className={`text-white/80 leading-relaxed mt-0.5 line-clamp-2 ${
                isSpotlight ? 'text-xs sm:text-sm max-w-[46ch]' : 'text-xs'
              }`}
            >
              {photo.subtitle}
            </p>
          )}
        </div>
      </ViewfinderFrame>
    </RevealCard>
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
              Real worship, fellowship, next-generation joy, and community outreach across Hendrina &amp; KwaZamokuhle.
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
                    landscapeStripRef.current?.scrollBy({ left: -9999, behavior: 'smooth' });
                    portraitStripRef.current?.scrollBy({ left: -9999, behavior: 'smooth' });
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
        {/* DESKTOP / TABLET EDITORIAL GRID (md+)                             */}
        {/* ================================================================= */}
        <div className="hidden md:block space-y-8">
          {/* Top 2 Featured Editorial Spotlights (All view only) */}
          {featuredSpotlights.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 focus-stage">
              {featuredSpotlights.map((photo, idx) =>
                renderCard(
                  photo,
                  'aspect-[16/10]',
                  '(max-width: 1280px) 50vw, 620px',
                  true,
                  idx * 70
                )
              )}
            </div>
          )}

          {/* Balanced Landscape Grid (6 items = 3x2 exact in All view) */}
          {standardLandscape.length > 0 && (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-5 focus-stage">
              {standardLandscape.map((photo, idx) =>
                renderCard(
                  photo,
                  'aspect-[4/3]',
                  '(max-width: 1024px) 50vw, 33vw',
                  false,
                  idx * 55
                )
              )}
            </div>
          )}

          {/* Dedicated Portrait Row ("Moments in Focus") — 3:4 ratios match source photos */}
          {portraitPhotos.length > 0 && (
            <div className="pt-2">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-alliance-700 whitespace-nowrap">
                  Moments in Focus
                </span>
                <div className="h-px flex-1 bg-cream-200" />
                <span className="text-xs text-slate-500 whitespace-nowrap">
                  Click any photo to zoom
                </span>
              </div>

              <div
                className={`grid gap-4 focus-stage ${
                  activeFilter === 'all'
                    ? 'grid-cols-3 lg:grid-cols-5'
                    : portraitPhotos.length === 1
                    ? 'grid-cols-2 lg:grid-cols-3'
                    : 'grid-cols-2 lg:grid-cols-4'
                }`}
              >
                {portraitPhotos.map((photo, idx) =>
                  renderCard(
                    photo,
                    'aspect-[3/4]',
                    '(max-width: 1024px) 33vw, 20vw',
                    false,
                    idx * 45,
                    true
                  )
                )}
              </div>
            </div>
          )}
        </div>

        {/* ================================================================= */}
        {/* MOBILE SWIPE DECKS (< md) — Compact, zero chopped heads           */}
        {/* ================================================================= */}
        <div className="md:hidden space-y-6">
          {landscapePhotos.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-alliance-700">
                  Gatherings &amp; Fellowships ({landscapePhotos.length})
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  Swipe • Tap to zoom
                </span>
              </div>
              <RubberBandStrip
                ref={landscapeStripRef}
                className="pb-2 snap-x snap-mandatory -mx-4 px-4"
                innerClassName="flex gap-3.5"
              >
                {landscapePhotos.map(photo => (
                  <div
                    key={photo.id}
                    className="w-[84vw] max-w-[340px] flex-shrink-0 snap-center"
                  >
                    {renderCard(photo, 'aspect-[4/3]', '85vw', false, 0)}
                  </div>
                ))}
              </RubberBandStrip>
            </div>
          )}

          {portraitPhotos.length > 0 && (
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-alliance-700">
                  Moments in Focus ({portraitPhotos.length})
                </span>
                <span className="text-[11px] font-medium text-slate-500">
                  Swipe • Tap to zoom
                </span>
              </div>
              <RubberBandStrip
                ref={portraitStripRef}
                className="pb-2 snap-x snap-mandatory -mx-4 px-4"
                innerClassName="flex gap-3"
              >
                {portraitPhotos.map(photo => (
                  <div
                    key={photo.id}
                    className="w-[64vw] max-w-[260px] flex-shrink-0 snap-center"
                  >
                    {renderCard(photo, 'aspect-[3/4]', '65vw', false, 0, true)}
                  </div>
                ))}
              </RubberBandStrip>
            </div>
          )}
        </div>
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
