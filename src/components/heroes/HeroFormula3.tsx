import React from 'react';
import { Clock, MapPin, Heart } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { CHURCH_CONTACT } from '../../data/initialData';
import { OptimizedImage } from '../ui/OptimizedImage';

interface HeroProps {
  onPlanVisit: () => void;
  onWatchSermon: () => void;
}

export const HeroFormula3: React.FC<HeroProps> = ({ onPlanVisit, onWatchSermon }) => {
  const { featureFlags, openGive, getImageBySlot } = useChurch();
  const heroImage = getImageBySlot('Community Fellowship', '/images/community-fellowship.jpg');

  return (
    <section className="relative min-h-[78vh] flex items-center bg-alliance-950 overflow-hidden text-white">
      <div className="absolute inset-0 z-0">
        <OptimizedImage
          src={heroImage}
          alt="Hendrina Alliance Fellowship"
          priority
          sizes="100vw"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-alliance-950/90 via-alliance-900/75 to-alliance-950/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-white border border-white/25 font-semibold tracking-wider text-xs uppercase mb-5">
              A Community of Faith, Hope &amp; Love
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight mb-6">
              Where Everyone Belongs in Christ.
            </h1>
            <p className="text-lg text-slate-200 font-normal leading-relaxed max-w-xl mb-8">
              Whether you're seeking spiritual growth, community connection, or simply exploring faith, we welcome you with open arms.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={onPlanVisit}
                className="px-8 py-3.5 rounded-xl bg-alliance-600 hover:bg-alliance-700 text-white font-semibold text-base shadow-lg transition-all"
              >
                Join Us for Worship
              </button>
              <button
                type="button"
                onClick={featureFlags.enableOnlineGiving ? openGive : onWatchSermon}
                className="px-8 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-base border border-white/40 backdrop-blur-sm transition-all"
              >
                {featureFlags.enableOnlineGiving ? 'Give' : 'Watch Sermons'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="p-7 rounded-2xl bg-white text-slate-800 shadow-2xl space-y-5">
              <h3 className="text-lg font-bold text-alliance-900 border-b border-slate-100 pb-3">
                Join Us This Week
              </h3>
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-alliance-50 text-alliance-600">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">Service Times</h4>
                  <p className="text-slate-600 text-sm">Sunday: 9:00 AM &amp; 11:00 AM</p>
                  <p className="text-slate-600 text-sm">Wednesday: 6:00 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-alliance-50 text-alliance-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">Location</h4>
                  <p className="text-slate-600 text-sm">{CHURCH_CONTACT.street}</p>
                  <p className="text-slate-600 text-sm">{CHURCH_CONTACT.area}</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-crimson-50 text-crimson-700">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 text-sm">First Time?</h4>
                  <p className="text-slate-600 text-sm">Come as you are — our greeters would love to welcome you!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
