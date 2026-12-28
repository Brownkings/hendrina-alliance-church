import React from 'react';
import { OptimizedImage } from '../ui/OptimizedImage';
import { TacsaLogoSvg } from '../ui/TacsaLogoSvg';

const NON_PORTRAIT_STEMS = [
  'tacsa-logo',
  'youth-fellowship',
  'kids-ministry',
  'community-fellowship',
  'worship-service',
  'hero-worship',
  'prayer-hands',
  'geometric-bg',
  'vision-poster'
];

const HONORIFIC_PREFIXES = new Set([
  'prophet',
  'pastor',
  'rev',
  'rev.',
  'reverend',
  'elder',
  'dr',
  'dr.',
  'bishop',
  'apostle',
  'deacon',
  'mr',
  'mr.',
  'mrs',
  'mrs.',
  'ms',
  'ms.'
]);

export function isRealPortrait(src?: string): boolean {
  if (!src) return false;
  const trimmed = src.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:image/')) return true;
  const lower = trimmed.toLowerCase();
  return !NON_PORTRAIT_STEMS.some(stem => lower.includes(stem));
}

export function getInitials(name: string): string {
  const parts = name
    .trim()
    .split(/\s+/)
    .filter(part => part.length > 0 && !HONORIFIC_PREFIXES.has(part.toLowerCase()));
  if (parts.length === 0) return 'HA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export type LeaderAvatarSize = 'sm' | 'md' | 'lg' | 'xl';

interface LeaderAvatarProps {
  name: string;
  src?: string;
  tone?: 'alliance' | 'crimson';
  size?: LeaderAvatarSize;
  badge?: string;
  className?: string;
}

const SIZE_CLASSES: Record<
  LeaderAvatarSize,
  { wrap: string; rounded: string; text: string; watermark: string; imgSizes: string }
> = {
  sm: {
    wrap: 'w-11 h-11',
    rounded: 'rounded-xl',
    text: 'text-sm tracking-wide',
    watermark: 'w-8 h-8 -bottom-1.5 -right-1.5',
    imgSizes: '44px'
  },
  md: {
    wrap: 'w-16 h-16',
    rounded: 'rounded-2xl',
    text: 'text-lg tracking-wider',
    watermark: 'w-11 h-11 -bottom-2 -right-2',
    imgSizes: '64px'
  },
  lg: {
    wrap: 'w-20 h-20 sm:w-24 sm:h-24',
    rounded: 'rounded-2xl',
    text: 'text-2xl tracking-wider',
    watermark: 'w-14 h-14 -bottom-2.5 -right-2.5',
    imgSizes: '96px'
  },
  xl: {
    wrap: 'w-36 h-36 sm:w-48 sm:h-48 lg:w-56 lg:h-56',
    rounded: 'rounded-3xl',
    text: 'text-4xl sm:text-5xl lg:text-6xl tracking-wider',
    watermark: 'w-28 h-28 sm:w-36 sm:h-36 -bottom-5 -right-4',
    imgSizes: '(max-width: 1024px) 192px, 224px'
  }
};

export const LeaderAvatar: React.FC<LeaderAvatarProps> = ({
  name,
  src,
  tone = 'alliance',
  size = 'md',
  badge,
  className = ''
}) => {
  const s = SIZE_CLASSES[size];
  const hasPhoto = isRealPortrait(src);
  const initials = getInitials(name);

  const gradientClass =
    tone === 'crimson'
      ? 'bg-gradient-to-br from-[#b91c1c] via-[#991b1b] to-[#681717]'
      : 'bg-gradient-to-br from-[#15438b] via-[#10346e] to-[#091b3b]';

  return (
    <div className={`relative inline-flex flex-shrink-0 ${className}`}>
      <div
        className={`${s.wrap} ${s.rounded} relative overflow-hidden flex items-center justify-center shadow-md ring-1 ring-black/5 ${
          hasPhoto ? 'bg-cream-100' : gradientClass
        }`}
      >
        {hasPhoto ? (
          <OptimizedImage
            src={src!}
            alt={name}
            sizes={s.imgSizes}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.22),transparent_60%)]"
            />
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute ${s.watermark} opacity-[0.12]`}
            >
              <TacsaLogoSvg variant="white" className="w-full h-full block" />
            </span>
            <span
              aria-hidden="true"
              className={`relative z-10 font-extrabold text-white select-none leading-none ${s.text}`}
            >
              {initials}
            </span>
          </>
        )}
      </div>

      {badge && (
        <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-white text-alliance-900 border border-slate-200/90 shadow-sm text-[10px] font-bold uppercase tracking-wider">
          {badge}
        </span>
      )}
    </div>
  );
};
