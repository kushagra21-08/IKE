import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Wrench, 
  Calendar, 
  CreditCard, 
  ChevronDown, 
  Check, 
  AlertCircle,
  Banknote
} from 'lucide-react';
import { EXPENSE_CATEGORIES, PAYMENT_METHODS } from '../data/finance';

export default function AddExpenseScreen({
  onBack,
  onSubmitExpense,
}) {
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Parts & Consumables');
  const [date, setDate] = useState('12 Jun 2024');
  const [paymentMethod, setPaymentMethod] = useState('Cash');
  const [notes, setNotes] = useState('');
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Please enter an expense title.');
      return;
    }
    const numAmount = parseFloat(amount);
    if (!numAmount || isNaN(numAmount) || numAmount <= 0) {
      setErrorMsg('Please enter a valid amount.');
      return;
    }

    onSubmitExpense({
      title: title.trim(),
      amount: numAmount,
      category,
      date: date || '12 Jun 2024',
      paymentMethod,
      notes: notes.trim(),
    });
  };

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-[#111519] overflow-hidden transition-colors">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 sm:px-8 py-3.5 pt-safe border-b border-slate-100 dark:border-[#222A33]">
        <button
          onClick={onBack}
          className="p-1.5 -ml-1.5 rounded-full text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-[#181E24] transition-colors cursor-pointer"
          title="Back"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
        </button>
        <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Add Expense</h1>
        <div className="w-8" />
      </div>

      {/* Main Form Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 sm:px-8 py-6 pb-32 sm:pb-10 pb-safe">
        <div className="max-w-2xl mx-auto space-y-4 bg-white dark:bg-[#181E24] p-5 sm:p-8 rounded-3xl border border-slate-200/90 dark:border-[#222A33] shadow-2xs">
          {errorMsg && (
            <div className="flex items-center gap-2 p-3 bg-rose-50 dark:bg-[#2D191D] border border-rose-200 dark:border-[#3D2227] text-rose-700 dark:text-[#EF4444] rounded-xl text-xs font-medium">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Title Field matching Screen 6 */}
          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">Expense Title / Item</label>
            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setErrorMsg('');
              }}
              placeholder="e.g. Brake Pads, Welding Supplies"
              className="w-full bg-slate-50 dark:bg-[#14181D] hover:bg-slate-100 dark:hover:bg-[#1B2127] focus:bg-white dark:focus:bg-[#14181D] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#64748B] text-xs sm:text-sm px-3.5 py-3 rounded-xl border border-slate-200 dark:border-[#222A33] focus:border-blue-500 focus:outline-hidden transition-all"
            />
          </div>

          {/* Amount (₹) Field matching Screen 6 */}
          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">Amount (₹)</label>
            <input
              type="number"
              step="any"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setErrorMsg('');
              }}
              placeholder="0.00"
              className="w-full bg-slate-50 dark:bg-[#14181D] hover:bg-slate-100 dark:hover:bg-[#1B2127] focus:bg-white dark:focus:bg-[#14181D] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#64748B] text-xs sm:text-sm px-3.5 py-3 rounded-xl border border-slate-200 dark:border-[#222A33] focus:border-blue-500 focus:outline-hidden transition-all font-mono"
            />
          </div>

          {/* Category Dropdown matching Screen 6 */}
          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">Category</label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsCategoryOpen(!isCategoryOpen)}
                className="w-full bg-slate-50 dark:bg-[#14181D] hover:bg-slate-100 dark:hover:bg-[#1B2127] border border-slate-200 dark:border-[#222A33] rounded-xl px-3.5 py-3 text-left flex items-center justify-between text-xs sm:text-sm text-slate-800 dark:text-white transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <Wrench className="w-4 h-4 text-slate-500 dark:text-[#8E9DAE] shrink-0" />
                  <span className="font-medium truncate">{category}</span>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 dark:text-[#64748B] shrink-0" />
              </button>

              {isCategoryOpen && (
                <div className="absolute left-0 right-0 top-14 bg-white dark:bg-[#1E252D] rounded-xl shadow-xl border border-slate-200 dark:border-[#26303B] z-30 max-h-56 overflow-y-auto p-1.5 animate-in fade-in zoom-in-95">
                  {EXPENSE_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setCategory(cat);
                        setIsCategoryOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors cursor-pointer ${
                        category === cat
                          ? 'bg-blue-50 dark:bg-[#172332] text-blue-700 dark:text-[#60A5FA] font-bold'
                          : 'hover:bg-slate-50 dark:hover:bg-[#252E38] text-slate-700 dark:text-[#CBD5E1]'
                      }`}
                    >
                      <span>{cat}</span>
                      {category === cat && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-[#60A5FA]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Date Field matching Screen 6 */}
          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">Date</label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 dark:text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                placeholder="12 Jun 2024"
                className="w-full bg-slate-50 dark:bg-[#14181D] hover:bg-slate-100 dark:hover:bg-[#1B2127] focus:bg-white dark:focus:bg-[#14181D] text-slate-900 dark:text-white text-xs sm:text-sm pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-[#222A33] focus:border-blue-500 focus:outline-hidden transition-all"
              />
            </div>
          </div>

          {/* Payment Method Dropdown matching Screen 6 */}
          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">Payment Method / Account</label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsPaymentOpen(!isPaymentOpen)}
                className="w-full bg-slate-50 dark:bg-[#14181D] hover:bg-slate-100 dark:hover:bg-[#1B2127] border border-slate-200 dark:border-[#222A33] rounded-xl px-3.5 py-3 text-left flex items-center justify-between text-xs sm:text-sm text-slate-800 dark:text-white transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 truncate">
                  <Banknote className="w-4 h-4 text-slate-500 dark:text-[#8E9DAE] shrink-0" />
                  <span className="font-medium truncate">{paymentMethod}</span>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 dark:text-[#64748B] shrink-0" />
              </button>

              {isPaymentOpen && (
                <div className="absolute left-0 right-0 top-14 bg-white dark:bg-[#1E252D] rounded-xl shadow-xl border border-slate-200 dark:border-[#26303B] z-30 max-h-56 overflow-y-auto p-1.5 animate-in fade-in zoom-in-95">
                  {PAYMENT_METHODS.map((pm) => (
                    <button
                      key={pm}
                      type="button"
                      onClick={() => {
                        setPaymentMethod(pm);
                        setIsPaymentOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors cursor-pointer ${
                        paymentMethod === pm
                          ? 'bg-blue-50 dark:bg-[#172332] text-blue-700 dark:text-[#60A5FA] font-bold'
                          : 'hover:bg-slate-50 dark:hover:bg-[#252E38] text-slate-700 dark:text-[#CBD5E1]'
                      }`}
                    >
                      <span>{pm}</span>
                      {paymentMethod === pm && <Check className="w-3.5 h-3.5 text-blue-600 dark:text-[#60A5FA]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Notes (Optional) Field matching Screen 6 */}
          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Vendor invoice details, track day purchase..."
              className="w-full bg-slate-50 dark:bg-[#14181D] hover:bg-slate-100 dark:hover:bg-[#1B2127] focus:bg-white dark:focus:bg-[#14181D] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#64748B] text-xs sm:text-sm p-3.5 rounded-xl border border-slate-200 dark:border-[#222A33] focus:border-blue-500 focus:outline-hidden transition-all resize-none"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-3">
            <button
              onClick={handleSubmit}
              className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-98 text-white font-bold text-xs sm:text-sm shadow-xs transition-all cursor-pointer"
            >
              Add Expense to Treasury
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
