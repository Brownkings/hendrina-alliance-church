import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { SwellingRing } from '../ui/SwellingRing';
import { AssembledLink } from '../ui/AssembledLink';

interface AnnouncementBarProps {
  onPlanVisit: () => void;
}

export const AnnouncementBar: React.FC<AnnouncementBarProps> = ({ onPlanVisit }) => {
  const { featureFlags } = useChurch();

  if (!featureFlags.showAnnouncementBar) {
    return null;
  }

  return (
    <div className="bg-alliance-900 text-white text-xs sm:text-sm py-2 px-4 border-b border-alliance-800">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center sm:justify-between gap-2">
        <div className="flex items-center gap-2.5">
          {featureFlags.enableLiveStreamBanner && (
            <span className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full bg-crimson-700 text-white text-[11px] font-semibold uppercase tracking-wide">
              <SwellingRing color="white" mode="always" rounded="full">
                <span className="w-2 h-2 rounded-full bg-white block" />
              </SwellingRing>
              Live Online
            </span>
          )}
          <span className="font-medium text-slate-100 text-center sm:text-left">
            {featureFlags.announcementText}
          </span>
        </div>

        <AssembledLink
          underlineColor="white"
          onClick={onPlanVisit}
          className="inline-flex items-center gap-1 text-alliance-200 hover:text-white font-semibold pb-0.5"
        >
          <span>{featureFlags.announcementLinkText}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </AssembledLink>
      </div>
    </div>
  );
};
