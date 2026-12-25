import React from 'react';
import { useChurch } from '../../context/ChurchContext';

interface HeroProps {
  onPlanVisit: () => void;
  onWatchSermon: () => void;
}

export const HeroFormula1: React.FC<HeroProps> = ({ onPlanVisit }) => {
  const { featureFlags, openGive, getImageBySlot } = useChurch();
  const heroImage = getImageBySlot('Hero Background', '/images/hero-worship.jpg');

  return (
    <section className="relative min-h-[78vh] lg:min-h-[84vh] flex items-center justify-center bg-alliance-950 overflow-hidden text-white">
      {/* Full-Bleed Authentic Old Site Sanctuary Photograph */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Church Congregation Worship at Hendrina Alliance Church"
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

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={onPlanVisit}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[#b91c1c] hover:bg-[#991b1b] text-white font-semibold text-base shadow-lg shadow-black/25 transition-all duration-200 hover:-translate-y-0.5"
          >
            Join Us for Worship
          </button>

          {featureFlags.enableOnlineGiving ? (
            <button
              type="button"
              onClick={openGive}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-alliance-800 font-semibold text-base shadow-lg shadow-black/15 transition-all duration-200 hover:-translate-y-0.5"
            >
              Give
            </button>
          ) : (
            <button
              type="button"
              onClick={onPlanVisit}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-alliance-800 font-semibold text-base shadow-lg transition-all duration-200"
            >
              Plan Your Visit
            </button>
          )}
        </div>
      </div>
    </section>
  );
};
