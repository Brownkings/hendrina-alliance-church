import React from 'react';
import { useChurch } from '../../context/ChurchContext';
import { HeroFormula1 } from './HeroFormula1';
import { HeroFormula2 } from './HeroFormula2';
import { HeroFormula3 } from './HeroFormula3';
import { HeroFormula4 } from './HeroFormula4';

interface HeroRendererProps {
  onPlanVisit: () => void;
  onWatchSermon: () => void;
}

export const HeroRenderer: React.FC<HeroRendererProps> = ({ onPlanVisit, onWatchSermon }) => {
  const { featureFlags } = useChurch();

  switch (featureFlags.heroFormula) {
    case 'formula-2':
      return <HeroFormula2 onPlanVisit={onPlanVisit} onWatchSermon={onWatchSermon} />;
    case 'formula-3':
      return <HeroFormula3 onPlanVisit={onPlanVisit} onWatchSermon={onWatchSermon} />;
    case 'formula-4':
      return <HeroFormula4 onPlanVisit={onPlanVisit} onWatchSermon={onWatchSermon} />;
    case 'formula-1':
    default:
      return <HeroFormula1 onPlanVisit={onPlanVisit} onWatchSermon={onWatchSermon} />;
  }
};
