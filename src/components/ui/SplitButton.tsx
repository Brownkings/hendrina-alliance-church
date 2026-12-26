import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { DirectionalVariant } from './DirectionalButton';
import { useInteractionFrequency } from '../../hooks/useInteractionFrequency';

export interface SplitMenuItem {
  label: string;
  description?: string;
  icon?: React.ReactNode;
  onClick: () => void;
}

interface SplitButtonProps {
  label: React.ReactNode;
  onPrimaryClick: () => void;
  items: SplitMenuItem[];
  variant?: 'crimson' | 'alliance' | 'white';
  size?: 'sm' | 'md' | 'lg';
  align?: 'left' | 'right';
  className?: string;
  ariaLabel?: string;
}

const STYLE_MAP: Record<'crimson' | 'alliance' | 'white', { primary: string; toggle: string; divider: string; fill: string }> = {
  crimson: {
    primary: 'bg-[#b91c1c] text-white hover:text-white',
    toggle: 'bg-[#a31717] hover:bg-[#7f1d1d] text-white',
    divider: 'border-white/25',
    fill: '#7f1d1d'
  },
  alliance: {
    primary: 'bg-alliance-600 text-white hover:text-white',
    toggle: 'bg-alliance-700 hover:bg-alliance-800 text-white',
    divider: 'border-white/25',
    fill: '#0c2652'
  },
  white: {
    primary: 'bg-white text-alliance-800 hover:text-white',
    toggle: 'bg-slate-50 hover:bg-alliance-50 text-alliance-800',
    divider: 'border-slate-200',
    fill: '#15438b'
  }
};

const SIZE_MAP = {
  sm: { primary: 'px-3.5 py-2 text-xs', toggle: 'px-2.5 py-2 min-w-[36px]', radius: 'rounded-lg' },
  md: { primary: 'px-5 py-2.5 text-sm', toggle: 'px-2.5 py-2.5', radius: 'rounded-xl' },
  lg: { primary: 'px-7 py-3.5 text-base', toggle: 'px-3 py-3.5', radius: 'rounded-xl' }
};

export const SplitButton: React.FC<SplitButtonProps> = ({
  label,
  onPrimaryClick,
  items,
  variant = 'alliance',
  size = 'md',
  align = 'left',
  className = '',
  ariaLabel = 'More options'
}) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const primaryRef = useRef<HTMLButtonElement | null>(null);
  const menuFreq = useInteractionFrequency('split-menu');

  const st = STYLE_MAP[variant as Exclude<DirectionalVariant, 'outline-white' | 'outline-alliance'>];
  const sz = SIZE_MAP[size];

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const updateOrigin = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = primaryRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={wrapRef} className={`relative inline-flex items-stretch shadow-lg shadow-black/15 ${sz.radius} ${className}`}>
      <button
        ref={primaryRef}
        type="button"
        onMouseEnter={updateOrigin}
        onMouseMove={updateOrigin}
        onClick={onPrimaryClick}
        style={{ ['--fill-color' as string]: st.fill }}
        className={`directional-btn inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 active:scale-[0.98] whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-alliance-400 rounded-l-${size === 'sm' ? 'lg' : 'xl'} ${sz.primary} ${st.primary}`}
      >
        <span className="inline-flex items-center gap-2">{label}</span>
      </button>

      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => {
          menuFreq.record();
          setOpen(v => !v);
        }}
        className={`inline-flex items-center justify-center border-l transition-all duration-150 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-alliance-400 rounded-r-${size === 'sm' ? 'lg' : 'xl'} ${st.divider} ${sz.toggle} ${st.toggle}`}
      >
        <ChevronDown
          style={{ transitionDuration: `${menuFreq.durationMs(200)}ms` }}
          className={`w-4 h-4 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          style={{ animationDuration: `${menuFreq.durationMs(150)}ms` }}
          className={`absolute top-full mt-2 min-w-[235px] bg-white rounded-xl border border-slate-200 shadow-2xl py-1.5 z-50 text-left animate-in fade-in zoom-in-95 ${
            align === 'right' ? 'right-0' : 'left-0'
          }`}
        >
          {items.map((item, idx) => (
            <button
              key={idx}
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                item.onClick();
              }}
              className="w-full px-3.5 py-2.5 text-left hover:bg-alliance-50 transition-colors flex items-start gap-2.5 group"
            >
              {item.icon && (
                <span className="text-alliance-600 mt-0.5 flex-shrink-0">{item.icon}</span>
              )}
              <span className="block">
                <span className="block text-sm font-semibold text-alliance-900 group-hover:text-alliance-700 leading-snug">
                  {item.label}
                </span>
                {item.description && (
                  <span className="block text-[11px] text-slate-500 mt-0.5 leading-tight">
                    {item.description}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
