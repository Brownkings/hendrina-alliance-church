import React, { useEffect, useRef, useState } from 'react';

const RESPONSIVE_WEBP_WIDTHS: Record<string, number> = {
  'hero-worship': 1024,
  'geometric-bg': 1024,
  'community-fellowship': 1152,
  'kids-ministry': 1152,
  'prayer-hands': 1152,
  'worship-service': 1200,
  'youth-fellowship': 1152,
  'mens-fellowship': 1248,
  'ladies-celebration': 1152,
  'family-fun-soccer': 1280,
  'bokaap-vision-trip': 1280,
  'civic-prayer': 1152,
  'family-fun-sack-race': 960,
  'kids-jumping-castle': 864,
  'kids-thumbs-up': 960,
  'health-outreach': 960,
  'family-fun-fellowship': 960,
};

const SINGLE_WEBP_STEMS = new Set(['tacsa-logo']);

interface OptimizedImageProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt' | 'loading' | 'decoding'> {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  lazy?: boolean;
}

interface WebpSource {
  srcSet: string;
  sizes?: string;
}

function resolveWebpSource(src: string, sizes?: string): WebpSource | null {
  if (!src || /^(https?:|data:|blob:)/i.test(src) || /\.svg(\?.*)?$/i.test(src)) {
    return null;
  }

  const match = src.match(/^(.*\/images\/)([a-z0-9-]+)\.(jpe?g|png)(\?.*)?$/i);
  if (!match) return null;

  const [, prefix, rawStem, , query = ''] = match;
  const stem = rawStem.toLowerCase();

  if (stem in RESPONSIVE_WEBP_WIDTHS) {
    const fullWidth = RESPONSIVE_WEBP_WIDTHS[stem];
    return {
      srcSet: `${prefix}${stem}-sm.webp${query} 640w, ${prefix}${stem}.webp${query} ${fullWidth}w`,
      sizes: sizes || '(max-width: 768px) 100vw, 50vw',
    };
  }

  if (SINGLE_WEBP_STEMS.has(stem)) {
    return {
      srcSet: `${prefix}${stem}.webp${query}`,
    };
  }

  return null;
}

export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  className = '',
  sizes,
  priority = false,
  lazy = true,
  width,
  height,
  onLoad,
  onError,
  ...rest
}) => {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [loaded, setLoaded] = useState<boolean>(Boolean(priority));

  useEffect(() => {
    if (priority) {
      setLoaded(true);
      return;
    }
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src, priority]);

  const webpSource = resolveWebpSource(src, sizes);
  const hasTransitionClass = /\btransition(-[a-z]+)?\b/.test(className);
  const fadeClasses = !priority
    ? `${hasTransitionClass ? '' : 'transition-opacity duration-300 motion-reduce:transition-none '}${
        loaded ? '' : 'opacity-0'
      }`
    : '';

  const imgProps = {
    fetchPriority: priority ? 'high' : 'auto',
  } as Record<string, string>;

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setLoaded(true);
    onLoad?.(e);
  };

  const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    setLoaded(true);
    onError?.(e);
  };

  const imgElement = (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority || !lazy ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onLoad={handleLoad}
      onError={handleError}
      className={`${className} ${fadeClasses}`.trim()}
      {...imgProps}
      {...rest}
    />
  );

  if (!webpSource) {
    return imgElement;
  }

  return (
    <picture className="contents">
      <source type="image/webp" srcSet={webpSource.srcSet} sizes={webpSource.sizes} />
      {imgElement}
    </picture>
  );
};
