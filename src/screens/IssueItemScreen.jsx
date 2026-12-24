import React, { useState } from 'react';
import { ArrowLeft, Search, ChevronDown, Calendar, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import ItemImage from '../components/ItemImage';

export default function IssueItemScreen({
  item,
  users,
  onBack,
  onSubmitIssue,
}) {
  const [selectedUserId, setSelectedUserId] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [returnDate, setReturnDate] = useState('');
  const [notes, setNotes] = useState('');
  const [isMemberDropdownOpen, setIsMemberDropdownOpen] = useState(false);
  const [memberSearch, setMemberSearch] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!item) return null;

  const maxQty = item.availableQuantity || 1;
  const selectedUser = users.find((u) => u.id === selectedUserId);

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(memberSearch.toLowerCase()) ||
    u.subsystem.toLowerCase().includes(memberSearch.toLowerCase())
  );

  const handleIncrement = () => {
    if (quantity < maxQty) {
      setQuantity((q) => q + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity((q) => q - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedUserId) {
      setErrorMsg('Please select a team member.');
      return;
    }
    if (quantity <= 0 || quantity > maxQty) {
      setErrorMsg(`Quantity must be between 1 and ${maxQty}.`);
      return;
    }

    onSubmitIssue({
      itemId: item.id,
      userId: selectedUserId,
      quantity,
      returnDate: returnDate || '18 Jun 2024',
      notes,
    });
  };

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-[#111519] overflow-hidden transition-colors">
      {/* Top Bar matching Screen 4 in image.png */}
      <div className="flex items-center justify-between px-4 sm:px-8 py-3.5 pt-safe border-b border-slate-100 dark:border-[#222A33]">
        <button
          onClick={onBack}
          className="p-1.5 -ml-1.5 rounded-full text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-[#181E24] transition-colors cursor-pointer"
          title="Back"
        >
          <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
        </button>
        <h1 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">Issue Item</h1>
        <div className="w-8" />
      </div>

      {/* Main Form Content */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 sm:px-8 py-5 pb-32 sm:pb-10 pb-safe">
        <div className="max-w-2xl mx-auto space-y-4">
          {/* Selected Item Summary Card matching Screen 4 in image.png */}
          <div className="bg-slate-50 dark:bg-[#181E24] rounded-2xl p-4 border border-slate-200/80 dark:border-[#222A33] flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-xl bg-white dark:bg-[#14181D] border border-slate-200 dark:border-[#20272F] p-1 flex items-center justify-center shrink-0">
                <ItemImage type={item.imageType} name={item.name} className="w-10 h-10" />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">{item.name}</h3>
                <p className="text-xs text-slate-500 dark:text-[#8E9DAE] font-medium">{item.category}</p>
                <p className="text-xs text-slate-700 dark:text-[#CBD5E1] font-semibold mt-0.5">
                  Available Quantity: {item.availableQuantity}
                </p>
              </div>
            </div>
            <span className="text-[11px] font-semibold text-emerald-700 dark:text-[#22C55E] bg-emerald-50 dark:bg-[#142820] px-2.5 py-0.5 rounded-full shrink-0">
              Available
            </span>
          </div>

          {errorMsg && (
            <div className="flex items-center gap-2 p-3 bg-rose-50 dark:bg-[#2D191D] border border-rose-200 dark:border-[#3D2227] text-rose-700 dark:text-[#EF4444] rounded-xl text-xs font-medium">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Member Field */}
          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">Member</label>
            <div className="relative">
              <button
                type="button"
                onClick={() => setIsMemberDropdownOpen(!isMemberDropdownOpen)}
                className="w-full bg-slate-50 dark:bg-[#181E24] hover:bg-slate-100 dark:hover:bg-[#1E252D] border border-slate-200 dark:border-[#222A33] rounded-xl px-3.5 py-3 text-left flex items-center justify-between text-xs sm:text-sm text-slate-800 dark:text-white transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <Search className="w-4 h-4 text-slate-400 dark:text-[#64748B] shrink-0" />
                  {selectedUser ? (
                    <div className="flex items-center gap-2 truncate">
                      <span className="w-5 h-5 rounded-full bg-blue-100 dark:bg-[#172332] text-blue-700 dark:text-[#60A5FA] text-[10px] font-bold flex items-center justify-center shrink-0">
                        {selectedUser.initials}
                      </span>
                      <span className="font-semibold text-slate-900 dark:text-white truncate">{selectedUser.name}</span>
                      <span className="text-slate-400 dark:text-[#8E9DAE] text-xs truncate">({selectedUser.subsystem})</span>
                    </div>
                  ) : (
                    <span className="text-slate-400 dark:text-[#64748B]">Search member...</span>
                  )}
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400 dark:text-[#64748B] shrink-0" />
              </button>

              {/* Member Dropdown List */}
              {isMemberDropdownOpen && (
                <div className="absolute left-0 right-0 top-14 bg-white dark:bg-[#181E24] rounded-xl shadow-xl border border-slate-200 dark:border-[#26303B] z-40 max-h-56 overflow-y-auto p-1.5 animate-in fade-in zoom-in-95">
                  <div className="p-1 mb-1">
                    <input
                      type="text"
                      value={memberSearch}
                      onChange={(e) => setMemberSearch(e.target.value)}
                      placeholder="Type name or subsystem..."
                      className="w-full bg-slate-50 dark:bg-[#12161A] border border-slate-200 dark:border-[#222A33] rounded-lg px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-blue-500"
                      autoFocus
                    />
                  </div>
                  {filteredUsers.map((u) => (
                    <button
                      key={u.id}
                      type="button"
                      onClick={() => {
                        setSelectedUserId(u.id);
                        setIsMemberDropdownOpen(false);
                        setErrorMsg('');
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs flex items-center justify-between transition-colors cursor-pointer ${
                        selectedUserId === u.id
                          ? 'bg-blue-50 dark:bg-[#172332] text-blue-700 dark:text-[#60A5FA] font-semibold'
                          : 'hover:bg-slate-50 dark:hover:bg-[#20272F] text-slate-700 dark:text-[#CBD5E1]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-[#2A333D] text-slate-700 dark:text-white text-[10px] font-bold flex items-center justify-center">
                          {u.initials}
                        </div>
                        <div>
                          <div className="font-semibold text-slate-900 dark:text-white">{u.name}</div>
                          <div className="text-[10px] text-slate-400 dark:text-[#8E9DAE]">{u.subsystem} • {u.role}</div>
                        </div>
                      </div>
                      {selectedUserId === u.id && (
                        <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-[#3B82F6]" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Quantity Stepper Field matching Screen 4 in image.png */}
          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">Quantity</label>
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-slate-200 dark:border-[#222A33] rounded-xl bg-slate-50/70 dark:bg-[#181E24] p-1">
                <button
                  type="button"
                  onClick={handleDecrement}
                  disabled={quantity <= 1}
                  className="w-10 h-10 rounded-lg bg-white dark:bg-[#20272F] border border-slate-200 dark:border-[#26303B] text-slate-700 dark:text-white font-bold hover:bg-slate-100 dark:hover:bg-[#28323C] disabled:opacity-40 flex items-center justify-center text-base transition-colors cursor-pointer"
                >
                  –
                </button>
                <span className="w-14 text-center text-sm font-black text-slate-900 dark:text-white">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={handleIncrement}
                  disabled={quantity >= maxQty}
                  className="w-10 h-10 rounded-lg bg-white dark:bg-[#20272F] border border-slate-200 dark:border-[#26303B] text-slate-700 dark:text-white font-bold hover:bg-slate-100 dark:hover:bg-[#28323C] disabled:opacity-40 flex items-center justify-center text-base transition-colors cursor-pointer"
                >
                  +
                </button>
              </div>
              <span className="text-xs text-slate-400 dark:text-[#8E9DAE] font-medium">Max: {maxQty}</span>
            </div>
          </div>

          {/* Expected Return Date Field matching Screen 4 in image.png */}
          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">Expected Return Date</label>
            <div className="relative">
              <Calendar className="w-4 h-4 text-slate-400 dark:text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                placeholder="Select date"
                className="w-full bg-slate-50 dark:bg-[#181E24] hover:bg-slate-100 dark:hover:bg-[#1E252D] focus:bg-white dark:focus:bg-[#181E24] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#64748B] text-xs sm:text-sm pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-[#222A33] focus:border-blue-500 focus:outline-hidden transition-all"
              />
            </div>
            {/* Quick presets */}
            <div className="flex gap-2 mt-2">
              {['+3 Days', '+1 Week', '+2 Weeks'].map((preset, idx) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => {
                    const now = new Date();
                    const days = idx === 0 ? 3 : idx === 1 ? 7 : 14;
                    now.setDate(now.getDate() + days);
                    const str = now.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
                    setReturnDate(str);
                  }}
                  className="text-[10px] sm:text-xs bg-slate-100 dark:bg-[#181E24] hover:bg-slate-200 dark:hover:bg-[#20272F] text-slate-600 dark:text-[#8E9DAE] border border-transparent dark:border-[#222A33] px-3 py-1.5 rounded-lg font-medium transition-colors cursor-pointer"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Notes (Optional) Field matching Screen 4 in image.png */}
          <div>
            <label className="block text-xs font-bold text-slate-900 dark:text-white mb-1.5">Notes (Optional)</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              placeholder="Purpose, event, etc..."
              className="w-full bg-slate-50 dark:bg-[#181E24] hover:bg-slate-100 dark:hover:bg-[#1E252D] focus:bg-white dark:focus:bg-[#181E24] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#64748B] text-xs sm:text-sm p-3.5 rounded-xl border border-slate-200 dark:border-[#222A33] focus:border-blue-500 focus:outline-hidden transition-all resize-none"
            />
          </div>

          {/* Submit Button matching Screen 4 in image.png */}
          <div className="pt-3">
            <button
              onClick={handleSubmit}
              className="w-full py-3.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 active:scale-98 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer"
            >
              <Send className="w-4 h-4 stroke-[2.2]" />
              Issue Item
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
