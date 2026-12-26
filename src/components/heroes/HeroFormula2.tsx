import React from 'react';
import { MapPin, Heart } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { OptimizedImage } from '../ui/OptimizedImage';

interface HeroProps {
  onPlanVisit: () => void;
  onWatchSermon: () => void;
}

export const HeroFormula2: React.FC<HeroProps> = ({ onPlanVisit, onWatchSermon }) => {
  const { featureFlags, openGive, getImageBySlot } = useChurch();
  const heroImage = getImageBySlot('Hero Background', '/images/hero-worship.jpg');

  return (
    <section className="relative min-h-[82vh] flex flex-col justify-end bg-alliance-950 overflow-hidden text-white pb-16 sm:pb-20">
      <div className="absolute inset-0 z-0">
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

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onPlanVisit}
              className="px-8 py-3.5 rounded-xl bg-alliance-600 hover:bg-alliance-700 text-white font-semibold text-base shadow-lg transition-all"
            >
              Join Us for Worship
            </button>

            {featureFlags.enableOnlineGiving ? (
              <button
                type="button"
                onClick={openGive}
                className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/50 font-semibold text-base backdrop-blur-sm transition-all"
              >
                <Heart className="w-4 h-4" />
                <span>Give</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onWatchSermon}
                className="px-8 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/50 font-semibold text-base backdrop-blur-sm transition-all"
              >
                Watch Sermons
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
