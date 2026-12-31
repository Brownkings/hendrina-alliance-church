import React, { useRef, useState } from 'react';
import {
  Heart,
  CheckCircle2,
  Sparkles,
  Users,
  HeartHandshake,
  Layers,
  ChevronLeft,
  ChevronRight,
  ChevronDown
} from 'lucide-react';
import { useChurch } from '../context/ChurchContext';
import { RevealCard } from '../components/ui/RevealCard';
import { SpinningStamp } from '../components/ui/SpinningStamp';
import { DirectionalButton } from '../components/ui/DirectionalButton';
import { SwellingRing } from '../components/ui/SwellingRing';
import { VisionPoster } from '../components/common/VisionPoster';
import { ChurchLogo } from '../components/common/ChurchLogo';
import { OptimizedImage } from '../components/ui/OptimizedImage';
import { ViewfinderFrame } from '../components/ui/ViewfinderFrame';
import { RubberBandStrip, RubberBandStripHandle } from '../components/ui/RubberBandStrip';
import { ExpandableSurface } from '../components/ui/ExpandableSurface';
import { useInteractionFrequency } from '../hooks/useInteractionFrequency';

interface AboutPageProps {
  onPlanVisit: () => void;
  onNavigate: (page: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onPlanVisit, onNavigate }) => {
  const { values, beliefs, featureFlags, getImageBySlot } = useChurch();
  const valuesStripRef = useRef<RubberBandStripHandle>(null);
  const [openBeliefId, setOpenBeliefId] = useState<string | null>(beliefs[0]?.id || null);
  const beliefFreq = useInteractionFrequency('about-belief');

  const logoUrl = getImageBySlot('Church Logo', '/images/tacsa-logo.png');
  const buildingImage = getImageBySlot('Kids Ministry', '/images/kids-ministry.jpg');

  const getValueIcon = (name: string) => {
    switch (name) {
      case 'Heart':
        return <Heart className="w-7 h-7" />;
      case 'CheckCircle2':
        return <CheckCircle2 className="w-7 h-7" />;
      case 'Sparkles':
        return <Sparkles className="w-7 h-7" />;
      case 'Users':
        return <Users className="w-7 h-7" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-7 h-7" />;
      case 'Layers':
      default:
        return <Layers className="w-7 h-7" />;
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Page Header */}
      <section className="bg-alliance-poly text-white py-16 sm:py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-3">
            About Our Church
          </h1>
          <p className="text-alliance-100 text-lg font-normal">
            Discover our story, mission, and commitment to faith and community
          </p>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <RevealCard variant="mask-up" className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900">Our Mission</h2>
              <p className="text-xl font-semibold text-alliance-600 leading-relaxed border-l-4 border-crimson-600 pl-5">
                To know Christ and make Him known through worship, discipleship, fellowship, and service to our community and the world.
              </p>
              <p className="text-slate-600 text-base leading-relaxed max-w-[60ch]">
                At Hendrina Alliance Church, we are committed to being a beacon of hope and love in our community. We believe in the transformative power of God's love and strive to share that love with everyone we meet.
              </p>
            </RevealCard>

            <RevealCard delayMs={120} className="lg:col-span-6 flex justify-center">
              <div className="relative max-w-md w-full">
                <div className="rounded-2xl overflow-hidden shadow-card bg-[#EFECE6]">
                  <VisionPoster />
                </div>
                <div className="hidden sm:block absolute -top-5 -right-5">
                  <SpinningStamp
                    tone="crimson"
                    size="sm"
                    text="FAITH • HOPE • LOVE • "
                  />
                </div>
              </div>
            </RevealCard>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream-50 border-y border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div className="text-center sm:text-left mx-auto sm:mx-0">
              <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900">Our Values</h2>
              <p className="text-slate-600 mt-2">
                Six core values that shape who we are as a church family.
              </p>
            </div>

            {featureFlags.valuesDisplayMode === 'horizontal-scroll' && (
              <div className="flex items-center gap-2 mx-auto sm:mx-0">
                <button
                  type="button"
                  aria-label="Previous values"
                  onClick={() => valuesStripRef.current?.scrollBy({ left: -340, behavior: 'smooth' })}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-white border border-slate-200 hover:bg-alliance-50 text-alliance-700 active:scale-95 transition-all"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next values"
                  onClick={() => valuesStripRef.current?.scrollBy({ left: 340, behavior: 'smooth' })}
                  className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl bg-alliance-600 text-white hover:bg-alliance-700 active:scale-95 transition-all"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>

          {featureFlags.valuesDisplayMode === 'horizontal-scroll' ? (
            <RubberBandStrip
              ref={valuesStripRef}
              className="pb-4 snap-x snap-mandatory"
              innerClassName="flex gap-6 focus-stage"
            >
              {values.map(val => (
                <div
                  key={val.id}
                  className="focus-stage-item min-w-[300px] sm:min-w-[340px] bg-white rounded-2xl p-8 border border-slate-200/70 shadow-soft text-center snap-start"
                >
                  <SwellingRing color="alliance" mode="hover" rounded="2xl" className="mx-auto mb-5">
                    <div className="w-16 h-16 rounded-2xl bg-alliance-50 text-alliance-600 flex items-center justify-center">
                      {getValueIcon(val.iconName)}
                    </div>
                  </SwellingRing>
                  <h3 className="text-xl font-bold text-alliance-900 mb-2">{val.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{val.description}</p>
                </div>
              ))}
            </RubberBandStrip>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 focus-stage">
              {values.map((val, idx) => (
                <RevealCard key={val.id} delayMs={idx * 60} className="focus-stage-item">
                  <div className="h-full bg-white rounded-2xl p-8 border border-slate-200/70 shadow-soft hover:shadow-card transition-all text-center">
                    <SwellingRing color="alliance" mode="hover" rounded="2xl" className="mx-auto mb-5">
                      <div className="w-16 h-16 rounded-2xl bg-alliance-50 text-alliance-600 flex items-center justify-center">
                        {getValueIcon(val.iconName)}
                      </div>
                    </SwellingRing>
                    <h3 className="text-xl font-bold text-alliance-900 mb-2">{val.title}</h3>
                    <p className="text-slate-600 text-sm leading-relaxed">{val.description}</p>
                  </div>
                </RevealCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Our History */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <RevealCard className="lg:col-span-7 space-y-5">
              <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900">Our History</h2>
              <p className="text-slate-600 text-base leading-relaxed max-w-[65ch]">
                Hendrina Alliance Church was founded with a vision to create a place where people could encounter God's love and grow in their faith together. From our humble beginnings, we have been committed to serving our community and spreading the gospel of Jesus Christ.
              </p>
              <p className="text-slate-600 text-base leading-relaxed max-w-[65ch]">
                Over the years, we have grown not just in numbers, but in our understanding of what it means to be the body of Christ. We have weathered challenges and celebrated victories, always maintaining our focus on our core mission of loving God and loving people.
              </p>
              <p className="text-slate-600 text-base leading-relaxed max-w-[65ch]">
                Today, we continue to build on this foundation, embracing new opportunities to serve and reach out to our community while staying true to the biblical principles that have guided us from the beginning.
              </p>
            </RevealCard>

            <RevealCard variant="mask-up" delayMs={120} className="lg:col-span-5 flex justify-center">
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-card overflow-hidden max-w-md w-full">
                <ViewfinderFrame label="OUR SANCTUARY" className="aspect-[4/3] bg-alliance-950">
                  <OptimizedImage
                    src={buildingImage}
                    alt="Hendrina Alliance Church building and children's ministry"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                </ViewfinderFrame>
                <div className="p-5 flex items-center gap-4 bg-cream-50/70 border-t border-slate-100">
                  <ChurchLogo
                    src={logoUrl}
                    alt="TACSA Official Emblem"
                    className="w-12 h-14 object-contain flex-shrink-0 block"
                  />
                  <div className="text-left min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-crimson-600 mb-0.5">
                      Our Home in Hendrina
                    </p>
                    <p className="text-sm font-bold text-alliance-900 leading-snug">
                      The Alliance Church of South Africa
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      438 Ackermans St • Hendrina • KwaZamokuhle
                    </p>
                  </div>
                </div>
              </div>
            </RevealCard>
          </div>
        </div>
      </section>

      {/* What We Believe (Progressive Disclosure Accordions) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-cream-50 border-t border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-alliance-900">What We Believe</h2>
            <p className="text-slate-600 mt-2">
              Click any belief card to read supporting Scripture references.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 focus-stage">
            {beliefs.map((b, idx) => {
              const isOpen = openBeliefId === b.id;
              return (
                <RevealCard key={b.id} delayMs={idx * 55} className="focus-stage-item">
                  <div
                    role="button"
                    tabIndex={0}
                    aria-expanded={isOpen}
                    onClick={() => {
                      beliefFreq.record();
                      setOpenBeliefId(isOpen ? null : b.id);
                    }}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        beliefFreq.record();
                        setOpenBeliefId(isOpen ? null : b.id);
                      }
                    }}
                    className={`h-full rounded-2xl p-6 border transition-all cursor-pointer shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-alliance-400 ${
                      isOpen
                        ? 'bg-alliance-600 border-alliance-600 text-white shadow-card'
                        : 'bg-white border-slate-200/70 hover:border-alliance-300'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className={`text-xl font-bold ${isOpen ? 'text-white' : 'text-alliance-900'}`}>
                        {b.title}
                      </h3>
                      <ChevronDown
                        style={{ transitionDuration: `${beliefFreq.durationMs(220)}ms` }}
                        className={`w-5 h-5 flex-shrink-0 transition-transform ${
                          isOpen ? 'rotate-180 text-white' : 'text-alliance-600'
                        }`}
                      />
                    </div>
                    <p className={`text-sm leading-relaxed ${isOpen ? 'text-white/90' : 'text-slate-600'}`}>
                      {b.summary}
                    </p>
                    <ExpandableSurface open={isOpen} motionScale={beliefFreq.scale}>
                      <div className="mt-4 pt-4 border-t border-white/20 space-y-2">
                        <p className="text-white/85 text-xs leading-relaxed">{b.fullExplanation}</p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {b.scriptureReferences.map((ref, i) => (
                            <span
                              key={i}
                              className="px-2.5 py-1 rounded-md bg-white/15 text-white text-[11px] font-semibold"
                            >
                              {ref}
                            </span>
                          ))}
                        </div>
                      </div>
                    </ExpandableSurface>
                  </div>
                </RevealCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-12 sm:py-16 lg:py-20 bg-alliance-poly text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2 className="text-3xl sm:text-4xl font-bold">Join Our Church Family</h2>
          <p className="text-alliance-100 text-base sm:text-lg">
            We invite you to become part of our community and discover the joy of living in relationship with God and others.
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <DirectionalButton variant="white" size="lg" className="w-full sm:w-auto" onClick={onPlanVisit}>
              Visit Us This Sunday
            </DirectionalButton>
            <DirectionalButton
              variant="outline-white"
              size="lg"
              className="w-full sm:w-auto"
              onClick={() => onNavigate('contact')}
            >
              Contact Us
            </DirectionalButton>
          </div>
        </div>
      </section>
    </div>
  );
};
