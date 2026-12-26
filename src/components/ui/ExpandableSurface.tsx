import React from 'react';

interface ExpandableSurfaceProps {
  open: boolean;
  motionScale?: number;
  className?: string;
  children: React.ReactNode;
}

export const ExpandableSurface: React.FC<ExpandableSurfaceProps> = ({
  open,
  motionScale,
  className = '',
  children
}) => {
  const style =
    typeof motionScale === 'number'
      ? ({ ['--motion-scale' as string]: motionScale } as React.CSSProperties)
      : undefined;

  return (
    <div
      data-open={open ? 'true' : 'false'}
      aria-hidden={!open}
      style={style}
      className={`expand-grid ${className}`}
    >
      <div className="expand-grid-inner">{children}</div>
    </div>
  );
};
