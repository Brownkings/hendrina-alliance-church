import React from 'react';
import { useInView } from '../../hooks/useInView';

interface RevealCardProps {
  children: React.ReactNode;
  delayMs?: number;
  className?: string;
}

export const RevealCard: React.FC<RevealCardProps> = ({
  children,
  delayMs = 0,
  className = ''
}) => {
  const [ref, isInView] = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-500 ease-out will-change-transform ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
      } ${className}`}
    >
      {children}
    </div>
  );
};
