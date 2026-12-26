import React, { useEffect, useRef, useState } from 'react';
import { TacsaLogoSvg } from '../ui/TacsaLogoSvg';

type Phase = 'play' | 'exit' | 'done';

interface PreloaderProps {
  onComplete?: () => void;
  routeReady?: boolean;
}

const MIN_DISPLAY_MS = 1400;
const REDUCED_MIN_DISPLAY_MS = 220;
const FONT_TIMEOUT_MS = 2500;
const MAX_WAIT_MS = 8000;
const WAIT_HINT_MS = 1650;
const DOCK_DURATION_MS = 540;
const REDUCED_EXIT_MS = 220;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function waitMs(ms: number): Promise<void> {
  return new Promise(resolve => {
    window.setTimeout(resolve, Math.max(0, ms));
  });
}

function nextAnimationFrames(count: number): Promise<void> {
  return new Promise(resolve => {
    let remaining = count;
    const step = () => {
      remaining -= 1;
      if (remaining <= 0) {
        resolve();
      } else {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  });
}

function waitForWindowLoad(): Promise<void> {
  if (typeof document === 'undefined' || document.readyState === 'complete') {
    return Promise.resolve();
  }
  return new Promise(resolve => {
    window.addEventListener('load', () => resolve(), { once: true });
  });
}

function waitForFonts(): Promise<void> {
  if (typeof document === 'undefined' || !('fonts' in document) || !document.fonts?.ready) {
    return Promise.resolve();
  }
  return Promise.race([
    document.fonts.ready.then(() => undefined).catch(() => undefined),
    waitMs(FONT_TIMEOUT_MS)
  ]);
}

function waitForImage(img: HTMLImageElement): Promise<void> {
  const decodeSafe = () =>
    typeof img.decode === 'function'
      ? img.decode().catch(() => undefined)
      : Promise.resolve();

  if (img.complete) {
    return decodeSafe();
  }

  return new Promise(resolve => {
    const done = () => {
      img.removeEventListener('load', done);
      img.removeEventListener('error', done);
      decodeSafe().finally(resolve);
    };
    img.addEventListener('load', done, { once: true });
    img.addEventListener('error', done, { once: true });
  });
}

async function waitForPageResources(): Promise<void> {
  await nextAnimationFrames(2);

  const imgNodes = Array.from(
    document.querySelectorAll('main img, header img')
  ) as HTMLImageElement[];

  const foldThreshold = window.innerHeight * 1.15;
  const criticalImages = imgNodes.filter(img => {
    if (!img.getAttribute('src')) return false;
    if (img.getAttribute('loading') !== 'lazy') return true;
    const rect = img.getBoundingClientRect();
    return rect.height > 0 && rect.top < foldThreshold;
  });

  await Promise.race([
    Promise.all([
      waitForWindowLoad(),
      waitForFonts(),
      ...criticalImages.map(waitForImage)
    ]),
    waitMs(MAX_WAIT_MS)
  ]);
}

export const Preloader: React.FC<PreloaderProps> = ({
  onComplete,
  routeReady = true
}) => {
  const [phase, setPhase] = useState<Phase>('play');
  const [resourcesReady, setResourcesReady] = useState(false);
  const [isWaitingForResources, setIsWaitingForResources] = useState(false);
  const [dockStyle, setDockStyle] = useState<React.CSSProperties>({});

  const logoWrapRef = useRef<HTMLDivElement | null>(null);
  const mountedAtRef = useRef<number>(
    typeof performance !== 'undefined' ? performance.now() : Date.now()
  );
  const finishedRef = useRef(false);
  const exitingRef = useRef(false);
  const prevOverflowRef = useRef('');
  const exitDoneTimerRef = useRef<number | null>(null);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const finish = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (exitDoneTimerRef.current !== null) {
      window.clearTimeout(exitDoneTimerRef.current);
      exitDoneTimerRef.current = null;
    }
    document.body.style.overflow = prevOverflowRef.current;
    onCompleteRef.current?.();
    setPhase('done');
  };

  // Lock body scroll and listen for manual Escape skip while mounted
  useEffect(() => {
    prevOverflowRef.current = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finish();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      if (exitDoneTimerRef.current !== null) {
        window.clearTimeout(exitDoneTimerRef.current);
      }
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflowRef.current;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Show subtle "Loading resources…" hint if still gated past WAIT_HINT_MS
  useEffect(() => {
    if (phase !== 'play') return;
    const reduced = prefersReducedMotion();
    if (reduced) return;

    const hintTimer = window.setTimeout(() => {
      if (!exitingRef.current && !finishedRef.current) {
        setIsWaitingForResources(true);
      }
    }, WAIT_HINT_MS);

    return () => window.clearTimeout(hintTimer);
  }, [phase]);

  // Gate curtain exit on BOTH routeReady + critical page resources AND minimum display time
  useEffect(() => {
    if (!routeReady || finishedRef.current || exitingRef.current) return;

    let cancelled = false;
    const reduced = prefersReducedMotion();
    const minDisplayMs = reduced ? REDUCED_MIN_DISPLAY_MS : MIN_DISPLAY_MS;
    const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const remainingMinMs = Math.max(0, minDisplayMs - (now - mountedAtRef.current));

    const resourcesPromise = waitForPageResources().then(() => {
      if (!cancelled) setResourcesReady(true);
    });

    const minHoldPromise = waitMs(remainingMinMs);

    Promise.all([minHoldPromise, resourcesPromise]).then(() => {
      if (cancelled || finishedRef.current || exitingRef.current) return;
      exitingRef.current = true;
      setIsWaitingForResources(false);

      if (!reduced && logoWrapRef.current) {
        const target = document.querySelector('[data-navbar-logo="true"]') as HTMLElement | null;
        if (target) {
          const from = logoWrapRef.current.getBoundingClientRect();
          const to = target.getBoundingClientRect();
          if (from.width > 0 && from.height > 0 && to.width > 0 && to.height > 0) {
            const dx = to.left + to.width / 2 - (from.left + from.width / 2);
            const dy = to.top + to.height / 2 - (from.top + from.height / 2);
            const scale = to.height / from.height;
            setDockStyle({
              transform: `translate3d(${dx}px, ${dy}px, 0) scale(${scale})`,
              transition: `transform ${DOCK_DURATION_MS}ms cubic-bezier(0.22, 1, 0.36, 1)`
            });
          }
        }
      }

      setPhase('exit');
      exitDoneTimerRef.current = window.setTimeout(
        finish,
        reduced ? REDUCED_EXIT_MS : DOCK_DURATION_MS + 10
      );
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeReady]);

  if (phase === 'done') return null;

  const isExit = phase === 'exit';

  return (
    <div
      role="status"
      aria-label="Loading Hendrina Alliance Church"
      data-preloader="living-compass"
      data-preloader-state={phase}
      data-resources-ready={resourcesReady ? 'true' : 'false'}
      onClick={finish}
      className="fixed inset-0 z-[100] cursor-pointer select-none overflow-hidden"
    >
      {/* Warm cream backdrop wipes upward while the exact vector emblem docks into the Navbar */}
      <div
        style={{
          clipPath: isExit ? 'inset(0% 0% 100% 0%)' : 'inset(0% 0% 0% 0%)',
          transition: 'clip-path 480ms cubic-bezier(0.76, 0, 0.24, 1)'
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
          className={`w-28 sm:w-32 md:w-36 flex items-center justify-center will-change-transform ${
            isWaitingForResources && !isExit ? 'preload-wait-breathe' : ''
          }`}
        >
          <TacsaLogoSvg variant="blue" mode="compass" className="w-full h-auto block" />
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
            Follow Jesus • Find Freedom •{' '}
            <span className="whitespace-nowrap">Discover Purpose</span>
          </p>

          <p
            aria-live="polite"
            className={`mt-3 text-[10px] font-semibold tracking-[0.16em] text-alliance-600/80 uppercase transition-opacity duration-300 ${
              isWaitingForResources && !isExit ? 'opacity-100' : 'opacity-0'
            }`}
          >
            Loading resources…
          </p>
        </div>
      </div>
    </div>
  );
};
