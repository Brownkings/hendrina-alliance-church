import React from 'react';
import { Heart, Clock, BookOpen, Music } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { OptimizedImage } from '../ui/OptimizedImage';
import { SplitButton } from '../ui/SplitButton';
import { DirectionalButton } from '../ui/DirectionalButton';
import { ViewfinderFrame } from '../ui/ViewfinderFrame';
import { RevealCard } from '../ui/RevealCard';

interface HeroProps {
  onPlanVisit: () => void;
  onWatchSermon: () => void;
}

export const HeroFormula4: React.FC<HeroProps> = ({ onWatchSermon }) => {
  const { featureFlags, openGive, openPlanVisit, getImageBySlot } = useChurch();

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
          <div className="flex flex-wrap items-center justify-center gap-3.5">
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
              variant="outline-alliance"
              size="lg"
              className="w-auto min-w-[140px]"
              onClick={featureFlags.enableOnlineGiving ? openGive : onWatchSermon}
            >
              {featureFlags.enableOnlineGiving ? (
                <>
                  <Heart className="w-4 h-4 text-crimson-600" />
                  <span>Give</span>
                </>
              ) : (
                'Watch Sermons'
              )}
            </DirectionalButton>
          </div>
        </div>

        {/* 5-Photo Community Collage with ViewfinderFrame + RevealCard stagger */}
        <div className="grid grid-cols-2 md:grid-cols-12 gap-3 sm:gap-4 h-[380px] sm:h-[440px]">
          <RevealCard delayMs={0} className="col-span-2 md:col-span-5 h-full">
            <ViewfinderFrame label="WORSHIP" className="h-full rounded-2xl shadow-card">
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
            </ViewfinderFrame>
          </RevealCard>

          <RevealCard delayMs={70} className="col-span-1 md:col-span-4 h-full">
            <div className="grid grid-rows-2 gap-3 sm:gap-4 h-full">
              <ViewfinderFrame label="FELLOWSHIP" className="rounded-2xl shadow-card">
                <OptimizedImage
                  src={photo2}
                  alt="Community Fellowship"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-alliance-950/75 to-transparent p-3">
                  <span className="text-xs font-semibold text-white">Fellowship</span>
                </div>
              </ViewfinderFrame>
              <ViewfinderFrame label="KIDS" className="rounded-2xl shadow-card">
                <OptimizedImage
                  src={photo3}
                  alt="Children's Ministry"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-alliance-950/75 to-transparent p-3">
                  <span className="text-xs font-semibold text-white">Children's Church</span>
                </div>
              </ViewfinderFrame>
            </div>
          </RevealCard>

          <RevealCard delayMs={140} className="col-span-1 md:col-span-3 h-full">
            <div className="grid grid-rows-2 gap-3 sm:gap-4 h-full">
              <ViewfinderFrame label="YOUTH" className="rounded-2xl shadow-card">
                <OptimizedImage
                  src={photo4}
                  alt="Youth Fellowship"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-alliance-950/75 to-transparent p-3">
                  <span className="text-xs font-semibold text-white">Youth</span>
                </div>
              </ViewfinderFrame>
              <ViewfinderFrame label="PRAYER" className="rounded-2xl shadow-card">
                <OptimizedImage
                  src={photo5}
                  alt="Prayer & Scripture"
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-alliance-950/75 to-transparent p-3">
                  <span className="text-xs font-semibold text-white">Prayer</span>
                </div>
              </ViewfinderFrame>
            </div>
          </RevealCard>
        </div>
      </div>
    </section>
  );
};
