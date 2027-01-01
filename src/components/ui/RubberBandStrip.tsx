import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

export interface RubberBandStripHandle {
  scrollBy: (options: ScrollToOptions) => void;
  scrollTo: (options: ScrollToOptions) => void;
  getElement: () => HTMLDivElement | null;
  nudgeEdge: (direction: 'left' | 'right') => void;
  isAtStart: () => boolean;
  isAtEnd: () => boolean;
}

interface RubberBandStripProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  onScroll?: (el: HTMLDivElement) => void;
}

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function dampOffset(delta: number): number {
  return Math.sign(delta) * 34 * (1 - Math.exp(-Math.abs(delta) / 110));
}

export const RubberBandStrip = forwardRef<RubberBandStripHandle, RubberBandStripProps>(
  ({ children, className = '', innerClassName = '', onScroll }, ref) => {
    const scrollerRef = useRef<HTMLDivElement | null>(null);
    const [offset, setOffset] = useState(0);
    const [dragging, setDragging] = useState(false);

    const dragState = useRef<{
      active: boolean;
      startX: number;
      startScrollLeft: number;
      mode: 'none' | 'touch' | 'mouse';
    }>({ active: false, startX: 0, startScrollLeft: 0, mode: 'none' });
    const resetTimer = useRef<number | null>(null);

    const clearResetTimer = () => {
      if (resetTimer.current !== null) {
        window.clearTimeout(resetTimer.current);
        resetTimer.current = null;
      }
    };

    const scheduleReset = (delay = 140) => {
      clearResetTimer();
      resetTimer.current = window.setTimeout(() => {
        setOffset(0);
        setDragging(false);
      }, delay);
    };

    useEffect(() => () => clearResetTimer(), []);

    useImperativeHandle(ref, () => ({
      scrollBy: (options: ScrollToOptions) => {
        const el = scrollerRef.current;
        if (!el) return;
        const left = typeof options.left === 'number' ? options.left : 0;
        const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
        if (left < 0 && el.scrollLeft <= 2) {
          if (!prefersReducedMotion()) {
            setDragging(false);
            setOffset(18);
            scheduleReset(180);
          }
          return;
        }
        if (left > 0 && el.scrollLeft >= maxScroll - 2) {
          if (!prefersReducedMotion()) {
            setDragging(false);
            setOffset(-18);
            scheduleReset(180);
          }
          return;
        }
        el.scrollBy(options);
      },
      scrollTo: (options: ScrollToOptions) => {
        const el = scrollerRef.current;
        if (!el) return;
        el.scrollTo(options);
      },
      getElement: () => scrollerRef.current,
      nudgeEdge: (direction: 'left' | 'right') => {
        if (prefersReducedMotion()) return;
        setDragging(false);
        setOffset(direction === 'left' ? 18 : -18);
        scheduleReset(180);
      },
      isAtStart: () => {
        const el = scrollerRef.current;
        return !el || el.scrollLeft <= 2;
      },
      isAtEnd: () => {
        const el = scrollerRef.current;
        if (!el) return true;
        return el.scrollLeft >= Math.max(0, el.scrollWidth - el.clientWidth) - 2;
      }
    }));

    const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
      const el = scrollerRef.current;
      if (!el || e.touches.length !== 1) return;
      clearResetTimer();
      dragState.current = {
        active: true,
        startX: e.touches[0].clientX,
        startScrollLeft: el.scrollLeft,
        mode: 'touch'
      };
      setDragging(true);
    };

    const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
      const el = scrollerRef.current;
      if (!el || !dragState.current.active || dragState.current.mode !== 'touch') return;
      if (prefersReducedMotion()) return;
      const dx = e.touches[0].clientX - dragState.current.startX;
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const target = dragState.current.startScrollLeft - dx;

      if (target < 0) {
        setOffset(dampOffset(-target));
      } else if (target > maxScroll) {
        setOffset(dampOffset(maxScroll - target));
      } else if (offset !== 0) {
        setOffset(0);
      }
    };

    const endDrag = () => {
      if (!dragState.current.active) return;
      dragState.current.active = false;
      dragState.current.mode = 'none';
      setDragging(false);
      setOffset(0);
    };

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      const el = scrollerRef.current;
      if (!el) return;
      // Don't hijack clicks on buttons/links
      const target = e.target as HTMLElement;
      if (target.closest('button, a, input, select, textarea')) return;
      clearResetTimer();
      dragState.current = {
        active: true,
        startX: e.clientX,
        startScrollLeft: el.scrollLeft,
        mode: 'mouse'
      };
      setDragging(true);
    };

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
      const el = scrollerRef.current;
      if (!el || !dragState.current.active || dragState.current.mode !== 'mouse') return;
      const dx = e.clientX - dragState.current.startX;
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      const next = dragState.current.startScrollLeft - dx;
      el.scrollLeft = Math.max(0, Math.min(maxScroll, next));
      if (!prefersReducedMotion()) {
        if (next < 0) setOffset(dampOffset(-next));
        else if (next > maxScroll) setOffset(dampOffset(maxScroll - next));
        else if (offset !== 0) setOffset(0);
      }
    };

    const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
      const el = scrollerRef.current;
      if (!el || prefersReducedMotion()) return;
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
      if (e.deltaX < 0 && el.scrollLeft <= 1) {
        setDragging(false);
        setOffset(dampOffset(Math.min(120, Math.abs(e.deltaX) * 2.2)));
        scheduleReset(150);
      } else if (e.deltaX > 0 && el.scrollLeft >= maxScroll - 1) {
        setDragging(false);
        setOffset(dampOffset(-Math.min(120, Math.abs(e.deltaX) * 2.2)));
        scheduleReset(150);
      }
    };

    return (
      <div
        ref={scrollerRef}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={endDrag}
        onTouchCancel={endDrag}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onWheel={handleWheel}
        onScroll={e => onScroll?.(e.currentTarget)}
        className={`overflow-x-auto no-scrollbar ${className}`}
      >
        <div
          style={{
            transform: offset === 0 ? 'translate3d(0, 0, 0)' : `translate3d(${offset}px, 0, 0)`,
            transition: dragging
              ? 'none'
              : 'transform 300ms cubic-bezier(0.22, 1.4, 0.36, 1)'
          }}
          className={innerClassName}
        >
          {children}
        </div>
      </div>
    );
  }
);

RubberBandStrip.displayName = 'RubberBandStrip';
