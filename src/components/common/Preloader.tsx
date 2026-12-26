import React, { useEffect, useRef, useState } from 'react';
import { TacsaLogoSvg } from '../ui/TacsaLogoSvg';

type Phase = 'play' | 'exit' | 'done';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const Preloader: React.FC = () => {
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
    const exitDelay = reduced ? 180 : 1240;
    const doneDelay = reduced ? 420 : 1860;

    const exitTimer = window.setTimeout(() => {
      if (!reduced && logoWrapRef.current) {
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
              transition:
                'transform 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease 360ms',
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
  }, []);

  if (phase === 'done') return null;

  const isExit = phase === 'exit';

  return (
    <div
      role="status"
      aria-label="Loading Hendrina Alliance Church"
      data-preloader="living-compass"
      onClick={dismissNow}
      className="fixed inset-0 z-[100] cursor-pointer select-none overflow-hidden"
    >
      {/* Warm cream backdrop wipes upward while the emblem glides into the Navbar */}
      <div
        style={{
          clipPath: isExit ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)',
          transition: 'clip-path 520ms cubic-bezier(0.76, 0, 0.24, 1)'
        }}
        className="absolute inset-0 bg-[#FAF9F6]"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(21,67,139,0.08)_0%,rgba(250,249,246,0)_58%)]" />
      </div>

      {/* Centered Living Compass Emblem & Wordmark */}
      <div className="relative z-[101] w-full h-full flex flex-col items-center justify-center px-6">
        <div
          ref={logoWrapRef}
          style={dockStyle}
          className="w-28 sm:w-32 md:w-36 flex items-center justify-center will-change-transform"
        >
          <TacsaLogoSvg variant="blue" mode="compass" className="w-full h-auto" />
        </div>

        <div
          className={`mt-5 flex flex-col items-center text-center max-w-md transition-all duration-200 ${
            isExit ? 'opacity-0 -translate-y-2' : 'opacity-100'
          }`}
        >
          <div className="h-[2px] w-24 bg-[#b91c1c] rounded-full mb-3 preload-rule-draw" />
          <p className="text-sm sm:text-base font-extrabold tracking-[0.22em] text-[#15438b] uppercase preload-text-wipe">
            Hendrina Alliance Church
          </p>
          <p
            style={{ animationDelay: '760ms' }}
            className="mt-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.18em] text-slate-600 uppercase leading-relaxed preload-text-wipe"
          >
            Follow Jesus • Find Freedom • Discover Purpose
          </p>
        </div>
      </div>
    </div>
  );
};
