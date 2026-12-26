import React from 'react';
import { TacsaLogoSvg } from '../ui/TacsaLogoSvg';
import { OptimizedImage } from '../ui/OptimizedImage';

interface ChurchLogoProps {
  src: string;
  alt?: string;
  className?: string;
  priority?: boolean;
  variant?: 'blue' | 'white';
}

export const ChurchLogo: React.FC<ChurchLogoProps> = ({
  src,
  alt = 'Hendrina Alliance Church Logo',
  className = 'w-auto h-10',
  priority = false,
  variant = 'blue'
}) => {
  const useOfficialVector = !src || src.includes('tacsa-logo');

  if (useOfficialVector) {
    return <TacsaLogoSvg variant={variant} mode="static" className={className} />;
  }

  return (
    <OptimizedImage
      src={src}
      alt={alt}
      priority={priority}
      className={className}
    />
  );
};
