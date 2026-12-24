import React, { useState } from 'react';
import { X, Repeat, Wrench, Camera, Package, ShieldCheck } from 'lucide-react';

export default function ActivityLogModal({ isOpen, onClose, activities }) {
  const [filter, setFilter] = useState('All');

  if (!isOpen) return null;

  const filtered = activities.filter((act) => {
    if (filter === 'All') return true;
    return act.category?.toLowerCase() === filter.toLowerCase();
  });

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-2xs z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in">
      <div className="w-full max-w-lg bg-white dark:bg-[#181E24] rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 pb-safe space-y-4 max-h-[88dvh] flex flex-col border border-slate-200 dark:border-[#222A33] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#222A33]">
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Activity Log</h2>
            <p className="text-[11px] text-slate-400 dark:text-[#8E9DAE]">Complete audit trail of workshop &amp; finance actions</p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#20272F] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 select-none">
          {['All', 'Inventory', 'Finance', 'Requests'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-xs px-3.5 py-1.5 rounded-full font-semibold transition-colors cursor-pointer ${
                filter === f
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 dark:bg-[#14181D] text-slate-600 dark:text-[#CBD5E1] hover:bg-slate-200 dark:hover:bg-[#20272F] border border-transparent dark:border-[#222A33]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {filtered.map((act) => (
            <div
              key={act.id}
              className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-[#14181D] border border-slate-100 dark:border-[#222A33] hover:border-slate-200 dark:hover:border-[#2E3B49] transition-colors"
            >
              <div className="w-8 h-8 rounded-xl bg-white dark:bg-[#181E24] border border-slate-200 dark:border-[#222A33] flex items-center justify-center shrink-0 mt-0.5 text-slate-700 dark:text-[#CBD5E1]">
                {act.type === 'issue' || act.type === 'return' ? (
                  <Repeat className="w-4 h-4 text-emerald-600 dark:text-[#22C55E]" />
                ) : act.icon === 'camera' ? (
                  <Camera className="w-4 h-4 text-slate-900 dark:text-white" />
                ) : act.category === 'finance' ? (
                  <ShieldCheck className="w-4 h-4 text-blue-600 dark:text-[#60A5FA]" />
                ) : (
                  <Wrench className="w-4 h-4 text-rose-500 dark:text-[#EF4444]" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-1">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate">{act.title}</h4>
                  <span className="text-[10px] text-slate-400 dark:text-[#8E9DAE] shrink-0 font-mono">{act.time}</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-[#CBD5E1] font-medium truncate mt-0.5">{act.target}</p>
                <div className="flex items-center gap-2 mt-1 text-[10px] text-slate-400 dark:text-[#8E9DAE]">
                  <span>Logged by {act.user}</span>
                  <span>•</span>
                  <span>{act.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
