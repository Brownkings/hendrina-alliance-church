import React from 'react';

interface SpinningStampProps {
  text?: string;
  size?: 'sm' | 'md' | 'lg';
  tone?: 'alliance' | 'crimson' | 'cream';
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-20 h-20',
  md: 'w-24 h-24',
  lg: 'w-28 h-28'
};

export const SpinningStamp: React.FC<SpinningStampProps> = ({
  text = 'HENDRINA ALLIANCE • WELCOME HOME • ',
  size = 'md',
  tone = 'alliance',
  className = ''
}) => {
  const uid = React.useId().replace(/:/g, '');
  const colors =
    tone === 'crimson'
      ? { ring: 'bg-[#b91c1c] text-white border-white/80', text: '#ffffff', stroke: '#ffffff' }
      : tone === 'cream'
      ? { ring: 'bg-cream-50 text-alliance-800 border-alliance-200', text: '#15438b', stroke: '#b91c1c' }
      : { ring: 'bg-alliance-900 text-white border-white', text: '#ffffff', stroke: '#ffffff' };

  return (
    <div
      className={`stamp-wrap relative rounded-full border-2 shadow-xl flex items-center justify-center select-none ${colors.ring} ${SIZE_MAP[size]} ${className}`}
      title="Hendrina Alliance Church Seal"
    >
      <svg viewBox="0 0 120 120" className="w-full h-full stamp-spin">
        <defs>
          <path
            id={`stamp-path-${uid}`}
            d="M 60,60 m -42,0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0"
          />
        </defs>
        <text
          fill={colors.text}
          fontSize="10.2"
          fontWeight="700"
          letterSpacing="2.1"
        >
          <textPath href={`#stamp-path-${uid}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      {/* Crisp stationary center cross emblem */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke={colors.stroke} strokeWidth="2.5" strokeLinecap="round">
          <line x1="12" y1="4" x2="12" y2="20" />
          <line x1="6" y1="10" x2="18" y2="10" />
        </svg>
      </div>
    </div>
  );
};
