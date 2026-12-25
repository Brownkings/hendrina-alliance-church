import React, { useState } from 'react';
import { X, Send, Shield, CheckCircle } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';

export const PrayerRequestModal: React.FC = () => {
  const { isPrayerOpen, closePrayer, submitPrayerRequest } = useChurch();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [category, setCategory] = useState<'Health & Healing' | 'Family & Marriage' | 'Spiritual Growth' | 'Financial & Jobs' | 'Praise & Thanksgiving' | 'Other'>('Health & Healing');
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
      className="fixed inset-0 z-50 overflow-y-auto bg-alliance-950/70 backdrop-blur-sm flex items-center justify-center p-4"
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
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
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
              <div className="w-16 h-16 rounded-full bg-alliance-100 text-alliance-600 flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-alliance-900">Prayer Request Received</h4>
              <p className="text-slate-600 text-sm max-w-sm mx-auto">
                Our pastoral team and prayer warriors are standing in faith with you.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 px-6 py-2.5 rounded-xl bg-alliance-600 text-white font-semibold text-sm hover:bg-alliance-700 transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Name (Optional)
                </label>
                <input
                  type="text"
                  placeholder="Leave blank to remain anonymous"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="For follow up"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={e => setCategory(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                  >
                    <option>Health &amp; Healing</option>
                    <option>Family &amp; Marriage</option>
                    <option>Financial &amp; Jobs</option>
                    <option>Spiritual Growth</option>
                    <option>Praise &amp; Thanksgiving</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Prayer Request *
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Share what is on your heart..."
                  value={requestText}
                  onChange={e => setRequestText(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                />
              </div>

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
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-alliance-600 hover:bg-alliance-700 text-white font-semibold text-sm shadow-sm transition-all flex items-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Request</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
