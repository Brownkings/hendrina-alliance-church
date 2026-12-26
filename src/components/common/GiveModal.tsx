import React, { useState } from 'react';
import { X, Heart, Building, Check, Copy, Lock, ArrowRight } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { DrawnInput } from '../ui/FormFields';
import { DirectionalButton } from '../ui/DirectionalButton';
import { SpinningStamp } from '../ui/SpinningStamp';
import { SuccessPulse } from '../ui/SuccessPulse';
import { ExpandableSurface } from '../ui/ExpandableSurface';
import { BlurIconSwap } from '../ui/BlurIconSwap';

export const GiveModal: React.FC = () => {
  const { isGiveOpen, closeGive } = useChurch();
  const [amount, setAmount] = useState('250');
  const [customAmount, setCustomAmount] = useState('');
  const [showCustomAmount, setShowCustomAmount] = useState(false);
  const [fund, setFund] = useState('General Tithes & Offerings');
  const [showMoreFunds, setShowMoreFunds] = useState(false);
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [isCopied, setIsCopied] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  if (!isGiveOpen) return null;

  // Hick's Law: 3 core preset amounts + Other expander
  const presetAmounts = ['100', '250', '500'];
  const primaryFunds = [
    'General Tithes & Offerings',
    'Community Outreach & Food Distribution',
    "Youth & Children's Ministry"
  ];
  const extraFunds = [
    'Church Building & Maintenance',
    'Missions'
  ];

  const handleCopyBanking = () => {
    const bankingText = `Hendrina Alliance Church
Bank: First National Bank (FNB)
Account Number: 62894109241
Branch Code: 250655
Account Type: Cheque / Current
Reference: Your Initials + Surname / Tithe`;
    navigator.clipboard?.writeText(bankingText).catch(() => {});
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
      className="fixed inset-0 z-50 overflow-y-auto bg-alliance-950/70 backdrop-blur-sm flex items-start sm:items-center justify-center p-4 py-6"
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
            aria-label="Close Give modal"
            className="absolute top-4 right-4 w-11 h-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors active:scale-95"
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
              <div className="flex justify-center">
                <SuccessPulse active={isSuccess} tone="alliance" rounded="full">
                  <SpinningStamp tone="alliance" size="md" text="THANK YOU • GENEROSITY • BLESSING • " />
                </SuccessPulse>
              </div>
              <h4 className="text-2xl font-bold text-alliance-900">
                Thank You for Your Generosity!
              </h4>
              <p className="text-slate-600 text-sm max-w-sm mx-auto">
                Your {frequency} gift of <strong className="text-alliance-700">R {finalAmount}</strong> towards <em>{fund}</em> helps us serve Hendrina and KwaZamokuhle.
              </p>
              <p className="text-xs italic text-slate-400">
                "Give, and it will be given to you." — Luke 6:38
              </p>
              <DirectionalButton
                variant="alliance"
                size="md"
                onClick={() => {
                  setIsSuccess(false);
                  closeGive();
                }}
              >
                Done
              </DirectionalButton>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Frequency Color on Select */}
              <div className="flex rounded-xl bg-cream-100 p-1">
                <button
                  type="button"
                  onClick={() => setFrequency('one-time')}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
                    frequency === 'one-time'
                      ? 'bg-alliance-600 text-white shadow-sm'
                      : 'text-slate-600 hover:text-alliance-900'
                  }`}
                >
                  One-Time Gift
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency('monthly')}
                  className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
                    frequency === 'monthly'
                      ? 'bg-[#b91c1c] text-white shadow-sm'
                      : 'text-slate-600 hover:text-alliance-900'
                  }`}
                >
                  Monthly Giving
                </button>
              </div>

              {/* Preset Amount Color on Select — Hick's Law (3 primary presets + expandable Other) */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Select Amount (ZAR)
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {presetAmounts.map(preset => {
                    const selected = amount === preset && !showCustomAmount && !customAmount;
                    return (
                      <button
                        key={preset}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => {
                          setAmount(preset);
                          setCustomAmount('');
                          setShowCustomAmount(false);
                        }}
                        className={`min-h-[44px] py-2.5 rounded-xl border-2 text-sm font-bold transition-all active:scale-95 ${
                          selected
                            ? 'border-alliance-600 bg-alliance-600 text-white shadow-sm -translate-y-0.5'
                            : 'border-cream-200 bg-cream-50 text-slate-700 hover:border-alliance-300'
                        }`}
                      >
                        R{preset}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    aria-expanded={showCustomAmount}
                    aria-pressed={showCustomAmount || Boolean(customAmount)}
                    onClick={() => {
                      setShowCustomAmount(v => !v);
                      if (!showCustomAmount) setAmount('');
                    }}
                    className={`min-h-[44px] py-2.5 rounded-xl border-2 text-sm font-bold transition-all active:scale-95 ${
                      showCustomAmount || Boolean(customAmount)
                        ? 'border-[#b91c1c] bg-[#b91c1c] text-white shadow-sm -translate-y-0.5'
                        : 'border-cream-200 bg-cream-50 text-slate-700 hover:border-alliance-300'
                    }`}
                  >
                    Other
                  </button>
                </div>
                <ExpandableSurface open={showCustomAmount || Boolean(customAmount)}>
                  <div className="pt-3">
                    <DrawnInput
                      type="number"
                      placeholder="Enter custom amount (R)..."
                      value={customAmount}
                      onChange={e => {
                        setCustomAmount(e.target.value);
                        setAmount('');
                      }}
                      className="font-semibold"
                    />
                  </div>
                </ExpandableSurface>
              </div>

              {/* Fund Designation — Hick's Law (3 primary funds + inline expand) */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-2">
                  Fund Designation
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {primaryFunds.map(f => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setFund(f)}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all active:scale-95 ${
                        fund === f
                          ? 'bg-alliance-600 border-alliance-600 text-white'
                          : 'bg-cream-50 border-cream-200 text-slate-600 hover:border-alliance-300'
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                  <button
                    type="button"
                    aria-expanded={showMoreFunds}
                    onClick={() => setShowMoreFunds(v => !v)}
                    className="px-3 py-2 rounded-lg text-xs font-semibold border border-dashed border-alliance-300 text-alliance-700 bg-white hover:bg-alliance-50 transition-colors"
                  >
                    {showMoreFunds ? 'Fewer funds' : 'More funds +'}
                  </button>
                </div>
                <ExpandableSurface open={showMoreFunds || extraFunds.includes(fund)}>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {extraFunds.map(f => (
                      <button
                        key={f}
                        type="button"
                        onClick={() => setFund(f)}
                        className={`px-3 py-2 rounded-lg text-xs font-semibold border transition-all active:scale-95 ${
                          fund === f
                            ? 'bg-alliance-600 border-alliance-600 text-white'
                            : 'bg-cream-50 border-cream-200 text-slate-600 hover:border-alliance-300'
                        }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </ExpandableSurface>
              </div>

              {/* Direct EFT Banking Details */}
              <div className="p-4 rounded-xl bg-cream-50 border border-cream-200 text-xs text-slate-700 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-alliance-900 flex items-center gap-1.5">
                    <Building className="w-4 h-4 text-alliance-600" />
                    Direct EFT Banking Details
                  </span>
                  <SuccessPulse active={isCopied} tone="emerald" rounded="lg">
                    <button
                      type="button"
                      onClick={handleCopyBanking}
                      className={`min-h-[36px] px-3 py-1.5 rounded-lg font-semibold flex items-center gap-1.5 transition-colors active:scale-95 ${
                        isCopied
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-white text-alliance-700 border border-slate-200 hover:bg-alliance-50'
                      }`}
                    >
                      <BlurIconSwap
                        active={isCopied}
                        idleIcon={<Copy className="w-3.5 h-3.5" />}
                        activeIcon={<Check className="w-3.5 h-3.5 text-emerald-600" />}
                        className="w-3.5 h-3.5"
                      />
                      <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </SuccessPulse>
                </div>
                <div className="grid grid-cols-2 gap-1 text-[11px] text-slate-600">
                  <p><strong>Bank:</strong> FNB</p>
                  <p><strong>Account:</strong> 62894109241</p>
                  <p><strong>Branch:</strong> 250655</p>
                  <p><strong>Type:</strong> Cheque / Current</p>
                </div>
              </div>

              <form onSubmit={handleGiveSubmit}>
                <DirectionalButton type="submit" variant="crimson" size="lg" className="w-full">
                  <Lock className="w-4 h-4 text-white/80" />
                  <span>Give R {finalAmount || '0'} Securely</span>
                  <ArrowRight className="w-4 h-4" />
                </DirectionalButton>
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
