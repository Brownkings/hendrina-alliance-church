import React from 'react';
import { useInView } from '../../hooks/useInView';

interface RevealCardProps {
  children: React.ReactNode;
  delayMs?: number;
  variant?: 'slide' | 'mask-up' | 'mask-left';
  motionScale?: number;
  className?: string;
}

export const RevealCard: React.FC<RevealCardProps> = ({
  children,
  delayMs = 0,
  variant = 'slide',
  motionScale,
  className = ''
}) => {
  const [ref, isInView] = useInView<HTMLDivElement>();
  const clampedDelay = Math.min(delayMs, 180);

  const style: React.CSSProperties = {
    transitionDelay: `${clampedDelay}ms`,
    ...(typeof motionScale === 'number'
      ? ({ ['--motion-scale' as string]: motionScale } as React.CSSProperties)
      : {})
  };

  if (variant === 'mask-up' || variant === 'mask-left') {
    const maskClass = variant === 'mask-up' ? 'mask-reveal-up' : 'mask-reveal-left';
    return (
      <div
        ref={ref}
        data-visible={isInView ? 'true' : 'false'}
        style={style}
        className={`${maskClass} ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      style={style}
      className={`transition-all duration-300 ease-out will-change-transform ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
};
