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
    const maskStyle: React.CSSProperties = {
      animationDelay: `${clampedDelay}ms`,
      ...(typeof motionScale === 'number'
        ? { animationDuration: `${Math.max(80, Math.round(340 * motionScale))}ms` }
        : {})
    };
    return (
      <div
        ref={ref}
        data-visible={isInView ? 'true' : 'false'}
        style={maskStyle}
        className={`${maskClass} ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${clampedDelay}ms`,
        ...(typeof motionScale === 'number'
          ? { transitionDuration: `${Math.max(80, Math.round(300 * motionScale))}ms` }
          : {})
      }}
      className={`transition-all duration-300 ease-out will-change-transform ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
};
