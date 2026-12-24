import React, { useState } from 'react';
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownRight, 
  ChevronRight, 
  ChevronDown, 
  Plus, 
  Receipt, 
  Wrench, 
  ShieldCheck, 
  Shirt
} from 'lucide-react';
import { MONTHLY_DATA } from '../data/finance';

export default function FinanceScreen({
  clubBalance,
  accounts,
  transactions,
  onOpenAddExpense,
  onOpenAddIncome,
  onOpenAccountBreakdown,
  onOpenTransactionsList,
}) {
  const [selectedTimeframe, setSelectedTimeframe] = useState('This Month');
  const [isTimeframeOpen, setIsTimeframeOpen] = useState(false);
  const [hoveredBar, setHoveredBar] = useState(null);

  const timeframes = ['This Month', 'Last Month', 'This Quarter', 'Season 2024'];

  const currentIncome = 24500;
  const currentExpenses = 18300;
  const maxVal = 32000;

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 sm:px-8 py-4 sm:py-5 pt-safe pb-32 md:pb-10 dark:bg-[#111519] transition-colors">
      {/* Top Header matching Screen 5 in image.png */}
      <div className="flex items-center justify-between pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Finance</h1>
        </div>

        {/* Timeframe selector dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsTimeframeOpen(!isTimeframeOpen)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-white dark:bg-[#181E24] hover:bg-slate-100 dark:hover:bg-[#1E252D] rounded-xl text-xs font-semibold text-slate-700 dark:text-[#8E9DAE] border border-slate-200 dark:border-[#222A33] transition-colors cursor-pointer"
          >
            <span>{selectedTimeframe}</span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-500 dark:text-[#64748B]" />
          </button>

          {isTimeframeOpen && (
            <div className="absolute right-0 top-11 w-40 bg-white dark:bg-[#1E252D] rounded-xl shadow-xl border border-slate-200 dark:border-[#26303B] py-1.5 z-30 text-xs font-medium text-slate-700 dark:text-[#CBD5E1] animate-in fade-in zoom-in-95">
              {timeframes.map((tf) => (
                <button
                  key={tf}
                  onClick={() => {
                    setSelectedTimeframe(tf);
                    setIsTimeframeOpen(false);
                  }}
                  className={`w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-[#252E38] transition-colors cursor-pointer ${
                    selectedTimeframe === tf ? 'text-blue-600 dark:text-[#3B82F6] font-bold bg-blue-50/50 dark:bg-[#172332]' : ''
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Club Balance Card matching Screen 5 in image.png */}
      <div
        onClick={onOpenAccountBreakdown}
        className="bg-white dark:bg-[#181E24] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#222A33] shadow-2xs hover:border-blue-400 dark:hover:border-blue-500 transition-all cursor-pointer flex items-center justify-between mb-4"
      >
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-[#172332] text-blue-600 dark:text-[#3B82F6] flex items-center justify-center">
            <Wallet className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <div className="text-[11px] sm:text-xs font-semibold text-slate-500 dark:text-[#8E9DAE]">Club Balance</div>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                ₹{clubBalance.toLocaleString('en-IN')}
              </span>
              <span className="text-[10px] font-bold text-emerald-600 dark:text-[#22C55E]">
                ↑ 8%
              </span>
            </div>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-slate-400 dark:text-[#64748B]" />
      </div>

      {/* 2 Stat Cards matching Screen 5 in image.png */}
      <div className="grid grid-cols-2 gap-3.5 sm:gap-4 mb-6">
        {/* Income Card */}
        <div className="bg-white dark:bg-[#181E24] rounded-2xl p-3.5 sm:p-4 border border-slate-200/90 dark:border-[#222A33] shadow-2xs">
          <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-[#152820] text-emerald-600 dark:text-[#22C55E] flex items-center justify-center mb-2.5">
            <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div className="text-[11px] font-semibold text-slate-500 dark:text-[#8E9DAE]">Income</div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
              ₹{currentIncome.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="text-[10px] font-bold text-emerald-600 dark:text-[#22C55E] flex items-center mt-0.5">
            ↑ 12%
          </div>
        </div>

        {/* Expenses Card */}
        <div className="bg-white dark:bg-[#181E24] rounded-2xl p-3.5 sm:p-4 border border-slate-200/90 dark:border-[#222A33] shadow-2xs">
          <div className="w-8 h-8 rounded-full bg-rose-50 dark:bg-[#2D191D] text-rose-500 dark:text-[#EF4444] flex items-center justify-center mb-2.5">
            <ArrowDownRight className="w-4 h-4 stroke-[2.5]" />
          </div>
          <div className="text-[11px] font-semibold text-slate-500 dark:text-[#8E9DAE]">Expenses</div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-lg sm:text-xl font-black text-slate-900 dark:text-white">
              ₹{currentExpenses.toLocaleString('en-IN')}
            </span>
          </div>
          <div className="text-[10px] font-bold text-rose-500 dark:text-[#EF4444] flex items-center mt-0.5">
            ↓ 6%
          </div>
        </div>
      </div>

      {/* Monthly Cashflow Bar Chart matching Screen 5 in image.png */}
      <div className="bg-white dark:bg-[#181E24] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#222A33] shadow-2xs mb-6">
        <div className="h-44 sm:h-52 flex gap-2">
          {/* Y Axis Labels */}
          <div className="flex flex-col justify-between text-[10px] font-mono font-medium text-slate-400 dark:text-[#64748B] py-1 shrink-0 text-right w-8">
            <span>₹30K</span>
            <span>₹20K</span>
            <span>₹10K</span>
            <span>₹0</span>
          </div>

          {/* Bars Container */}
          <div className="flex-1 flex items-end justify-between gap-2 sm:gap-3 border-b border-slate-100 dark:border-[#222A33] pb-1 px-1 sm:px-2 relative">
            <div className="absolute inset-x-0 top-0 border-b border-slate-100 dark:border-[#222A33] pointer-events-none" />
            <div className="absolute inset-x-0 top-1/3 border-b border-slate-100 dark:border-[#222A33] pointer-events-none" />
            <div className="absolute inset-x-0 top-2/3 border-b border-slate-100 dark:border-[#222A33] pointer-events-none" />

            {MONTHLY_DATA.map((item, idx) => {
              const incomeHeight = Math.round((item.income / maxVal) * 100);
              const expenseHeight = Math.round((item.expenses / maxVal) * 100);
              const isHovered = hoveredBar === idx;

              return (
                <div
                  key={item.month}
                  onMouseEnter={() => setHoveredBar(idx)}
                  onMouseLeave={() => setHoveredBar(null)}
                  className="flex-1 flex flex-col items-center h-full justify-end group cursor-pointer relative"
                >
                  {isHovered && (
                    <div className="absolute -top-12 bg-slate-900 dark:bg-[#1E252D] text-white dark:text-[#CBD5E1] border border-transparent dark:border-[#26303B] text-[10px] rounded-lg px-2.5 py-1.5 shadow-xl pointer-events-none whitespace-nowrap z-20 font-mono">
                      <div>Income: ₹{item.income.toLocaleString()}</div>
                      <div>Expenses: ₹{item.expenses.toLocaleString()}</div>
                    </div>
                  )}

                  {/* Grouped bars matching Screen 5 in image.png */}
                  <div className="flex items-end gap-1 sm:gap-1.5 w-full justify-center h-full pb-1">
                    {/* Income Bar (Solid Blue) */}
                    <div
                      style={{ height: `${incomeHeight}%` }}
                      className="w-2.5 sm:w-3.5 bg-blue-600 dark:bg-[#2563EB] rounded-t-sm transition-all"
                    />
                    {/* Expense Bar (Matte Steel Slate) */}
                    <div
                      style={{ height: `${expenseHeight}%` }}
                      className="w-2.5 sm:w-3.5 bg-slate-300 dark:bg-[#3D4C5C] rounded-t-sm transition-all"
                    />
                  </div>

                  {/* Month Label */}
                  <span className="text-[10px] font-semibold text-slate-500 dark:text-[#8E9DAE] mt-1">
                    {item.month}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend matching Screen 5 in image.png */}
        <div className="flex items-center justify-center gap-6 mt-3 text-xs font-semibold select-none">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-[#2563EB]"></span>
            <span className="text-slate-600 dark:text-[#CBD5E1]">Income</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-[#3D4C5C]"></span>
            <span className="text-slate-600 dark:text-[#CBD5E1]">Expenses</span>
          </div>
        </div>
      </div>

      {/* Quick Action Buttons */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={onOpenAddExpense}
          className="flex-1 py-2.5 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" /> Add Expense
        </button>
        <button
          onClick={onOpenAddIncome}
          className="flex-1 py-2.5 px-3 bg-slate-100 hover:bg-slate-200 dark:bg-[#181E24] dark:hover:bg-[#20272F] text-slate-700 dark:text-[#CBD5E1] border border-transparent dark:border-[#222A33] rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" /> Record Income
        </button>
      </div>

      {/* Recent Transactions Section matching Screen 5 in image.png */}
      <div className="bg-white dark:bg-[#181E24] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#222A33] shadow-2xs">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white tracking-tight">Recent Transactions</h2>
          <button
            onClick={onOpenTransactionsList}
            className="text-xs font-semibold text-blue-600 dark:text-[#3B82F6] hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            See all <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-3">
          {transactions.slice(0, 4).map((txn) => {
            const isIncome = txn.type === 'income';

            let iconElem;
            if (txn.iconType === 'sponsor') {
              iconElem = (
                <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-[#152820] text-emerald-600 dark:text-[#22C55E] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 stroke-[2.2]" />
                </div>
              );
            } else if (txn.iconType === 'wrench') {
              iconElem = (
                <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-[#2D191D] text-rose-500 dark:text-[#EF4444] flex items-center justify-center shrink-0">
                  <Wrench className="w-4 h-4 stroke-[2.2]" />
                </div>
              );
            } else if (txn.iconType === 'merch') {
              iconElem = (
                <div className="w-9 h-9 rounded-xl bg-emerald-50 dark:bg-[#152820] text-emerald-600 dark:text-[#22C55E] flex items-center justify-center shrink-0">
                  <Shirt className="w-4 h-4 stroke-[2.2]" />
                </div>
              );
            } else {
              iconElem = (
                <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-[#172332] text-blue-600 dark:text-[#3B82F6] flex items-center justify-center shrink-0">
                  <Receipt className="w-4 h-4 stroke-[2.2]" />
                </div>
              );
            }

            return (
              <div
                key={txn.id}
                onClick={onOpenTransactionsList}
                className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-[#1E252D] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {iconElem}
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate">{txn.title}</p>
                    <p className="text-[11px] text-slate-400 dark:text-[#64748B] font-medium truncate mt-0.5">
                      {txn.date}
                    </p>
                  </div>
                </div>

                <div className="text-right shrink-0 ml-2">
                  <p
                    className={`text-xs font-black font-mono ${
                      isIncome ? 'text-emerald-600 dark:text-[#22C55E]' : 'text-rose-500 dark:text-[#EF4444]'
                    }`}
                  >
                    {isIncome ? `+ ₹${txn.amount.toLocaleString('en-IN')}` : `- ₹${txn.amount.toLocaleString('en-IN')}`}
                  </p>
                  <p className="text-[10px] text-slate-400 dark:text-[#64748B] truncate max-w-24">
                    {txn.paymentMethod?.split(' ')[0]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
