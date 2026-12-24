import React, { useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { INCOME_CATEGORIES, PAYMENT_METHODS } from '../data/finance';

export default function AddIncomeModal({ isOpen, onClose, onAddIncome }) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(INCOME_CATEGORIES[0]);
  const [date, setDate] = useState('12 Jun 2024');
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[1]); // Bank transfer
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const num = parseFloat(amount);
    if (!title || !num || num <= 0) return;

    onAddIncome({
      title,
      amount: num,
      category,
      date,
      paymentMethod,
      notes,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-2xs z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in">
      <div className="w-full max-w-lg bg-white dark:bg-[#181E24] rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 pb-safe space-y-4 max-h-[88dvh] overflow-y-auto border border-slate-200 dark:border-[#222A33] shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#222A33]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-[#142820] text-emerald-600 dark:text-[#22C55E] flex items-center justify-center">
              <ArrowUpRight className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Record Inflow / Income</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#20272F] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Bosch Sponsorship Q2 Milestone"
              className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Amount (₹)</label>
              <input
                type="number"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="15000"
                className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden font-mono"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Date</label>
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">Income Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
            >
              {INCOME_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">Deposit Target Account / Method</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
            >
              {PAYMENT_METHODS.map((pm) => (
                <option key={pm} value={pm}>{pm}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">Notes</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Receipt #, Dean approval reference..."
              className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors shadow-xs cursor-pointer"
          >
            Record Income to Club
          </button>
        </form>
      </div>
    </div>
  );
}
