import React from 'react';
import { Clock, MapPin, Heart, BookOpen, Music } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { CHURCH_CONTACT } from '../../data/initialData';
import { OptimizedImage } from '../ui/OptimizedImage';
import { SplitButton } from '../ui/SplitButton';
import { DirectionalButton } from '../ui/DirectionalButton';

interface HeroProps {
  onPlanVisit: () => void;
  onWatchSermon: () => void;
}

export const HeroFormula3: React.FC<HeroProps> = ({ onWatchSermon }) => {
  const { featureFlags, openGive, openPlanVisit, getImageBySlot } = useChurch();
  const heroImage = getImageBySlot('Community Fellowship', '/images/community-fellowship.jpg');

  return (
    <section className="relative min-h-[78vh] flex items-center bg-alliance-950 text-white">
      {/* overflow-hidden scoped here so SplitButton popover is never clipped */}
      <div className="absolute inset-0 z-0 overflow-hidden">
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
              <DirectionalButton
                variant="outline-white"
                size="lg"
                className="w-auto min-w-[140px]"
                onClick={featureFlags.enableOnlineGiving ? openGive : onWatchSermon}
              >
                {featureFlags.enableOnlineGiving ? (
                  <>
                    <Heart className="w-4 h-4" />
                    <span>Give</span>
                  </>
                ) : (
                  'Watch Sermons'
                )}
              </DirectionalButton>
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
