import React, { useState } from 'react';
import { X, Send, Shield, CheckCircle } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { DrawnInput, ResizingTextarea } from '../ui/FormFields';
import { DirectionalButton } from '../ui/DirectionalButton';
import { SuccessPulse } from '../ui/SuccessPulse';

// Hick's Law: 4 focused prayer categories mapped to existing PrayerRequest union values
const CATEGORIES = [
  { label: 'Health & Healing', value: 'Health & Healing' },
  { label: 'Family & Marriage', value: 'Family & Marriage' },
  { label: 'Guidance & Provision', value: 'Financial & Jobs' },
  { label: 'Praise & Other', value: 'Praise & Thanksgiving' }
] as const;

export const PrayerRequestModal: React.FC = () => {
  const { isPrayerOpen, closePrayer, submitPrayerRequest } = useChurch();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]['value']>('Health & Healing');
  const [requestText, setRequestText] = useState('');
  const [isConfidential, setIsConfidential] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isPrayerOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitPrayerRequest({
      requesterName: name || 'Anonymous Friend',
      email,
      category,
      requestText,
      isConfidential
    });
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    setName('');
    setEmail('');
    setRequestText('');
    closePrayer();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-alliance-950/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 py-6"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden border border-slate-100"
        onClick={e => e.stopPropagation()}
      >
        <div className="bg-alliance-poly p-6 sm:p-8 text-white relative">
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close Prayer modal"
            className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors active:scale-95"
          >
            <X className="w-5 h-5" />
          </button>

          <span className="text-alliance-200 font-semibold text-xs uppercase tracking-wider block mb-1">
            We Are Here For You
          </span>
          <h3 className="text-2xl font-bold text-white">How Can We Pray For You?</h3>
          <p className="text-alliance-100 text-xs sm:text-sm mt-1">
            Our pastors and prayer ministry lift up every request with care and confidentiality.
          </p>
        </div>

        <div className="p-6 sm:p-8">
          {isSubmitted ? (
            <div className="text-center py-6 space-y-4">
              <SuccessPulse active={isSubmitted} tone="emerald" rounded="full">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                  <CheckCircle className="w-10 h-10" />
                </div>
              </SuccessPulse>
              <h4 className="text-2xl font-bold text-alliance-900">We Are Praying With You</h4>
              <p className="text-slate-600 text-sm max-w-sm mx-auto">
                Our pastoral team has received your request and is standing in faith with you.
              </p>
              <p className="text-xs italic text-slate-400">
                "The prayer of a righteous person is powerful and effective." — James 5:16
              </p>
              <DirectionalButton variant="alliance" size="md" onClick={handleClose}>
                Close
              </DirectionalButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <DrawnInput
                  id="pr-name"
                  label="Your Name (Optional)"
                  placeholder="Or stay anonymous"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
                <DrawnInput
                  id="pr-email"
                  label="Email (Optional)"
                  type="email"
                  placeholder="For follow up"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-slate-700 mb-2">
                  Category
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map(cat => (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => setCategory(cat.value)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all active:scale-95 ${
                        category === cat.value
                          ? 'bg-alliance-600 border-alliance-600 text-white shadow-sm'
                          : 'bg-cream-50 border-cream-200 text-slate-600 hover:border-alliance-300'
                      }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              <ResizingTextarea
                id="pr-request"
                label="Prayer Request *"
                required
                minRows={3}
                placeholder="Share what is on your heart..."
                value={requestText}
                onChange={e => setRequestText(e.target.value)}
              />

              <div className="p-3.5 rounded-xl bg-cream-50 border border-cream-200 flex items-start gap-3">
                <input
                  type="checkbox"
                  id="confidentialCheck"
                  checked={isConfidential}
                  onChange={e => setIsConfidential(e.target.checked)}
                  className="w-4 h-4 text-alliance-600 rounded border-slate-300 focus:ring-alliance-500 mt-0.5"
                />
                <label htmlFor="confidentialCheck" className="text-xs text-slate-700 cursor-pointer">
                  <span className="font-semibold flex items-center gap-1 text-alliance-900">
                    <Shield className="w-3.5 h-3.5 text-alliance-600" />
                    Strictly Confidential (Pastors Only)
                  </span>
                  Only senior pastoral staff will view this request.
                </label>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-5 py-2.5 rounded-xl text-slate-600 hover:bg-slate-100 font-semibold text-sm transition-colors"
                >
                  Cancel
                </button>
                <DirectionalButton type="submit" variant="alliance" size="md">
                  <Send className="w-4 h-4" />
                  <span>Submit Request</span>
                </DirectionalButton>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
