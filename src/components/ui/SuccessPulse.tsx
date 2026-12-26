import React, { useEffect, useRef, useState } from 'react';

interface SuccessPulseProps {
  active?: boolean;
  triggerKey?: number;
  tone?: 'emerald' | 'alliance' | 'crimson';
  rounded?: 'lg' | 'xl' | '2xl' | 'full';
  className?: string;
  children: React.ReactNode;
}

const RING_TONE: Record<NonNullable<SuccessPulseProps['tone']>, string> = {
  emerald: 'border-emerald-500',
  alliance: 'border-alliance-500',
  crimson: 'border-[#b91c1c]'
};

const ROUNDED_MAP: Record<NonNullable<SuccessPulseProps['rounded']>, string> = {
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  full: 'rounded-full'
};

export const SuccessPulse: React.FC<SuccessPulseProps> = ({
  active = false,
  triggerKey,
  tone = 'emerald',
  rounded = 'xl',
  className = '',
  children
}) => {
  const [pulseId, setPulseId] = useState(0);
  const [pulsing, setPulsing] = useState(false);
  const prevActive = useRef(false);
  const prevKey = useRef<number | undefined>(triggerKey);

  useEffect(() => {
    const activatedByBool = active && !prevActive.current;
    const activatedByKey =
      typeof triggerKey === 'number' &&
      triggerKey > 0 &&
      triggerKey !== prevKey.current;

    prevActive.current = active;
    prevKey.current = triggerKey;

    if (!activatedByBool && !activatedByKey) return;

    setPulseId(id => id + 1);
    setPulsing(true);
    const timer = window.setTimeout(() => setPulsing(false), 580);
    return () => window.clearTimeout(timer);
  }, [active, triggerKey]);

  const radius = ROUNDED_MAP[rounded];
  const ringBorder = RING_TONE[tone];

  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      {pulsing && (
        <>
          <span
            key={`r1-${pulseId}`}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 border-2 ${ringBorder} ${radius} success-pulse-ring`}
          />
          <span
            key={`r2-${pulseId}`}
            aria-hidden="true"
            style={{ animationDelay: '110ms' }}
            className={`pointer-events-none absolute inset-0 border-2 ${ringBorder} ${radius} success-pulse-ring opacity-0`}
          />
        </>
      )}
      <span
        key={pulsing ? `pop-${pulseId}` : 'idle'}
        className={`inline-flex items-center justify-center ${
          pulsing ? 'success-pulse-active' : ''
        }`}
      >
        {children}
      </span>
    </span>
  );
};
