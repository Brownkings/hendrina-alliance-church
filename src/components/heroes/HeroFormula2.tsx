import React from 'react';
import { MapPin, Heart, Clock, BookOpen, Music } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { OptimizedImage } from '../ui/OptimizedImage';
import { SplitButton } from '../ui/SplitButton';
import { DirectionalButton } from '../ui/DirectionalButton';

interface HeroProps {
  onPlanVisit: () => void;
  onWatchSermon: () => void;
}

export const HeroFormula2: React.FC<HeroProps> = ({ onWatchSermon }) => {
  const { featureFlags, openGive, openPlanVisit, getImageBySlot } = useChurch();
  const heroImage = getImageBySlot('Hero Background', '/images/hero-worship.jpg');

  return (
    <section className="relative min-h-[82vh] flex flex-col justify-end bg-alliance-950 text-white pb-16 sm:pb-20">
      {/* overflow-hidden scoped here so SplitButton popover is never clipped */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <OptimizedImage
          src={heroImage}
          alt="Hendrina Alliance Congregation"
          priority
          sizes="100vw"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-alliance-950/90 via-alliance-900/50 to-alliance-950/25" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="border-l-4 border-crimson-600 pl-6 sm:pl-8 py-2 max-w-3xl">
          <div className="flex items-center gap-2 text-alliance-200 font-semibold text-xs sm:text-sm tracking-wider uppercase mb-3">
            <MapPin className="w-4 h-4" />
            <span>Hendrina Alliance Church • Mpumalanga</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-tight text-white mb-4">
            Welcome to Hendrina Alliance Church
          </h1>

          <p className="text-lg sm:text-xl text-slate-100/90 font-normal max-w-2xl leading-relaxed mb-8">
            Follow Jesus. Find Freedom. Discover Purpose. Make a Difference and Share the same.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 sm:gap-4">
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
                variant="outline-white"
                size="lg"
                className="w-auto min-w-[140px]"
                onClick={openGive}
              >
                <Heart className="w-4 h-4" />
                <span>Give</span>
              </DirectionalButton>
            ) : (
              <DirectionalButton
                variant="outline-white"
                size="lg"
                className="w-auto min-w-[160px]"
                onClick={onWatchSermon}
              >
                Watch Sermons
              </DirectionalButton>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
