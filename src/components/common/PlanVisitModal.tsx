import React, { useState } from 'react';
import { X, Clock, CheckCircle, ShieldCheck, Coffee, ArrowRight } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';

export const PlanVisitModal: React.FC = () => {
  const { isPlanVisitOpen, closePlanVisit } = useChurch();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    serviceDate: 'Sunday 9:00 AM (Morning Worship)',
    children: '0',
    questions: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isPlanVisitOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleClose = () => {
    setIsSubmitted(false);
    closePlanVisit();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-alliance-950/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-100"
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

          <span className="inline-block px-3 py-1 rounded-full bg-white/15 text-alliance-100 font-semibold text-xs uppercase tracking-wider mb-2">
            First Time Guest
          </span>
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            Plan Your Visit
          </h3>
          <p className="text-alliance-100 text-sm mt-1">
            Let us know you're coming! Our greeters will welcome you at the door and help you feel right at home.
          </p>
        </div>

        <div className="p-6 sm:p-8">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-alliance-900">
                We Can't Wait to Welcome You!
              </h4>
              <p className="text-slate-600 max-w-md mx-auto text-sm leading-relaxed">
                Thank you, <strong className="text-alliance-900">{formData.name}</strong>. Our welcome team looks forward to greeting you at {formData.serviceDate}.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="px-6 py-2.5 rounded-xl bg-alliance-600 text-white font-semibold text-sm hover:bg-alliance-700 transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <div className="p-3.5 rounded-xl bg-cream-50 border border-cream-200 flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-alliance-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="text-xs font-bold text-alliance-900">9:00 AM &amp; 11:00 AM</h5>
                    <p className="text-[11px] text-slate-500">Sunday Worship Services</p>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-cream-50 border border-cream-200 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-alliance-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="text-xs font-bold text-alliance-900">Kids &amp; Nursery</h5>
                    <p className="text-[11px] text-slate-500">Trained, caring volunteers</p>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-cream-50 border border-cream-200 flex items-start gap-2.5">
                  <Coffee className="w-4 h-4 text-alliance-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h5 className="text-xs font-bold text-alliance-900">Coffee &amp; Fellowship</h5>
                    <p className="text-[11px] text-slate-500">After our 11 AM service</p>
                  </div>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Preferred Service
                    </label>
                    <select
                      value={formData.serviceDate}
                      onChange={e => setFormData({ ...formData, serviceDate: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                    >
                      <option>Sunday 9:00 AM (Morning Worship)</option>
                      <option>Sunday 11:00 AM (Contemporary Worship)</option>
                      <option>Wednesday 6:00 PM / 7:00 PM (Bible Study)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Number of Children
                    </label>
                    <select
                      value={formData.children}
                      onChange={e => setFormData({ ...formData, children: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                    >
                      <option value="0">None</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4+">4+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Questions or Special Needs
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Optional..."
                    value={formData.questions}
                    onChange={e => setFormData({ ...formData, questions: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                  />
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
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
                    <span>Submit</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
