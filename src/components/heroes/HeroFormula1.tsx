import React from 'react';
import { Clock, BookOpen, Music } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { SplitButton } from '../ui/SplitButton';
import { DirectionalButton } from '../ui/DirectionalButton';
import { OptimizedImage } from '../ui/OptimizedImage';

interface HeroProps {
  onPlanVisit: () => void;
  onWatchSermon: () => void;
}

export const HeroFormula1: React.FC<HeroProps> = () => {
  const { featureFlags, openGive, openPlanVisit, getImageBySlot } = useChurch();
  const heroImage = getImageBySlot('Hero Background', '/images/hero-worship.jpg');

  return (
    <section className="relative min-h-[78vh] lg:min-h-[84vh] flex items-center justify-center bg-alliance-950 text-white">
      {/* Full-Bleed Authentic Old Site Sanctuary Photograph — overflow-hidden scoped here so SplitButton popover is never clipped */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <OptimizedImage
          src={heroImage}
          alt="Church Congregation Worship at Hendrina Alliance Church"
          priority
          sizes="100vw"
          className="w-full h-full object-cover object-center"
        />
        {/* Blue-to-crimson gradient veil matching the Old Site */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#133485]/80 via-[#2a2768]/65 to-[#a81c24]/80" />
      </div>

      {/* Centered Editorial Copy matching Old Site */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.12] mb-6 drop-shadow-sm">
          Welcome to Hendrina Alliance Church
        </h1>

        <p className="text-lg sm:text-2xl text-slate-100/95 font-normal leading-relaxed max-w-2xl mx-auto mb-10">
          A community of faith, hope, and love where everyone belongs
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
          <SplitButton
            variant="crimson"
            size="lg"
            align="left"
            ariaLabel="Pick a specific worship service"
            label="Join Us for Worship"
            onPrimaryClick={() => openPlanVisit('9am')}
            items={[
              {
                label: 'Sunday 9:00 AM',
                description: 'Morning Worship • Traditional & Hymns',
                icon: <Clock className="w-4 h-4 text-alliance-600" />,
                onClick: () => openPlanVisit('9am')
              },
              {
                label: 'Sunday 11:00 AM',
                description: 'Contemporary Worship • Coffee & Kids',
                icon: <Music className="w-4 h-4 text-[#b91c1c]" />,
                onClick: () => openPlanVisit('11am')
              },
              {
                label: 'Wednesday 7:00 PM',
                description: 'Midweek Bible Study & Prayer',
                icon: <BookOpen className="w-4 h-4 text-alliance-600" />,
                onClick: () => openPlanVisit('wednesday')
              }
            ]}
          />

          {featureFlags.enableOnlineGiving ? (
            <DirectionalButton
              variant="white"
              size="lg"
              className="w-auto min-w-[140px]"
              onClick={openGive}
            >
              Give
            </DirectionalButton>
          ) : (
            <DirectionalButton
              variant="white"
              size="lg"
              className="w-auto min-w-[160px]"
              onClick={() => openPlanVisit('9am')}
            >
              Plan Your Visit
            </DirectionalButton>
          )}
        </div>
      </div>
    </section>
  );
};
