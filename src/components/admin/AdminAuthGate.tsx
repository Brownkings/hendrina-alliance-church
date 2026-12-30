import React, { useState } from 'react';
import { Lock, ArrowLeft, AlertCircle, Loader2, ShieldCheck } from 'lucide-react';
import { useChurch } from '../../context/ChurchContext';
import { ChurchLogo } from '../common/ChurchLogo';
import { DrawnInput } from '../ui/FormFields';
import { DirectionalButton } from '../ui/DirectionalButton';

interface AdminAuthGateProps {
  onNavigateHome: () => void;
}

export const AdminAuthGate: React.FC<AdminAuthGateProps> = ({ onNavigateHome }) => {
  const { signInAdmin, signOutAdmin, authError, getImageBySlot } = useChurch();
  const logoUrl = getImageBySlot('Church Logo', '/images/tacsa-logo.png');

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const displayError = localError || authError;
  const needsSignOut = Boolean(
    authError &&
      (authError.toLowerCase().includes('not listed') ||
        authError.toLowerCase().includes('suspended'))
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (!email.trim() || !password) {
      setLocalError('Please enter both your email address and password.');
      return;
    }
    setSubmitting(true);
    const { error } = await signInAdmin(email.trim(), password);
    setSubmitting(false);
    if (error) {
      setLocalError(error);
    }
  };

  return (
    <div className="min-h-screen bg-cream-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200/80 shadow-xl overflow-hidden">
        <div className="bg-alliance-poly px-6 py-7 text-center text-white">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-white shadow-md mb-3">
            <ChurchLogo
              src={logoUrl}
              alt="Hendrina Alliance Church Logo"
              className="h-10 w-auto block"
            />
          </div>
          <h1 className="text-xl font-bold tracking-tight">Hendrina Alliance Church</h1>
          <p className="text-xs text-alliance-100 mt-1 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Authorized Admin Console Sign In</span>
          </p>
        </div>

        <div className="p-6 space-y-5">
          {displayError && (
            <div
              role="alert"
              className="rounded-xl bg-crimson-50 border border-crimson-200 px-3.5 py-3 text-xs text-crimson-800 flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5 text-crimson-600" />
              <div className="space-y-2 flex-1">
                <p className="leading-relaxed">{displayError}</p>
                {needsSignOut && (
                  <button
                    type="button"
                    onClick={async () => {
                      setLocalError(null);
                      await signOutAdmin();
                    }}
                    className="inline-flex items-center px-2.5 py-1 rounded-md bg-white border border-crimson-200 text-crimson-700 font-semibold hover:bg-crimson-100 transition-colors"
                  >
                    Sign out and try another account
                  </button>
                )}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <DrawnInput
              id="admin-email"
              label="Admin Email"
              type="email"
              autoComplete="email"
              required
              placeholder="admin@hendrinaalliance.co.za"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
            <DrawnInput
              id="admin-password"
              label="Password"
              type="password"
              autoComplete="current-password"
              required
              placeholder="Enter your password"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />

            <DirectionalButton
              type="submit"
              variant="crimson"
              size="md"
              disabled={submitting}
              className="w-full h-11"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  <span>Sign In to Admin Console</span>
                </>
              )}
            </DirectionalButton>
          </form>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-alliance-700 transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Website</span>
            </button>
            <span className="text-[11px] font-medium text-emerald-700 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Supabase Auth
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
