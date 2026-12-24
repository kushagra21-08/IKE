import React from 'react';
import { X, Wallet, Landmark, GraduationCap, Users2 } from 'lucide-react';

export default function AccountBreakdownModal({ isOpen, onClose, accounts, totalBalance }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-2xs z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in">
      <div className="w-full max-w-lg bg-white dark:bg-[#181E24] rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 pb-safe space-y-4 max-h-[88dvh] overflow-y-auto border border-slate-200 dark:border-[#222A33] shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#222A33]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-[#172332] text-blue-600 dark:text-[#60A5FA] flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Club Balance Breakdown</h2>
              <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE]">Total Liquid Reserves: ₹{totalBalance.toLocaleString('en-IN')}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#20272F] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3 pt-1">
          {accounts.map((acc) => {
            const percentage = Math.round((acc.balance / totalBalance) * 100);

            return (
              <div
                key={acc.id}
                className="bg-slate-50 dark:bg-[#14181D] rounded-2xl p-4 border border-slate-200/90 dark:border-[#222A33] space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-white dark:bg-[#181E24] border border-slate-200 dark:border-[#222A33] flex items-center justify-center text-slate-700 dark:text-[#CBD5E1]">
                      {acc.id === 'acc-bank' ? (
                        <Landmark className="w-4 h-4 text-blue-600 dark:text-[#60A5FA]" />
                      ) : acc.id === 'acc-dean' ? (
                        <GraduationCap className="w-4 h-4 text-emerald-600 dark:text-[#22C55E]" />
                      ) : (
                        <Users2 className="w-4 h-4 text-amber-600 dark:text-[#FBBF24]" />
                      )}
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">{acc.name}</h4>
                      <p className="text-[10px] text-slate-500 dark:text-[#8E9DAE]">{acc.subname}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm sm:text-base font-black font-mono text-slate-900 dark:text-white">
                      ₹{acc.balance.toLocaleString('en-IN')}
                    </div>
                    <div className="text-[10px] font-semibold text-slate-400 dark:text-[#8E9DAE]">{percentage}% of total</div>
                  </div>
                </div>

                <div className="w-full bg-slate-200 dark:bg-[#222A33] h-1.5 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${percentage}%` }}
                    className="h-full bg-blue-600 dark:bg-[#2563EB] rounded-full"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
