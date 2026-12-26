import React from 'react';
import { Heart } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { OptimizedImage } from '../ui/OptimizedImage';

interface HeroProps {
  onPlanVisit: () => void;
  onWatchSermon: () => void;
}

export const HeroFormula4: React.FC<HeroProps> = ({ onPlanVisit, onWatchSermon }) => {
  const { featureFlags, openGive, getImageBySlot } = useChurch();

  const photo1 = getImageBySlot('Hero Background', '/images/hero-worship.jpg');
  const photo2 = getImageBySlot('Community Fellowship', '/images/community-fellowship.jpg');
  const photo3 = getImageBySlot('Kids Ministry', '/images/kids-ministry.jpg');
  const photo4 = getImageBySlot('Youth Fellowship', '/images/youth-fellowship.jpg');
  const photo5 = getImageBySlot('Prayer Hands', '/images/prayer-hands.jpg');

  return (
    <section className="bg-cream-50 py-14 lg:py-20 border-b border-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold text-alliance-900 tracking-tight leading-tight mb-4">
            Welcome to Hendrina Alliance Church
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed mb-7">
            A community of faith, hope, and love where everyone belongs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onPlanVisit}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-alliance-600 hover:bg-alliance-700 text-white font-semibold text-sm shadow-sm transition-all"
            >
              Join Us for Worship
            </button>
            <button
              type="button"
              onClick={featureFlags.enableOnlineGiving ? openGive : onWatchSermon}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-7 py-3 rounded-xl bg-white hover:bg-alliance-50 text-alliance-700 border border-alliance-200 font-semibold text-sm transition-all"
            >
              <Heart className="w-4 h-4 text-crimson-600" />
              <span>{featureFlags.enableOnlineGiving ? 'Give' : 'Watch Sermons'}</span>
            </button>
          </div>
        </div>

        {/* 5-Photo Community Collage */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-4 h-[380px] sm:h-[440px]">
          <div className="col-span-2 md:col-span-5 relative rounded-2xl overflow-hidden shadow-card group">
            <OptimizedImage
              src={photo1}
              alt="Sunday Worship"
              priority
              sizes="(max-width: 768px) 100vw, 42vw"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-alliance-950/75 to-transparent p-4">
              <span className="text-sm font-semibold text-white">Sunday Worship</span>
            </div>
          </div>

          <div className="col-span-1 md:col-span-4 grid grid-rows-2 gap-3 sm:gap-4">
            <div className="relative rounded-2xl overflow-hidden shadow-card group">
              <OptimizedImage
                src={photo2}
                alt="Community Fellowship"
                sizes="(max-width: 768px) 50vw, 33vw"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-alliance-950/75 to-transparent p-3">
                <span className="text-xs font-semibold text-white">Fellowship</span>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-card group">
              <OptimizedImage
                src={photo3}
                alt="Children's Ministry"
                sizes="(max-width: 768px) 50vw, 33vw"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-alliance-950/75 to-transparent p-3">
                <span className="text-xs font-semibold text-white">Children's Church</span>
              </div>
            </div>
          </div>

          <div className="col-span-1 md:col-span-3 grid grid-rows-2 gap-3 sm:gap-4">
            <div className="relative rounded-2xl overflow-hidden shadow-card group">
              <OptimizedImage
                src={photo4}
                alt="Youth Fellowship"
                sizes="(max-width: 768px) 50vw, 33vw"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-alliance-950/75 to-transparent p-3">
                <span className="text-xs font-semibold text-white">Youth</span>
              </div>
            </div>
            <div className="relative rounded-2xl overflow-hidden shadow-card group">
              <OptimizedImage
                src={photo5}
                alt="Prayer & Scripture"
                sizes="(max-width: 768px) 50vw, 33vw"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-alliance-950/75 to-transparent p-3">
                <span className="text-xs font-semibold text-white">Prayer</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
