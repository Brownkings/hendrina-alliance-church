import React, { useState, useEffect, useRef } from 'react';

interface ViewfinderFrameProps {
  children: React.ReactNode;
  label?: string;
  className?: string;
  onClick?: () => void;
}

export const ViewfinderFrame: React.FC<ViewfinderFrameProps> = ({
  children,
  label = 'EXPLORE',
  className = '',
  onClick
}) => {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const [isFinePointer, setIsFinePointer] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      setIsFinePointer(window.matchMedia('(pointer: fine)').matches);
    }
  }, []);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = frameRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  const isInteractive = Boolean(onClick);

  return (
    <div
      ref={frameRef}
      onClick={onClick}
      onMouseEnter={e => {
        if (isInteractive) handleMove(e);
        setHovered(true);
      }}
      onMouseMove={e => {
        if (isInteractive) handleMove(e);
      }}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden group ${isFinePointer && hovered && isInteractive ? 'cursor-none' : ''} ${className}`}
    >
      {children}

      {/* Frame edge corner brackets subtle reveal */}
      <div className="pointer-events-none absolute inset-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/80 rounded-tl-sm" />
        <span className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-white/80 rounded-tr-sm" />
        <span className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-white/80 rounded-bl-sm" />
        <span className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/80 rounded-br-sm" />
      </div>

      {/* Floating camera viewfinder reticle following pointer (clickable frames on desktop fine pointer only) */}
      {isFinePointer && isInteractive && (
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${hovered ? 1 : 0.65})`
          }}
          className={`pointer-events-none absolute top-0 left-0 z-20 transition-opacity duration-150 ease-out ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="relative w-16 h-16 flex items-center justify-center">
            <span className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-white drop-shadow" />
            <span className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-white drop-shadow" />
            <span className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-white drop-shadow" />
            <span className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-white drop-shadow" />
            <span className="px-2 py-0.5 rounded bg-alliance-950/80 backdrop-blur-sm text-[9px] font-bold tracking-widest text-white whitespace-nowrap shadow">
              {label}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
