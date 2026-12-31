import React, { useEffect, useState } from 'react';
import { X, Mail, Phone, BookOpen, Clock, Copy, Check, Heart } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { LeaderAvatar } from './LeaderAvatar';
import { SuccessPulse } from '../ui/SuccessPulse';
import { BlurIconSwap } from '../ui/BlurIconSwap';

export const StaffModal: React.FC = () => {
  const { featureFlags, selectedStaff, closeStaffModal, openPrayer } = useChurch();
  const [copied, setCopied] = useState(false);
  const [pulseKey, setPulseKey] = useState(0);

  useEffect(() => {
    if (!selectedStaff) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeStaffModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedStaff, closeStaffModal]);

  useEffect(() => {
    setCopied(false);
  }, [selectedStaff?.id]);

  if (!selectedStaff) return null;

  const handleCopyEmail = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(selectedStaff.email).catch(() => undefined);
    }
    setCopied(true);
    setPulseKey(k => k + 1);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-alliance-950/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 py-6"
      onClick={closeStaffModal}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${selectedStaff.name} profile`}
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
            <LeaderAvatar
              name={selectedStaff.name}
              src={selectedStaff.image}
              size="lg"
              tone={selectedStaff.isSeniorPastor ? 'crimson' : 'alliance'}
              badge={selectedStaff.yearsOfService ? `${selectedStaff.yearsOfService} yrs` : undefined}
              className="ring-2 ring-white/25 rounded-2xl"
            />
            <div className="text-center sm:text-left min-w-0">
              <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-alliance-100 font-semibold text-xs uppercase tracking-wider mb-2">
                {selectedStaff.department} Ministry
              </span>
              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-tight">
                {selectedStaff.name}
              </h3>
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

        <div className="p-6 sm:p-8 space-y-5 max-h-[60vh] overflow-y-auto custom-scrollbar">
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              About
            </h4>
            <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
              {selectedStaff.about}
            </p>
          </div>

          {selectedStaff.favoriteScripture && (
            <div className="p-4 rounded-xl bg-alliance-50 border-l-[3px] border-[#b91c1c] flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-[#b91c1c] flex-shrink-0 mt-0.5" />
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

          <div className="pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <a
              href={`mailto:${selectedStaff.email}`}
              className="flex items-center justify-center sm:justify-start gap-2.5 px-3.5 py-3 rounded-xl bg-slate-50 hover:bg-alliance-50 border border-slate-200 hover:border-alliance-300 transition-all text-slate-700 hover:text-alliance-800 text-xs font-semibold min-h-[44px]"
            >
              <Mail className="w-4 h-4 text-alliance-600 flex-shrink-0" />
              <span className="truncate">{selectedStaff.email}</span>
            </a>

            <SuccessPulse triggerKey={pulseKey} tone="emerald" rounded="xl">
              <button
                type="button"
                onClick={handleCopyEmail}
                className={`w-full flex items-center justify-center gap-2 px-3.5 py-3 rounded-xl border transition-all text-xs font-semibold min-h-[44px] ${
                  copied
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-700'
                    : 'bg-slate-50 hover:bg-alliance-50 border-slate-200 hover:border-alliance-300 text-slate-700 hover:text-alliance-800'
                }`}
              >
                <BlurIconSwap
                  active={copied}
                  idleIcon={<Copy className="w-4 h-4 text-alliance-600" />}
                  activeIcon={<Check className="w-4 h-4 text-emerald-600" />}
                  className="w-4 h-4 flex-shrink-0"
                />
                <span>{copied ? 'Copied!' : 'Copy Email'}</span>
              </button>
            </SuccessPulse>

            <a
              href={`tel:${selectedStaff.phone.replace(/[^+\d]/g, '')}`}
              className="flex items-center justify-center sm:justify-start gap-2.5 px-3.5 py-3 rounded-xl bg-slate-50 hover:bg-alliance-50 border border-slate-200 hover:border-alliance-300 transition-all text-slate-700 hover:text-alliance-800 text-xs font-semibold min-h-[44px]"
            >
              <Phone className="w-4 h-4 text-alliance-600 flex-shrink-0" />
              <span className="truncate">{selectedStaff.phone}</span>
            </a>
          </div>
        </div>

        <div className="p-4 sm:px-8 bg-slate-50 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
          {featureFlags.enablePublicPrayerForm ? (
            <button
              type="button"
              onClick={() => {
                closeStaffModal();
                openPrayer();
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-crimson-50 hover:bg-crimson-100 text-[#b91c1c] font-semibold text-xs sm:text-sm transition-colors"
            >
              <Heart className="w-4 h-4" />
              <span>Request Meeting / Prayer</span>
            </button>
          ) : (
            <span />
          )}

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
