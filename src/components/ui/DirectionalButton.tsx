import React, { useRef } from 'react';

export type DirectionalVariant = 'crimson' | 'alliance' | 'white' | 'outline-white' | 'outline-alliance';

interface DirectionalButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: DirectionalVariant;
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<DirectionalVariant, { base: string; fill: string }> = {
  crimson: {
    base: 'bg-[#b91c1c] text-white shadow-lg shadow-black/20 hover:text-white',
    fill: '#7f1d1d'
  },
  alliance: {
    base: 'bg-alliance-600 text-white shadow-sm hover:text-white',
    fill: '#0c2652'
  },
  white: {
    base: 'bg-white text-alliance-800 shadow-lg shadow-black/15 hover:text-white',
    fill: '#15438b'
  },
  'outline-white': {
    base: 'bg-white/10 text-white border border-white/75 backdrop-blur-sm hover:text-alliance-900',
    fill: '#ffffff'
  },
  'outline-alliance': {
    base: 'bg-white text-alliance-700 border border-alliance-600 hover:text-white',
    fill: '#15438b'
  }
};

const SIZE_CLASSES = {
  sm: 'px-4 py-2 text-xs rounded-lg gap-1.5',
  md: 'px-6 py-3 text-sm rounded-xl gap-2',
  lg: 'px-8 py-3.5 text-base rounded-xl gap-2'
};

export const DirectionalButton: React.FC<DirectionalButtonProps> = ({
  variant = 'alliance',
  size = 'md',
  className = '',
  style,
  onMouseEnter,
  onMouseMove,
  children,
  ...props
}) => {
  const ref = useRef<HTMLButtonElement | null>(null);
  const v = VARIANT_CLASSES[variant];

  const updateOrigin = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = `${e.clientX - rect.left}px`;
    const y = `${e.clientY - rect.top}px`;
    el.style.setProperty('--mx', x);
    el.style.setProperty('--my', y);
  };

  return (
    <button
      ref={ref}
      onMouseEnter={e => {
        updateOrigin(e);
        onMouseEnter?.(e);
      }}
      onMouseMove={e => {
        updateOrigin(e);
        onMouseMove?.(e);
      }}
      style={{
        ['--fill-color' as string]: v.fill,
        ...style
      }}
      className={`directional-btn inline-flex items-center justify-center font-semibold transition-all duration-150 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-alliance-400 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${v.base} ${SIZE_CLASSES[size]} ${className}`}
      {...props}
    >
      <span className="inline-flex items-center justify-center gap-inherit">{children}</span>
    </button>
  );
};
