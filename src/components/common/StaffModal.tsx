import React from 'react';
import { X, Mail, Phone, BookOpen, Clock } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { OptimizedImage } from '../ui/OptimizedImage';
import { ChurchLogo } from './ChurchLogo';

export const StaffModal: React.FC = () => {
  const { selectedStaff, closeStaffModal } = useChurch();

  if (!selectedStaff) return null;

  const isLogo = selectedStaff.image.includes('tacsa-logo');

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-alliance-950/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 py-6"
      onClick={closeStaffModal}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-100"
        onClick={e => e.stopPropagation()}
      >
        <div className="bg-alliance-poly p-6 sm:p-8 text-white relative">
          <button
            type="button"
            onClick={closeStaffModal}
            aria-label="Close leader profile"
            className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-white p-1.5 shadow-lg flex-shrink-0">
              {isLogo ? (
                <ChurchLogo
                  src={selectedStaff.image}
                  alt={selectedStaff.name}
                  className="w-full h-full p-1 block"
                />
              ) : (
                <OptimizedImage
                  src={selectedStaff.image}
                  alt={selectedStaff.name}
                  sizes="112px"
                  className="w-full h-full rounded-xl object-cover"
                />
              )}
            </div>
            <div className="text-center sm:text-left">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-alliance-100 font-semibold text-xs uppercase tracking-wider mb-2">
                {selectedStaff.department} Ministry
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">{selectedStaff.name}</h3>
              <p className="text-alliance-100 font-medium text-base mt-1">{selectedStaff.role}</p>
              {selectedStaff.officeHours && (
                <p className="text-alliance-200 text-xs mt-2 flex items-center justify-center sm:justify-start gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Office Hours: {selectedStaff.officeHours}</span>
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto custom-scrollbar">
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              About
            </h4>
            <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
              {selectedStaff.about}
            </p>
          </div>

          {selectedStaff.favoriteScripture && (
            <div className="p-4 rounded-xl bg-alliance-50 border border-alliance-100 flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-alliance-600 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-bold text-alliance-900 uppercase tracking-wider">
                  Guiding Scripture
                </h5>
                <p className="text-sm text-alliance-800 italic mt-0.5">
                  {selectedStaff.favoriteScripture}
                </p>
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href={`mailto:${selectedStaff.email}`}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 hover:bg-alliance-50 border border-slate-200 hover:border-alliance-300 transition-all text-slate-700 hover:text-alliance-800 text-sm font-medium"
            >
              <Mail className="w-4 h-4 text-alliance-600" />
              <span className="truncate">{selectedStaff.email}</span>
            </a>
            <a
              href={`tel:${selectedStaff.phone.replace(/[^+\d]/g, '')}`}
              className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 hover:bg-alliance-50 border border-slate-200 hover:border-alliance-300 transition-all text-slate-700 hover:text-alliance-800 text-sm font-medium"
            >
              <Phone className="w-4 h-4 text-alliance-600" />
              <span>{selectedStaff.phone}</span>
            </a>
          </div>
        </div>

        <div className="p-4 sm:px-8 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500">Hendrina Alliance Church Leadership</span>
          <button
            type="button"
            onClick={closeStaffModal}
            className="px-5 py-2 rounded-xl bg-alliance-600 hover:bg-alliance-700 text-white font-semibold text-sm transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
