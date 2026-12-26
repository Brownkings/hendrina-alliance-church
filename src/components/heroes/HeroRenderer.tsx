import React, { Suspense, lazy } from 'react';
import { useChurch } from '../../context/ChurchContext';
import { HeroFormula1 } from './HeroFormula1';

const HeroFormula2 = lazy(() =>
  import('./HeroFormula2').then(m => ({ default: m.HeroFormula2 }))
);
const HeroFormula3 = lazy(() =>
  import('./HeroFormula3').then(m => ({ default: m.HeroFormula3 }))
);
const HeroFormula4 = lazy(() =>
  import('./HeroFormula4').then(m => ({ default: m.HeroFormula4 }))
);

interface HeroRendererProps {
  onPlanVisit: () => void;
  onWatchSermon: () => void;
}

export const HeroRenderer: React.FC<HeroRendererProps> = ({ onPlanVisit, onWatchSermon }) => {
  const { featureFlags } = useChurch();

  switch (featureFlags.heroFormula) {
    case 'formula-2':
      return (
        <Suspense fallback={<div className="min-h-[78vh] bg-alliance-950" />}>
          <HeroFormula2 onPlanVisit={onPlanVisit} onWatchSermon={onWatchSermon} />
        </Suspense>
      );
    case 'formula-3':
      return (
        <Suspense fallback={<div className="min-h-[78vh] bg-alliance-950" />}>
          <HeroFormula3 onPlanVisit={onPlanVisit} onWatchSermon={onWatchSermon} />
        </Suspense>
      );
    case 'formula-4':
      return (
        <Suspense fallback={<div className="min-h-[78vh] bg-alliance-950" />}>
          <HeroFormula4 onPlanVisit={onPlanVisit} onWatchSermon={onWatchSermon} />
        </Suspense>
      );
    case 'formula-1':
    default:
      return <HeroFormula1 onPlanVisit={onPlanVisit} onWatchSermon={onWatchSermon} />;
  }
};
