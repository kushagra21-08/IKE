import React, { useState } from 'react';
import { 
  Sun, 
  Moon,
  AlertCircle,
  CheckCircle2,
  X,
  ShieldCheck,
  KeyRound
} from 'lucide-react';
import CarClubLogo from '../components/CarClubLogo';
import { isSupabaseConfigured, signInWithGoogle } from '../lib/supabase';

export default function LoginScreen({ onLogin, isDarkMode, onToggleDarkMode }) {
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showConfigModal, setShowConfigModal] = useState(false);

  // Simulated Google Login fallback if Supabase env vars not yet configured
  const handleSimulatedGoogleLogin = () => {
    setShowConfigModal(false);
    setIsGoogleLoading(true);

    const googleUser = {
      id: '00000000-0000-4000-8000-000000000001',
      auth_id: '00000000-0000-4000-8000-000000000001',
      username: 'google_user',
      name: 'Google User (All-Access)',
      email: 'user@inspiredkaters.com',
      initials: 'GU',
      phone: '+91 98765 43210',
      role: 'All-Access Lead',
      subsystem: 'Management & Operations',
      clearance_level: 3,
      year: 'Lead Engineer',
      avatarBg: 'bg-blue-600',
      status: 'Active',
      itemsHoldingCount: 0,
      joinedDate: 'Oct 2026',
    };

    setTimeout(() => {
      setIsGoogleLoading(false);
      onLogin(googleUser, true);
    }, 350);
  };

  // Google OAuth Login via Supabase
  const handleGoogleSignIn = async () => {
    setErrorMessage('');
    setIsGoogleLoading(true);

    if (!isSupabaseConfigured) {
      // If Supabase credentials aren't set in environment, seamlessly log in with Google account prototype
      handleSimulatedGoogleLogin();
      return;
    }

    try {
      const { error } = await signInWithGoogle();
      if (error) {
        setErrorMessage(error.message || 'Google authentication failed.');
        setIsGoogleLoading(false);
      }
    } catch (err) {
      setErrorMessage(err.message || 'An error occurred during Google sign in.');
      setIsGoogleLoading(false);
    }
  };

  return (
    <div className="min-h-screen min-h-[100dvh] w-full flex flex-col justify-between bg-slate-100 dark:bg-[#0f141c] text-slate-900 dark:text-slate-100 transition-colors p-4 sm:p-6 md:p-8 pt-safe pb-safe">
      {/* Top Bar with Logo and Theme Toggle */}
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between py-2">
        <CarClubLogo className="h-10" showText={true} />
        <button
          onClick={onToggleDarkMode}
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white dark:bg-[#181E24] border border-slate-200 dark:border-[#222A33] text-xs font-semibold text-slate-700 dark:text-[#CBD5E1] hover:bg-slate-50 dark:hover:bg-[#1f2730] transition-colors cursor-pointer shadow-2xs"
          title="Toggle Theme"
        >
          {isDarkMode ? (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-500" />
              <span className="hidden sm:inline">Light</span>
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5 text-blue-500" />
              <span className="hidden sm:inline">Dark</span>
            </>
          )}
        </button>
      </header>

      {/* Main Login Card */}
      <main className="w-full max-w-md mx-auto my-auto py-6">
        <div className="bg-white dark:bg-[#161c24] border border-slate-200/90 dark:border-[#27313f] rounded-3xl p-7 sm:p-9 shadow-sm space-y-6">
          {/* Header Title with Logo */}
          <div className="flex flex-col items-center text-center">
            <CarClubLogo className="h-16 sm:h-20 mb-3" showText={false} />
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Inspired Katers Electric
            </h1>
            <p className="text-xs text-slate-500 dark:text-[#8E9DAE] mt-1 font-medium">
              Workshop Management &amp; Telemetry Portal
            </p>
          </div>

          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-[#2D191D] border border-rose-200 dark:border-[#522329] text-rose-700 dark:text-[#EF4444] text-xs font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Only Google Login */}
          <div className="space-y-4 pt-2">
            <button
              type="button"
              onClick={handleGoogleSignIn}
              disabled={isGoogleLoading}
              className="w-full py-3.5 px-5 bg-white dark:bg-[#1C232E] hover:bg-slate-50 dark:hover:bg-[#222B38] text-slate-800 dark:text-white border border-slate-300 dark:border-[#2C3849] rounded-2xl font-bold text-sm flex items-center justify-center gap-3 transition-all cursor-pointer shadow-xs hover:shadow-md disabled:opacity-60 active:scale-[0.99]"
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span>{isGoogleLoading ? 'Signing in...' : 'Sign in with Google'}</span>
            </button>

            {/* Status & Clearance Information */}
            <div className="pt-2 flex flex-col items-center gap-1.5 text-center">
              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-[#8E9DAE]">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Single Sign-On for Inspired Katers Electric members</span>
              </div>

              {isSupabaseConfigured ? (
                <div className="flex items-center justify-center gap-1.5 text-[11px] text-emerald-600 dark:text-[#34D399] font-medium pt-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Supabase Google Auth Active</span>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowConfigModal(true)}
                  className="text-[11px] text-blue-600 dark:text-blue-400 hover:underline cursor-pointer pt-1"
                >
                  Supabase database config info
                </button>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Supabase OAuth Configuration / Help Modal */}
      {showConfigModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-[#181E24] w-full max-w-md rounded-2xl border border-slate-200 dark:border-[#222A33] shadow-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#222A33]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-[#172332] text-blue-600 dark:text-[#3B82F6] flex items-center justify-center">
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">Supabase Google Auth</h3>
                  <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE]">Configuration &amp; Direct Sign In</p>
                </div>
              </div>
              <button
                onClick={() => setShowConfigModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="text-xs text-slate-600 dark:text-[#94A3B8] space-y-2">
              <p>
                To connect to your live Supabase project for Google sign in, supply these keys in your environment:
              </p>
              <div className="p-2.5 rounded-xl bg-slate-900 text-emerald-400 font-mono text-[11px] space-y-1">
                <div>VITE_SUPABASE_URL="https://your-project.supabase.co"</div>
                <div>VITE_SUPABASE_ANON_KEY="your-anon-key"</div>
              </div>
              <p className="text-[11px] text-slate-500">
                You can also proceed immediately using Google Account Sign In.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100 dark:border-[#222A33]">
              <button
                type="button"
                onClick={() => setShowConfigModal(false)}
                className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-[#8E9DAE] hover:bg-slate-100 dark:hover:bg-[#20272F]"
              >
                Close
              </button>
              <button
                type="button"
                onClick={handleSimulatedGoogleLogin}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer flex items-center gap-1.5"
              >
                <span>Continue as Google User</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="w-full max-w-5xl mx-auto py-2 text-center text-[11px] text-slate-400 dark:text-slate-500">
        Inspired Katers Electric
      </footer>
    </div>
  );
}
