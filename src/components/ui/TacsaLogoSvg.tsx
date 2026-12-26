import React, { useId } from 'react';

export type TacsaLogoMode = 'compass' | 'static';

interface TacsaLogoSvgProps {
  variant?: 'blue' | 'white';
  mode?: TacsaLogoMode;
  className?: string;
}

const ARROW_POINTS = '0,-67 31,-36 21.5,-26.5 8,-40 8,-8 -8,-8 -8,-40 -21.5,-26.5 -31,-36';
const ANGLES = [0, 90, 180, 270];

export const TacsaLogoSvg: React.FC<TacsaLogoSvgProps> = ({
  variant = 'blue',
  mode = 'static',
  className = 'w-32 h-auto'
}) => {
  const uid = useId().replace(/:/g, '');
  const maskId = `tacsa-cross-mask-${uid}`;
  const sheenClipId = `tacsa-sheen-clip-${uid}`;
  const color = variant === 'white' ? '#ffffff' : '#0341a6';
  const isCompass = mode === 'compass';

  return (
    <svg
      viewBox="32 72 200 228"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Hendrina Alliance Church Emblem"
      className={className}
    >
      <defs>
        {/* Transparent diamond separator around the 4-arrow compass */}
        <mask id={maskId}>
          <rect x="0" y="0" width="264" height="320" fill="white" />
          <polygon points="157,151 230,224 157,297 84,224" fill="black" />
        </mask>

        {isCompass && (
          <>
            <clipPath id={sheenClipId}>
              <g mask={`url(#${maskId})`}>
                <rect x="101" y="81" width="18" height="201" />
                <rect x="41" y="137" width="138" height="18" />
              </g>
              <g transform="translate(157 224)">
                {ANGLES.map(angle => (
                  <g key={angle} transform={`rotate(${angle})`}>
                    <polygon points={ARROW_POINTS} />
                  </g>
                ))}
              </g>
            </clipPath>
            <linearGradient id={`${sheenClipId}-grad`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="white" stopOpacity="0" />
              <stop offset="45%" stopColor="white" stopOpacity="0.65" />
              <stop offset="55%" stopColor="white" stopOpacity="0.65" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </linearGradient>
          </>
        )}
      </defs>

      {/* Cross with exact transparent diamond cutout matching tacsa-logo.png */}
      <g mask={`url(#${maskId})`}>
        <rect
          x="101"
          y="81"
          width="18"
          height="201"
          fill={color}
          style={{ transformOrigin: '110px 182px' }}
          className={isCompass ? 'preload-cross-v' : ''}
        />
        <rect
          x="41"
          y="137"
          width="138"
          height="18"
          fill={color}
          style={{ transformOrigin: '110px 146px' }}
          className={isCompass ? 'preload-cross-h' : ''}
        />
      </g>

      {/* Four Compass Arrows around (157, 224) */}
      <g transform="translate(157 224)">
        {ANGLES.map((angle, i) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <polygon
              points={ARROW_POINTS}
              fill={color}
              style={{
                transformOrigin: '0px -28px',
                animationDelay: isCompass ? `${320 + i * 65}ms` : undefined
              }}
              className={isCompass ? 'preload-arrow-out' : ''}
            />
          </g>
        ))}
      </g>

      {/* Subtle diagonal shimmer clipped precisely to the emblem */}
      {isCompass && (
        <g clipPath={`url(#${sheenClipId})`} pointerEvents="none">
          <rect
            x="-120"
            y="60"
            width="95"
            height="260"
            transform="skewX(-22)"
            fill={`url(#${sheenClipId}-grad)`}
            className="preload-sheen"
          />
        </g>
      )}
    </svg>
  );
};
