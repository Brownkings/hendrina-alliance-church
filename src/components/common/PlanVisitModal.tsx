import React from 'react';
import { X } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { RoadToTicketFlow } from './RoadToTicketFlow';

export const PlanVisitModal: React.FC = () => {
  const { isPlanVisitOpen, closePlanVisit, planVisitPresetService } = useChurch();

  if (!isPlanVisitOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-alliance-950/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 py-6"
      onClick={closePlanVisit}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-100"
        onClick={e => e.stopPropagation()}
      >
        <div className="bg-alliance-poly p-6 sm:p-7 text-white relative">
          <button
            type="button"
            onClick={closePlanVisit}
            aria-label="Close Plan Your Visit modal"
            className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-alliance-100 font-semibold text-[11px] uppercase tracking-wider mb-2">
            First Time Guest
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-white">Plan Your Visit</h3>
          <p className="text-white/85 text-sm mt-1">
            Reserve your warm welcome and get your digital Sunday Welcome Pass.
          </p>
        </div>

        <div className="p-6 sm:p-8">
          <RoadToTicketFlow
            initialService={planVisitPresetService}
            notchBgClass="bg-white"
            onDone={closePlanVisit}
          />
        </div>
      </div>
    </div>
  );
};
