import React, { useId } from 'react';

export type TacsaLogoMode = 'compass' | 'portal' | 'blueprint' | 'static';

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
  const showSheen = mode === 'compass' || mode === 'blueprint';

  const logoGeometry = (fillMode: 'solid' | 'stroke') => (
    <>
      {/* Cross with exact transparent diamond cutout matching tacsa-logo.png */}
      <g mask={`url(#${maskId})`}>
        <rect
          x="101"
          y="81"
          width="18"
          height="201"
          fill={fillMode === 'solid' ? color : 'none'}
          stroke={fillMode === 'stroke' ? color : undefined}
          strokeWidth={fillMode === 'stroke' ? 3.2 : undefined}
          strokeLinejoin="miter"
          style={{ transformOrigin: '110px 182px' }}
          className={
            fillMode === 'stroke'
              ? 'preload-stroke-cross-v'
              : mode === 'compass'
              ? 'preload-cross-v'
              : mode === 'blueprint'
              ? 'preload-bp-cross-v'
              : mode === 'portal'
              ? 'preload-portal-fill'
              : ''
          }
        />
        <rect
          x="41"
          y="137"
          width="138"
          height="18"
          fill={fillMode === 'solid' ? color : 'none'}
          stroke={fillMode === 'stroke' ? color : undefined}
          strokeWidth={fillMode === 'stroke' ? 3.2 : undefined}
          strokeLinejoin="miter"
          style={{ transformOrigin: '110px 146px' }}
          className={
            fillMode === 'stroke'
              ? 'preload-stroke-cross-h'
              : mode === 'compass'
              ? 'preload-cross-h'
              : mode === 'blueprint'
              ? 'preload-bp-cross-h'
              : mode === 'portal'
              ? 'preload-portal-fill'
              : ''
          }
        />
      </g>

      {/* Four Compass Arrows around (157, 224) */}
      <g transform="translate(157 224)">
        {ANGLES.map((angle, i) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <polygon
              points={ARROW_POINTS}
              fill={fillMode === 'solid' ? color : 'none'}
              stroke={fillMode === 'stroke' ? color : undefined}
              strokeWidth={fillMode === 'stroke' ? 3.2 : undefined}
              strokeLinejoin="round"
              style={{
                transformOrigin: '0px -28px',
                animationDelay:
                  fillMode === 'stroke'
                    ? `${140 + i * 70}ms`
                    : mode === 'compass'
                    ? `${320 + i * 65}ms`
                    : mode === 'blueprint'
                    ? `${240 + i * 60}ms`
                    : mode === 'portal'
                    ? '540ms'
                    : undefined
              }}
              className={
                fillMode === 'stroke'
                  ? 'preload-stroke-arrow'
                  : mode === 'compass'
                  ? 'preload-arrow-out'
                  : mode === 'blueprint'
                  ? 'preload-arrow-in'
                  : mode === 'portal'
                  ? 'preload-portal-fill'
                  : ''
              }
            />
          </g>
        ))}
      </g>
    </>
  );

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

        {showSheen && (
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

      {mode === 'portal' && logoGeometry('stroke')}
      {logoGeometry('solid')}

      {/* Subtle diagonal shimmer clipped precisely to the emblem */}
      {showSheen && (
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
