import React from 'react';

interface BlurIconSwapProps {
  active: boolean;
  idleIcon: React.ReactNode;
  activeIcon: React.ReactNode;
  motionScale?: number;
  className?: string;
}

export const BlurIconSwap: React.FC<BlurIconSwapProps> = ({
  active,
  idleIcon,
  activeIcon,
  motionScale,
  className = 'w-5 h-5'
}) => {
  const layerStyle: React.CSSProperties | undefined =
    typeof motionScale === 'number'
      ? { transitionDuration: `${Math.max(50, Math.round(200 * motionScale))}ms` }
      : undefined;

  return (
    <span
      className={`relative inline-flex items-center justify-center flex-shrink-0 ${className}`}
    >
      <span
        aria-hidden={active}
        style={layerStyle}
        className={`absolute inset-0 flex items-center justify-center blur-icon-layer ${
          active
            ? 'opacity-0 scale-75 blur-[4px] pointer-events-none'
            : 'opacity-100 scale-100 blur-0'
        }`}
      >
        {idleIcon}
      </span>
      <span
        aria-hidden={!active}
        style={layerStyle}
        className={`absolute inset-0 flex items-center justify-center blur-icon-layer ${
          active
            ? 'opacity-100 scale-100 blur-0'
            : 'opacity-0 scale-75 blur-[4px] pointer-events-none'
        }`}
      >
        {activeIcon}
      </span>
    </span>
  );
};
