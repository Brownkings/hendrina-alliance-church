import React, { useState } from 'react';
import { X, Heart, Building, Check, Copy, Lock, ArrowRight } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';

export const GiveModal: React.FC = () => {
  const { isGiveOpen, closeGive } = useChurch();
  const [amount, setAmount] = useState('250');
  const [customAmount, setCustomAmount] = useState('');
  const [fund, setFund] = useState('General Tithes & Offerings');
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [isCopied, setIsCopied] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isGiveOpen) return null;

  const presetAmounts = ['100', '250', '500', '1000', '2500'];

  const handleCopyBanking = () => {
    const bankingText = `Hendrina Alliance Church
Bank: First National Bank (FNB)
Account Number: 62894109241
Branch Code: 250655
Account Type: Cheque / Current
Reference: Your Initials + Surname / Tithe`;
    navigator.clipboard.writeText(bankingText);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  const handleGiveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(true);
  };

  const finalAmount = customAmount || amount;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-alliance-950/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={() => {
        setIsSuccess(false);
        closeGive();
      }}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-xl w-full overflow-hidden border border-slate-100"
        onClick={e => e.stopPropagation()}
      >
        <div className="bg-alliance-poly p-6 sm:p-8 text-white relative">
          <button
            type="button"
            onClick={() => {
              setIsSuccess(false);
              closeGive();
            }}
            className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <Heart className="w-5 h-5 text-alliance-200" />
            <span className="text-alliance-200 font-semibold text-xs uppercase tracking-wider">
              Generosity &amp; Worship
            </span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-white">
            Give to Hendrina Alliance Church
          </h3>
          <p className="text-alliance-100 text-xs sm:text-sm mt-1">
            "God loves a cheerful giver." — 2 Corinthians 9:7
          </p>
        </div>

        <div className="p-6 sm:p-8">
          {isSuccess ? (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <Check className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold text-alliance-900">
                Thank You for Your Generosity!
              </h4>
              <p className="text-slate-600 text-sm max-w-sm mx-auto">
                Your gift of <strong className="text-alliance-700">R {finalAmount}</strong> towards <em>{fund}</em> helps us serve Hendrina and KwaZamokuhle.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsSuccess(false);
                  closeGive();
                }}
                className="mt-2 px-6 py-2.5 rounded-xl bg-alliance-600 hover:bg-alliance-700 text-white font-semibold text-sm transition-colors"
              >
                Close
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex rounded-xl bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setFrequency('one-time')}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
                    frequency === 'one-time'
                      ? 'bg-white text-alliance-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  One-Time Gift
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency('monthly')}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
                    frequency === 'monthly'
                      ? 'bg-white text-alliance-900 shadow-sm'
                      : 'text-slate-500 hover:text-slate-900'
                  }`}
                >
                  Monthly Giving
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Select Amount (ZAR)
                </label>
                <div className="grid grid-cols-5 gap-2 mb-3">
                  {presetAmounts.map(preset => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => {
                        setAmount(preset);
                        setCustomAmount('');
                      }}
                      className={`py-2.5 rounded-xl border text-sm font-semibold transition-all ${
                        amount === preset && !customAmount
                          ? 'border-alliance-600 bg-alliance-50 text-alliance-700'
                          : 'border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      R{preset}
                    </button>
                  ))}
                </div>
                <div className="relative">
                  <span className="absolute left-3.5 top-2.5 text-slate-400 font-semibold text-sm">R</span>
                  <input
                    type="number"
                    placeholder="Other amount..."
                    value={customAmount}
                    onChange={e => {
                      setCustomAmount(e.target.value);
                      setAmount('');
                    }}
                    className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Fund Designation
                </label>
                <select
                  value={fund}
                  onChange={e => setFund(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:ring-2 focus:ring-alliance-500 focus:outline-none text-sm"
                >
                  <option>General Tithes &amp; Offerings</option>
                  <option>Community Outreach &amp; Food Distribution</option>
                  <option>Church Building &amp; Maintenance</option>
                  <option>Youth &amp; Children's Ministry</option>
                  <option>Missions</option>
                </select>
              </div>

              <div className="p-4 rounded-xl bg-cream-50 border border-cream-200 text-xs text-slate-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-alliance-900 flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-alliance-600" />
                    Direct EFT Banking Details
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyBanking}
                    className="text-alliance-600 font-semibold flex items-center gap-1 hover:underline"
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-600">
                  <p><strong>Bank:</strong> FNB</p>
                  <p><strong>Account:</strong> 62894109241</p>
                  <p><strong>Branch:</strong> 250655</p>
                  <p><strong>Type:</strong> Cheque / Current</p>
                </div>
              </div>

              <form onSubmit={handleGiveSubmit}>
                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-alliance-600 hover:bg-alliance-700 text-white font-semibold text-sm shadow-sm transition-all flex items-center justify-center gap-2"
                >
                  <Lock className="w-4 h-4 text-alliance-200" />
                  <span>Give R {finalAmount || '0'} Securely</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <p className="text-[11px] text-slate-400 text-center mt-2">
                  Demo giving portal — use EFT details above for live transfers.
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
