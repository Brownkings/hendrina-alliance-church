import React from 'react';

interface SwellingRingProps {
  children: React.ReactNode;
  color?: 'alliance' | 'crimson' | 'white';
  mode?: 'always' | 'hover';
  rounded?: 'full' | '2xl' | 'xl';
  className?: string;
}

const COLOR_MAP = {
  alliance: 'bg-alliance-500/45',
  crimson: 'bg-[#b91c1c]/45',
  white: 'bg-white/60'
};

const ROUND_MAP = {
  full: 'rounded-full',
  '2xl': 'rounded-2xl',
  xl: 'rounded-xl'
};

export const SwellingRing: React.FC<SwellingRingProps> = ({
  children,
  color = 'alliance',
  mode = 'always',
  rounded = 'full',
  className = ''
}) => {
  const ringClass = mode === 'always' ? 'swell-ring-pulse' : 'swell-ring-on-hover';
  return (
    <div
      className={`relative inline-flex items-center justify-center ${
        mode === 'hover' ? 'swell-ring-hover-target' : ''
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 ${ROUND_MAP[rounded]} ${COLOR_MAP[color]} ${ringClass}`}
      />
      <div className="relative z-10 inline-flex items-center justify-center">{children}</div>
    </div>
  );
};
