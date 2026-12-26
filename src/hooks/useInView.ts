import { useEffect, useRef, useState } from 'react';

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewOptions = {}
) {
  const { threshold = 0.01, rootMargin = '0px 0px 60px 0px', once = true } = options;
  const ref = useRef<T | null>(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setIsInView(true);
      return;
    }

    let done = false;
    let rafId: number | null = null;
    let observer: IntersectionObserver | null = null;

    const cleanup = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (observer) {
        observer.disconnect();
        observer = null;
      }
      window.removeEventListener('scroll', checkRect);
      window.removeEventListener('resize', checkRect);
    };

    const reveal = () => {
      if (done) return;
      setIsInView(true);
      if (once) {
        done = true;
        cleanup();
      }
    };

    const checkRect = () => {
      if (done) return;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight || 0;
      if (rect.top <= vh + 60 && rect.bottom >= -60) {
        reveal();
      } else if (!once) {
        setIsInView(false);
      }
    };

    observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            reveal();
          } else if (!once) {
            setIsInView(false);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(node);
    // Sync + rAF check prevents missed reveals on mount, instant route change, or fast fling-scrolls
    checkRect();
    if (!done) {
      rafId = window.requestAnimationFrame(checkRect);
      window.addEventListener('scroll', checkRect, { passive: true });
      window.addEventListener('resize', checkRect, { passive: true });
    }

    return cleanup;
  }, [threshold, rootMargin, once]);

  return [ref, isInView] as const;
}
