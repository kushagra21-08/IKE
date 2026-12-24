import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Moon, 
  Sun, 
  Shield, 
  Palette,
  Wrench, 
  Landmark,
  Save,
  CheckCircle2,
  LogOut,
  IndianRupee
} from 'lucide-react';

export default function SettingsScreen({
  isDarkMode,
  onToggleDarkMode,
  currentUser,
  onLogout,
  onBack,
  settings,
  onUpdateSettings,
  showToast,
}) {
  // Workshop Equipment Defaults
  const [lowStockThreshold, setLowStockThreshold] = useState(
    settings?.low_stock_threshold ? String(settings.low_stock_threshold) : '2'
  );
  const [defaultLoanDays, setDefaultLoanDays] = useState(
    settings?.default_loan_days ? String(settings.default_loan_days) : '7'
  );

  // Opening Bank Account Balances conforming to public.settings schema
  const [openingBank, setOpeningBank] = useState(
    settings?.opening_bank !== undefined ? String(settings.opening_bank) : '145000'
  );
  const [openingDean, setOpeningDean] = useState(
    settings?.opening_dean !== undefined ? String(settings.opening_dean) : '85000'
  );
  const [openingBitsaa, setOpeningBitsaa] = useState(
    settings?.opening_bitsaa !== undefined ? String(settings.opening_bitsaa) : '45000'
  );
  const [financialYear, setFinancialYear] = useState(
    settings?.financial_year || '2025-26'
  );

  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveSettings = (e) => {
    e.preventDefault();
    const updated = {
      opening_bank: parseFloat(openingBank) || 0,
      opening_dean: parseFloat(openingDean) || 0,
      opening_bitsaa: parseFloat(openingBitsaa) || 0,
      financial_year: financialYear.trim() || '2025-26',
      low_stock_threshold: parseInt(lowStockThreshold, 10) || 2,
      default_loan_days: parseInt(defaultLoanDays, 10) || 7,
      updated_at: new Date().toISOString(),
      updated_by: currentUser?.id,
    };

    onUpdateSettings?.(updated);
    setSavedSuccess(true);
    showToast?.('Settings & opening account balances saved successfully!');
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const totalOpening = (parseFloat(openingBank) || 0) + (parseFloat(openingDean) || 0) + (parseFloat(openingBitsaa) || 0);

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 sm:px-8 py-4 sm:py-5 pt-safe pb-32 md:pb-10 dark:bg-[#111519] dark:text-[#CBD5E1] transition-colors">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-5 border-b border-slate-200 dark:border-[#222A33]">
        <div className="flex items-center gap-3">
          {onBack && (
            <button
              onClick={onBack}
              className="p-2 rounded-xl text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-[#181E24] transition-colors md:hidden"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          <div>
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">App Settings</h1>
            <p className="text-xs text-slate-500 dark:text-[#8E9DAE] font-medium mt-0.5">
              Workspace preferences, opening bank balances &amp; session security
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl space-y-6 pt-5">
        {/* 1. Opening Bank Account Balances (NEW - requested by user) */}
        <div className="bg-white dark:bg-[#181E24] rounded-2xl p-5 border border-slate-200/90 dark:border-[#222A33] shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-[#142820] text-emerald-600 dark:text-[#22C55E] flex items-center justify-center">
                <Landmark className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">Opening Bank Account Balances</h2>
                <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE]">
                  Base opening balances conforming to <code className="text-emerald-600 dark:text-emerald-400 font-mono">public.settings</code>
                </p>
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] text-xs font-semibold text-slate-700 dark:text-[#CBD5E1]">
              <span>Combined:</span>
              <span className="font-mono font-bold text-emerald-600 dark:text-[#22C55E]">
                ₹{totalOpening.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <form onSubmit={handleSaveSettings} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-white mb-1.5 flex items-center gap-1">
                  <span>Primary Bank Opening Balance</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={openingBank}
                    onChange={(e) => setOpeningBank(e.target.value)}
                    placeholder="145000"
                    className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl pl-8 pr-3 py-2.5 text-slate-900 dark:text-white font-mono font-semibold focus:outline-hidden focus:border-blue-500"
                  />
                </div>
                <p className="text-[10px] text-slate-400 dark:text-[#64748B] mt-1">Club operating bank ledger</p>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-white mb-1.5 flex items-center gap-1">
                  <span>Dean / Institute Account</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={openingDean}
                    onChange={(e) => setOpeningDean(e.target.value)}
                    placeholder="85000"
                    className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl pl-8 pr-3 py-2.5 text-slate-900 dark:text-white font-mono font-semibold focus:outline-hidden focus:border-blue-500"
                  />
                </div>
                <p className="text-[10px] text-slate-400 dark:text-[#64748B] mt-1">Institutional project grant</p>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-white mb-1.5 flex items-center gap-1">
                  <span>BITSAA Alumni Account</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={openingBitsaa}
                    onChange={(e) => setOpeningBitsaa(e.target.value)}
                    placeholder="45000"
                    className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl pl-8 pr-3 py-2.5 text-slate-900 dark:text-white font-mono font-semibold focus:outline-hidden focus:border-blue-500"
                  />
                </div>
                <p className="text-[10px] text-slate-400 dark:text-[#64748B] mt-1">Alumni endowment &amp; travel</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs pt-1">
              <div>
                <label className="block font-bold text-slate-700 dark:text-white mb-1">Financial Year Cycle</label>
                <input
                  type="text"
                  value={financialYear}
                  onChange={(e) => setFinancialYear(e.target.value)}
                  placeholder="2025-26"
                  className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl px-3 py-2.5 text-slate-900 dark:text-white focus:outline-hidden focus:border-blue-500 font-semibold"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer shadow-xs active:scale-[0.99]"
                >
                  {savedSuccess ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Balances Saved!</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Save Account Settings</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>

        {/* 2. Active Session & Account Security */}
        <div className="bg-white dark:bg-[#181E24] rounded-2xl p-5 border border-slate-200/90 dark:border-[#222A33] shadow-2xs">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-[#172332] text-blue-600 dark:text-[#60A5FA] flex items-center justify-center">
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900 dark:text-white">Active Member Session</h2>
                <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE]">Authenticated telemetry credentials</p>
              </div>
            </div>
            {onLogout && (
              <button
                onClick={onLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 dark:bg-[#2D191D] dark:hover:bg-[#3D2227] text-rose-700 dark:text-[#EF4444] border border-rose-200/80 dark:border-[#522329] text-xs font-bold transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out</span>
              </button>
            )}
          </div>

          <div className="p-4 bg-slate-50 dark:bg-[#14181D] rounded-xl border border-slate-200/70 dark:border-[#222A33] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-slate-200 dark:bg-[#2A333D] text-slate-800 dark:text-white font-black text-sm flex items-center justify-center shrink-0 border-2 border-white dark:border-[#222A33]">
                {currentUser?.initials || 'AR'}
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900 dark:text-white">
                  {currentUser?.name || 'Ananya Rao'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-[#8E9DAE] mt-0.5">
                  <span className="font-semibold text-slate-700 dark:text-slate-300">{currentUser?.role || 'All-Access Lead'}</span> • {currentUser?.subsystem || 'Management'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 dark:bg-[#142820] text-emerald-700 dark:text-[#22C55E] border border-emerald-200/80 dark:border-[#1E3B2C]">
                Verified Session
              </span>
            </div>
          </div>
        </div>

        {/* 3. Appearance & Theme Section */}
        <div className="bg-white dark:bg-[#181E24] rounded-2xl p-5 border border-slate-200/90 dark:border-[#222A33] shadow-2xs">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-[#172332] text-blue-600 dark:text-[#60A5FA] flex items-center justify-center">
              <Palette className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Theme &amp; Appearance</h2>
              <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE]">Switch between light and dark telemetry modes</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-3.5 bg-slate-50 dark:bg-[#14181D] rounded-xl border border-slate-200/70 dark:border-[#222A33]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white dark:bg-[#181E24] border border-slate-200 dark:border-[#222A33] flex items-center justify-center text-slate-700 dark:text-[#CBD5E1]">
                {isDarkMode ? <Moon className="w-4 h-4 text-blue-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
              </div>
              <div>
                <span className="text-xs font-bold text-slate-900 dark:text-white">Dark Mode</span>
                <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE]">
                  {isDarkMode ? 'Night mode active (reduced eye strain for workshop garage)' : 'Day mode active (clean high-contrast view)'}
                </p>
              </div>
            </div>

            <button
              onClick={onToggleDarkMode}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                isDarkMode
                  ? 'bg-blue-600 text-white shadow-xs hover:bg-blue-700'
                  : 'bg-slate-900 text-white hover:bg-slate-800'
              }`}
            >
              {isDarkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{isDarkMode ? 'Switch to Light' : 'Switch to Dark'}</span>
            </button>
          </div>
        </div>

        {/* 4. Workshop & Inventory Configuration */}
        <div className="bg-white dark:bg-[#181E24] rounded-2xl p-5 border border-slate-200/90 dark:border-[#222A33] shadow-2xs">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-[#2A2214] text-amber-600 dark:text-[#FBBF24] flex items-center justify-center">
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-900 dark:text-white">Workshop &amp; Equipment Defaults</h2>
              <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE]">Inventory thresholds and checkout duration rules</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
            <div>
              <label className="block font-bold text-slate-700 dark:text-white mb-1">Low Stock Warning Threshold</label>
              <input
                type="number"
                value={lowStockThreshold}
                onChange={(e) => setLowStockThreshold(e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:outline-hidden focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 dark:text-white mb-1">Default Checkout Duration (Days)</label>
              <input
                type="number"
                value={defaultLoanDays}
                onChange={(e) => setDefaultLoanDays(e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl px-3 py-2 text-slate-900 dark:text-white focus:outline-hidden focus:border-blue-500"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
