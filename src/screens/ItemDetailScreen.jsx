import React, { useState } from 'react';
import { 
  ArrowLeft, 
  MoreHorizontal, 
  Wrench, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  Send, 
  Edit3, 
  ChevronRight, 
  Repeat, 
  RotateCcw
} from 'lucide-react';
import ItemImage from '../components/ItemImage';
import { ITEM_STATUS } from '../data/inventory';

export default function ItemDetailScreen({
  item,
  onBack,
  onIssue,
  onUpdate,
  onQuickReturn,
}) {
  const [showOptions, setShowOptions] = useState(false);

  if (!item) return null;

  const isAvailable = item.status === ITEM_STATUS.AVAILABLE || item.availableQuantity > 0;
  const isIssued = item.issuedQuantity > 0;

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-[#111519] overflow-hidden transition-colors">
      {/* Top Bar matching Screen 3 in image.png */}
      <div className="flex items-center justify-between px-4 sm:px-8 py-3.5 pt-safe border-b border-slate-100 dark:border-[#222A33]">
        <button
          onClick={onBack}
          className="p-1.5 -ml-1.5 rounded-full text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-[#181E24] transition-colors cursor-pointer"
          title="Back"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
        </button>

        <div className="relative">
          <button
            onClick={() => setShowOptions(!showOptions)}
            className="p-1.5 -mr-1.5 rounded-full text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-[#181E24] transition-colors cursor-pointer"
          >
            <MoreHorizontal className="w-5 h-5 stroke-[2.2]" />
          </button>

          {showOptions && (
            <div className="absolute right-0 top-8 w-44 bg-white dark:bg-[#1E252D] rounded-xl shadow-xl border border-slate-200 dark:border-[#26303B] py-1.5 z-30 text-xs font-medium text-slate-700 dark:text-[#CBD5E1] animate-in fade-in zoom-in-95">
              <button
                onClick={() => {
                  setShowOptions(false);
                  onUpdate(item);
                }}
                className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-[#252E38] flex items-center gap-2 cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5 text-slate-500 dark:text-[#8E9DAE]" /> Edit Item Info
              </button>
              {isIssued && (
                <button
                  onClick={() => {
                    setShowOptions(false);
                    onQuickReturn(item);
                  }}
                  className="w-full text-left px-3.5 py-2 text-emerald-600 dark:text-[#22C55E] hover:bg-emerald-50 dark:hover:bg-[#142820] flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Return Issued Item
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Main Content matching Screen 3 in image.png */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 sm:px-8 py-5 pb-32 sm:pb-10">
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* Left Col: Hero Image */}
            <div className="md:col-span-5">
              <div className="w-full h-56 sm:h-72 bg-slate-50 dark:bg-[#14181D] rounded-2xl border border-slate-100 dark:border-[#20272F] flex items-center justify-center p-6 relative overflow-hidden shadow-inner">
                <ItemImage type={item.imageType} name={item.name} className="w-full h-full max-h-48 drop-shadow-xl" />
              </div>
            </div>

            {/* Right Col: Details & Specs */}
            <div className="md:col-span-7 space-y-5">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white tracking-tight">{item.name}</h1>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full shrink-0 ${
                      item.status === ITEM_STATUS.AVAILABLE
                        ? 'text-emerald-700 dark:text-[#22C55E] bg-emerald-50 dark:bg-[#142820]'
                        : item.status === ITEM_STATUS.ISSUED
                        ? 'text-blue-700 dark:text-[#60A5FA] bg-blue-50 dark:bg-[#172332]'
                        : 'text-amber-700 dark:text-[#FBBF24] bg-amber-50 dark:bg-[#2A2214]'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-[#8E9DAE] mt-1">
                  <Wrench className="w-3.5 h-3.5 text-slate-400 dark:text-[#8E9DAE]" />
                  <span>{item.category}</span>
                  {item.serialNumber && (
                    <>
                      <span className="text-slate-300 dark:text-[#64748B]">•</span>
                      <span className="font-mono text-[11px] text-slate-400 dark:text-[#8E9DAE]">SN: {item.serialNumber}</span>
                    </>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed mt-2.5">
                  {item.description || '1/2" drive torque wrench, range 20-200 Nm. Used for wheel nuts and critical fasteners.'}
                </p>
              </div>

              {/* 4 Specs Grid matching Screen 3 in image.png */}
              <div className="grid grid-cols-2 gap-3">
                {/* Quantity */}
                <div className="bg-slate-50/80 dark:bg-[#181E24] rounded-2xl p-3 sm:p-3.5 border border-slate-200/70 dark:border-[#222A33] flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white dark:bg-[#20272F] border border-slate-200 dark:border-[#26303B] text-slate-700 dark:text-[#CBD5E1] flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4 text-slate-500 dark:text-[#8E9DAE]" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold text-slate-400 dark:text-[#8E9DAE] uppercase tracking-wider">Quantity</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                      {item.quantity}{' '}
                      <span className="text-[11px] font-normal text-slate-500 dark:text-[#8E9DAE]">
                        ({item.availableQuantity} avail)
                      </span>
                    </div>
                  </div>
                </div>

                {/* Location */}
                <div className="bg-slate-50/80 dark:bg-[#181E24] rounded-2xl p-3 sm:p-3.5 border border-slate-200/70 dark:border-[#222A33] flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white dark:bg-[#20272F] border border-slate-200 dark:border-[#26303B] text-slate-700 dark:text-[#CBD5E1] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-slate-500 dark:text-[#8E9DAE]" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold text-slate-400 dark:text-[#8E9DAE] uppercase tracking-wider">Location</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5 truncate">{item.location || 'Tool Room'}</div>
                  </div>
                </div>

                {/* Condition */}
                <div className="bg-slate-50/80 dark:bg-[#181E24] rounded-2xl p-3 sm:p-3.5 border border-slate-200/70 dark:border-[#222A33] flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white dark:bg-[#20272F] border border-slate-200 dark:border-[#26303B] text-slate-700 dark:text-[#CBD5E1] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4 text-slate-500 dark:text-[#8E9DAE]" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold text-slate-400 dark:text-[#8E9DAE] uppercase tracking-wider">Condition</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{item.condition || 'Good'}</div>
                  </div>
                </div>

                {/* Purchase Date */}
                <div className="bg-slate-50/80 dark:bg-[#181E24] rounded-2xl p-3 sm:p-3.5 border border-slate-200/70 dark:border-[#222A33] flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-white dark:bg-[#20272F] border border-slate-200 dark:border-[#26303B] text-slate-700 dark:text-[#CBD5E1] flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4 text-slate-500 dark:text-[#8E9DAE]" />
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold text-slate-400 dark:text-[#8E9DAE] uppercase tracking-wider">Purchase Date</div>
                    <div className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">{item.purchaseDate || '12 Jan 2024'}</div>
                  </div>
                </div>
              </div>

              {/* Desktop action buttons */}
              <div className="hidden sm:flex items-center gap-3 pt-2">
                <button
                  onClick={() => onIssue(item)}
                  disabled={!isAvailable}
                  className={`flex-1 py-3 px-4 rounded-xl border font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isAvailable
                      ? 'border-blue-600 dark:border-[#2563EB] bg-white dark:bg-[#181E24] text-blue-600 dark:text-[#3B82F6] hover:bg-blue-50 dark:hover:bg-[#1C2530]'
                      : 'border-slate-200 dark:border-[#222A33] text-slate-400 dark:text-[#64748B] cursor-not-allowed bg-slate-50 dark:bg-[#181E24]'
                  }`}
                >
                  <Send className="w-4 h-4 stroke-[2.2]" />
                  Issue Item
                </button>

                <button
                  onClick={() => onUpdate(item)}
                  className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
                >
                  <Edit3 className="w-4 h-4 stroke-[2.2]" />
                  Update
                </button>
              </div>
            </div>
          </div>

          {/* Transaction History Section matching Screen 3 in image.png */}
          <div className="bg-white dark:bg-[#181E24] rounded-2xl p-5 border border-slate-200/80 dark:border-[#222A33] mt-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight">Transaction History</h2>
              <span className="text-xs font-semibold text-blue-600 dark:text-[#3B82F6] flex items-center gap-0.5">
                See all <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <div className="space-y-3">
              {item.history && item.history.length > 0 ? (
                item.history.map((h) => {
                  const isReturn = h.type === 'returned';
                  return (
                    <div key={h.id} className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-[#222A33]/80 last:border-0">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                            isReturn
                              ? 'bg-emerald-50 dark:bg-[#152820] text-emerald-600 dark:text-[#22C55E]'
                              : 'bg-blue-50 dark:bg-[#172332] text-blue-600 dark:text-[#3B82F6]'
                          }`}
                        >
                          {isReturn ? (
                            <Repeat className="w-4 h-4" />
                          ) : (
                            <Send className="w-3.5 h-3.5" />
                          )}
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white">
                            {isReturn ? `Returned by ${h.member}` : `Issued to ${h.member}`}
                          </div>
                          {h.notes && (
                            <div className="text-[11px] text-slate-400 dark:text-[#8E9DAE]">
                              {h.notes}
                            </div>
                          )}
                        </div>
                      </div>
                      <span className="text-[11px] text-slate-400 dark:text-[#8E9DAE] font-medium">{h.date}</span>
                    </div>
                  );
                })
              ) : (
                <div className="text-xs text-slate-400 dark:text-[#8E9DAE] text-center py-6 bg-slate-50 dark:bg-[#14181D] rounded-xl">
                  No prior transactions logged.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Bottom Actions Bar on Mobile matching Screen 3 in image.png */}
      <div
        className="sm:hidden border-t border-slate-200/80 dark:border-[#222A33] px-5 py-3.5 bg-white dark:bg-[#111519] flex items-center gap-3 z-10"
        style={{ paddingBottom: 'max(14px, env(safe-area-inset-bottom, 14px))' }}
      >
        <button
          onClick={() => onIssue(item)}
          disabled={!isAvailable}
          className={`flex-1 py-3 px-4 rounded-xl border font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
            isAvailable
              ? 'border-blue-600 dark:border-[#2563EB] bg-white dark:bg-[#181E24] text-blue-600 dark:text-[#3B82F6]'
              : 'border-slate-200 dark:border-[#222A33] text-slate-400 dark:text-[#64748B] cursor-not-allowed bg-slate-50 dark:bg-[#181E24]'
          }`}
        >
          <Send className="w-4 h-4 stroke-[2.2]" />
          Issue Item
        </button>

        <button
          onClick={() => onUpdate(item)}
          className="flex-1 py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
        >
          <Edit3 className="w-4 h-4 stroke-[2.2]" />
          Update
        </button>
      </div>
    </div>
  );
}
