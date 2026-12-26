import React, { useEffect, useRef, useState } from 'react';
import { TacsaLogoSvg } from '../ui/TacsaLogoSvg';
import { SwellingRing } from '../ui/SwellingRing';
import { assetUrl } from '../../utils/assetUrl';

type PreloaderVariant = 0 | 1 | 2;
type Phase = 'play' | 'exit' | 'done';

const STORAGE_KEY = 'hac_preloader_variant';

const VARIANT_META: Record<PreloaderVariant, { num: string; label: string }> = {
  0: { num: '01 / 03', label: 'Living Compass' },
  1: { num: '02 / 03', label: 'Diamond Portal' },
  2: { num: '03 / 03', label: 'Architectural Blueprint' }
};

function selectVariant(): PreloaderVariant {
  if (typeof window === 'undefined') return 0;

  // Allow direct preview override (?preload=1|2|3) without disrupting the refresh cycle
  const param = new URLSearchParams(window.location.search).get('preload');
  if (param === '1' || param === '2' || param === '3') {
    return (Number(param) - 1) as PreloaderVariant;
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw !== null ? Number.parseInt(raw, 10) : 0;
    const current = ([0, 1, 2].includes(parsed) ? parsed : 0) as PreloaderVariant;
    window.localStorage.setItem(STORAGE_KEY, String((current + 1) % 3));
    return current;
  } catch {
    return 0;
  }
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const Preloader: React.FC = () => {
  const variantRef = useRef<PreloaderVariant | null>(null);
  if (variantRef.current === null) {
    variantRef.current = selectVariant();
  }
  const variant = variantRef.current;

  const [phase, setPhase] = useState<Phase>('play');
  const [dockStyle, setDockStyle] = useState<React.CSSProperties>({});
  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const finishedRef = useRef(false);

  const dismissNow = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    document.body.style.overflow = '';
    setPhase('done');
  };

  useEffect(() => {
    if (finishedRef.current) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const reduced = prefersReducedMotion();
    const exitDelay = reduced ? 180 : variant === 0 ? 1240 : variant === 1 ? 1180 : 1180;
    const doneDelay = reduced ? 420 : variant === 0 ? 1860 : variant === 1 ? 1880 : 1820;

    const exitTimer = window.setTimeout(() => {
      if (variant === 0 && !reduced && logoWrapRef.current) {
        const target = document.querySelector('[data-navbar-logo="true"]') as HTMLElement | null;
        if (target) {
          const from = logoWrapRef.current.getBoundingClientRect();
          const to = target.getBoundingClientRect();
          if (from.width > 0 && to.width > 0) {
            const dx = to.left + to.width / 2 - (from.left + from.width / 2);
            const dy = to.top + to.height / 2 - (from.top + from.height / 2);
            const scale = Math.max(0.18, to.height / from.height);
            setDockStyle({
              transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`,
              transition: 'transform 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease 360ms',
              opacity: 0.2
            });
          }
        }
      }
      setPhase('exit');
    }, exitDelay);

    const doneTimer = window.setTimeout(() => {
      finishedRef.current = true;
      document.body.style.overflow = prevOverflow;
      setPhase('done');
    }, doneDelay);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissNow();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [variant]);

  if (phase === 'done') return null;

  const isExit = phase === 'exit';
  const meta = VARIANT_META[variant];
  const geoBgUrl = assetUrl('/images/geometric-bg.webp');

  const skipBadge = (dark: boolean) => (
    <div
      className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-[102] flex items-center gap-2.5 px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap transition-opacity duration-200 ${
        isExit ? 'opacity-0' : 'opacity-100'
      } ${
        dark
          ? 'bg-white/15 text-white/90 border border-white/25 backdrop-blur-md'
          : 'bg-white/85 text-alliance-900 border border-slate-200/80 shadow-soft backdrop-blur-md'
      }`}
    >
      <span className={dark ? 'text-white/75' : 'text-[#b91c1c]'}>{meta.num}</span>
      <span className={dark ? 'text-white/40' : 'text-slate-300'}>•</span>
      <span>{meta.label}</span>
      <span className={dark ? 'text-white/40' : 'text-slate-300'}>•</span>
      <span className={`font-normal normal-case tracking-normal ${dark ? 'text-white/70' : 'text-slate-500'}`}>
        Tap to skip
      </span>
    </div>
  );

  // VARIANT 0: Living Compass + Fly-to-Navbar Dock
  if (variant === 0) {
    return (
      <div
        role="status"
        aria-label="Loading Hendrina Alliance Church"
        data-preloader-variant="0"
        onClick={dismissNow}
        className="fixed inset-0 z-[100] cursor-pointer select-none overflow-hidden"
      >
        {/* Cream backdrop wipes upward while the logo docks into the Navbar */}
        <div
          style={{
            clipPath: isExit ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)',
            transition: 'clip-path 520ms cubic-bezier(0.76, 0, 0.24, 1)'
          }}
          className="absolute inset-0 bg-[#FAF9F6]"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(21,67,139,0.08)_0%,rgba(250,249,246,0)_58%)]" />
        </div>

        {/* Center Logo & Wordmark */}
        <div className="relative z-[101] w-full h-full flex flex-col items-center justify-center px-6">
          <div
            ref={logoWrapRef}
            style={dockStyle}
            className="w-28 sm:w-32 md:w-36 flex items-center justify-center will-change-transform"
          >
            <TacsaLogoSvg variant="blue" mode="compass" className="w-full h-auto" />
          </div>

          <div
            className={`mt-5 flex flex-col items-center text-center transition-all duration-200 ${
              isExit ? 'opacity-0 -translate-y-2' : 'opacity-100'
            }`}
          >
            <div className="h-[2px] w-24 bg-[#b91c1c] rounded-full mb-3 preload-rule-draw" />
            <p className="text-sm sm:text-base font-extrabold tracking-[0.22em] text-[#15438b] uppercase preload-text-wipe">
              Hendrina Alliance Church
            </p>
            <p
              style={{ animationDelay: '760ms' }}
              className="mt-1.5 text-[11px] font-medium tracking-[0.16em] text-slate-500 uppercase preload-text-wipe"
            >
              Welcome Home
            </p>
          </div>
        </div>

        {skipBadge(false)}
      </div>
    );
  }

  // VARIANT 1: The Diamond Portal (Zoom Through the Heart of the Logo)
  if (variant === 1) {
    return (
      <div
        role="status"
        aria-label="Loading Hendrina Alliance Church"
        data-preloader-variant="1"
        onClick={dismissNow}
        className="fixed inset-0 z-[100] cursor-pointer select-none overflow-hidden"
      >
        {/* Cross-browser SVG masked geometric background that opens as a rotating diamond portal */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hac-portal-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#133485" />
              <stop offset="55%" stopColor="#4a286b" />
              <stop offset="100%" stopColor="#be2428" />
            </linearGradient>
            <mask id="hac-diamond-portal-mask">
              <rect x="0" y="0" width="1000" height="1000" fill="white" />
              <g transform="translate(500 500) rotate(45)">
                <rect
                  x="-36"
                  y="-36"
                  width="72"
                  height="72"
                  fill="black"
                  style={{
                    transformOrigin: '0px 0px',
                    transform: isExit ? 'scale(34)' : 'scale(0)',
                    transition: isExit
                      ? 'transform 640ms cubic-bezier(0.7, 0, 0.2, 1)'
                      : 'none'
                  }}
                />
              </g>
            </mask>
          </defs>

          <g mask="url(#hac-diamond-portal-mask)">
            <rect x="0" y="0" width="1000" height="1000" fill="url(#hac-portal-grad)" />
            <image
              href={geoBgUrl}
              x="0"
              y="0"
              width="1000"
              height="1000"
              preserveAspectRatio="xMidYMid slice"
              opacity="0.92"
            />
          </g>
        </svg>

        {/* White Vector Emblem + Swelling Ring Pulse */}
        <div
          style={{
            transform: isExit ? 'scale(2.5)' : 'scale(1)',
            opacity: isExit ? 0 : 1,
            transition: isExit
              ? 'transform 560ms cubic-bezier(0.7, 0, 0.2, 1), opacity 320ms ease 100ms'
              : 'none'
          }}
          className="relative z-[101] w-full h-full flex flex-col items-center justify-center px-6 will-change-transform"
        >
          <SwellingRing color="white" mode={isExit ? 'hover' : 'always'} rounded="full">
            <div className="w-28 sm:w-32 md:w-36 p-2 flex items-center justify-center">
              <TacsaLogoSvg variant="white" mode="portal" className="w-full h-auto drop-shadow-md" />
            </div>
          </SwellingRing>

          <div className="mt-5 flex flex-col items-center text-center">
            <p className="text-sm sm:text-base font-extrabold tracking-[0.22em] text-white uppercase preload-text-wipe drop-shadow-sm">
              Hendrina Alliance Church
            </p>
            <p
              style={{ animationDelay: '760ms' }}
              className="mt-1.5 text-[11px] font-medium tracking-[0.16em] text-white/80 uppercase preload-text-wipe"
            >
              Faith • Hope • Love
            </p>
          </div>
        </div>

        {skipBadge(true)}
      </div>
    );
  }

  // VARIANT 2: Architectural Blueprint & Light Sweep
  return (
    <div
      role="status"
      aria-label="Loading Hendrina Alliance Church"
      data-preloader-variant="2"
      onClick={dismissNow}
      style={{
        transform: isExit ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
        transition: 'transform 560ms cubic-bezier(0.76, 0, 0.24, 1)'
      }}
      className="fixed inset-0 z-[100] cursor-pointer select-none overflow-hidden bg-[#EFECE6] will-change-transform"
    >
      {/* Subtle Blueprint Dot Grid */}
      <div
        aria-hidden="true"
        style={{
          backgroundImage: 'radial-gradient(rgba(3, 65, 166, 0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px'
        }}
        className={`absolute inset-0 transition-opacity duration-200 ${isExit ? 'opacity-0' : 'opacity-100'}`}
      />

      {/* Hairline Drafting Axes & Corner Ticks */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 pointer-events-none transition-opacity duration-200 ${
          isExit ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-px bg-[#0341a6]/15 preload-guide-h" />
        <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-[#0341a6]/15 preload-guide-v" />
        <div className="absolute top-1/2 left-1/2 w-56 h-56 sm:w-64 sm:h-64 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[#0341a6]/20 preload-rule-draw" />
        <span className="absolute top-7 left-7 text-[#0341a6]/35 font-mono text-sm">+</span>
        <span className="absolute top-7 right-7 text-[#0341a6]/35 font-mono text-sm">+</span>
        <span className="absolute bottom-7 left-7 text-[#0341a6]/35 font-mono text-sm">+</span>
        <span className="absolute bottom-7 right-7 text-[#0341a6]/35 font-mono text-sm">+</span>
      </div>

      {/* Center Emblem + Editorial Typography */}
      <div className="relative z-[101] w-full h-full flex flex-col items-center justify-center px-6">
        <div className="w-28 sm:w-32 md:w-36 flex items-center justify-center">
          <TacsaLogoSvg variant="blue" mode="blueprint" className="w-full h-auto" />
        </div>

        <div className="mt-6 flex flex-col items-center text-center">
          <p className="text-sm sm:text-base font-extrabold tracking-[0.24em] text-[#0341a6] uppercase preload-text-wipe">
            Hendrina Alliance Church
          </p>
          <div className="h-[2px] w-20 bg-[#b91c1c] rounded-full my-3 preload-rule-draw" />
          <p
            style={{ animationDelay: '780ms' }}
            className="text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-slate-600 uppercase preload-text-wipe"
          >
            Follow Jesus • Find Freedom • Discover Purpose
          </p>
        </div>
      </div>

      {skipBadge(false)}
    </div>
  );
};
