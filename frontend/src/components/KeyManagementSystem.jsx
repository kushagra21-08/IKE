import React, { useState } from 'react';
import { 
  Key, 
  Clock, 
  ArrowRightLeft, 
  X
} from 'lucide-react';

export default function KeyManagementSystem({
  keys,
  users,
  currentUser,
  onClaimKey,
  onTransferKey,
  onReturnKey,
  showToast = () => {},
}) {
  const keyList = keys || [];
  const userList = users || [];
  
  // Modals state
  const [claimingKey, setClaimingKey] = useState(null);
  const [transferringKey, setTransferringKey] = useState(null);

  // Form states
  const [claimNote, setClaimNote] = useState('');
  const [transferTargetUserId, setTransferTargetUserId] = useState('');
  const [transferNote, setTransferNote] = useState('');

  const totalKeys = keyList.length;

  const getHolderName = (keyItem) => {
    if (!keyItem.held_by && !keyItem.heldBy) return null;
    const userId = keyItem.held_by || keyItem.heldByUserId;
    if (userId) {
      const u = userList.find((usr) => usr.id === userId);
      if (u) return u.name;
    }
    return keyItem.heldBy || 'Team Member';
  };

  const isKeyHeldByCurrent = (keyItem) => {
    const userId = keyItem.held_by || keyItem.heldByUserId;
    if (userId && currentUser?.id) {
      return userId === currentUser.id;
    }
    const name = getHolderName(keyItem);
    return name && currentUser?.name && name.toLowerCase() === currentUser.name.toLowerCase();
  };

  const formatIssueTime = (keyItem) => {
    const ts = keyItem.updated_at || keyItem.heldSince;
    if (!ts) return 'Not issued';
    if (typeof ts === 'string' && (ts.includes('Today') || ts.includes('Yesterday') || ts === 'Just now')) {
      return ts;
    }
    try {
      const d = new Date(ts);
      if (isNaN(d.getTime())) return ts;
      return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true });
    } catch {
      return ts;
    }
  };

  // Claim Key
  const handleOpenClaim = (keyItem) => {
    setClaimingKey(keyItem);
    setClaimNote('');
  };

  const handleConfirmClaim = (e) => {
    e.preventDefault();
    if (!claimingKey) return;
    onClaimKey(claimingKey.id, claimNote || 'Sign-out');
    setClaimingKey(null);
  };

  // Transfer Key
  const handleOpenTransfer = (keyItem) => {
    setTransferringKey(keyItem);
    const currentHolderId = keyItem.held_by || keyItem.heldByUserId;
    const candidate = userList.find((u) => u.id !== currentHolderId && u.name !== keyItem.heldBy);
    setTransferTargetUserId(candidate ? candidate.id : '');
    setTransferNote('');
  };

  const handleConfirmTransfer = (e) => {
    e.preventDefault();
    if (!transferringKey || !transferTargetUserId) return;
    const targetUser = userList.find((u) => u.id === transferTargetUserId);
    if (!targetUser) return;
    onTransferKey(
      transferringKey.id, 
      targetUser.id, 
      targetUser.name, 
      transferNote || 'Handover between teammates'
    );
    setTransferringKey(null);
  };

  return (
    <div className="space-y-4">
      {/* Physical Key Management Panel */}
      <div className="bg-white dark:bg-[#181E24] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#222A33] shadow-2xs">
        <div className="flex items-center justify-between pb-3.5 border-b border-slate-100 dark:border-[#222A33] gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-100 dark:bg-blue-950/60 text-blue-600 dark:text-[#60A5FA] flex items-center justify-center shrink-0">
              <Key className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight truncate">
                Key Management
              </h2>
              <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-[#8E9DAE] truncate">
                Physical room key tracking (key_holder registry)
              </p>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-bold bg-slate-100 dark:bg-[#20272F] text-slate-700 dark:text-[#CBD5E1] shrink-0">
            {totalKeys} Keys
          </span>
        </div>

        {/* Mobile View: Compact Cards (Prevents table horizontal overflow on phones) */}
        <div className="sm:hidden divide-y divide-slate-100 dark:divide-[#20272F] -mx-1">
          {keyList.map((keyItem) => {
            const isAvailable = !keyItem.held_by && keyItem.status !== 'held';
            const holderName = getHolderName(keyItem);
            const isHeldByMe = isKeyHeldByCurrent(keyItem);
            const keyCode = keyItem.code || `KEY-0${keyItem.id}`;

            return (
              <div key={keyItem.id} className="py-3 px-1 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  {/* Key Number */}
                  <span className="font-mono text-xs font-black px-2 py-0.5 rounded bg-slate-900 text-white dark:bg-white dark:text-slate-900 tracking-wider shrink-0">
                    {keyCode}
                  </span>

                  {/* Who Has It (No color styling around available) */}
                  <div className="min-w-0 text-right">
                    {isAvailable ? (
                      <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                        Available
                      </span>
                    ) : (
                      <div className="flex items-center justify-end gap-1 min-w-0">
                        <span className="font-bold text-slate-900 dark:text-white text-xs truncate max-w-[140px]">
                          {holderName || 'Member'}
                        </span>
                        {isHeldByMe && (
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 shrink-0">
                            You
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-0.5">
                  {/* When Issued */}
                  <div className="text-[11px] text-slate-500 dark:text-[#8E9DAE] flex items-center gap-1 min-w-0 truncate">
                    {isAvailable ? (
                      <span className="text-slate-400 dark:text-[#64748B]">Not issued</span>
                    ) : (
                      <>
                        <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="truncate">{formatIssueTime(keyItem)}</span>
                      </>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    {isAvailable ? (
                      <button
                        onClick={() => handleOpenClaim(keyItem)}
                        className="py-1 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer shadow-2xs"
                      >
                        Claim Key
                      </button>
                    ) : (
                      <>
                        <button
                          onClick={() => handleOpenTransfer(keyItem)}
                          className="py-1 px-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer shadow-2xs"
                          title="Transfer key"
                        >
                          <ArrowRightLeft className="w-3 h-3" />
                          <span>Transfer</span>
                        </button>
                        <button
                          onClick={() => onReturnKey(keyItem.id)}
                          className="py-1 px-2 bg-slate-100 hover:bg-slate-200 dark:bg-[#1E2630] dark:hover:bg-[#26313E] text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                          title="Return key"
                        >
                          Return
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop & Tablet View: Clean Table */}
        <div className="hidden sm:block mt-3 overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-100 dark:border-[#222A33] text-slate-400 dark:text-[#8E9DAE] uppercase tracking-wider text-[10px] font-semibold">
                <th className="py-2.5 px-3">Key Number</th>
                <th className="py-2.5 px-3">Who Has It</th>
                <th className="py-2.5 px-3">When Issued</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-[#20272F]">
              {keyList.map((keyItem) => {
                const isAvailable = !keyItem.held_by && keyItem.status !== 'held';
                const holderName = getHolderName(keyItem);
                const isHeldByMe = isKeyHeldByCurrent(keyItem);
                const keyCode = keyItem.code || `KEY-0${keyItem.id}`;

                return (
                  <tr 
                    key={keyItem.id} 
                    className="hover:bg-slate-50/70 dark:hover:bg-[#14191F]/70 transition-colors"
                  >
                    {/* 1. Key Number (No location/room number) */}
                    <td className="py-3 px-3">
                      <span className="font-mono text-xs font-black px-2 py-0.5 rounded-md bg-slate-900 text-white dark:bg-white dark:text-slate-900 tracking-wider">
                        {keyCode}
                      </span>
                    </td>

                    {/* 2. Who Has It (No background color around available) */}
                    <td className="py-3 px-3">
                      {isAvailable ? (
                        <span className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                          Available
                        </span>
                      ) : (
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="font-bold text-slate-900 dark:text-white text-xs truncate max-w-[180px]">
                            {holderName || 'Team Member'}
                          </span>
                          {isHeldByMe && (
                            <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 shrink-0">
                              You
                            </span>
                          )}
                        </div>
                      )}
                    </td>

                    {/* 3. When Was It Issued */}
                    <td className="py-3 px-3 text-slate-600 dark:text-[#8E9DAE]">
                      {isAvailable ? (
                        <span className="text-slate-400 dark:text-[#64748B]">Not issued</span>
                      ) : (
                        <span className="flex items-center gap-1 font-medium truncate">
                          <Clock className="w-3 h-3 text-slate-400 shrink-0" />
                          <span className="truncate">{formatIssueTime(keyItem)}</span>
                        </span>
                      )}
                    </td>

                    {/* 4. Claim or Transfer Actions */}
                    <td className="py-3 px-3 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        {isAvailable ? (
                          <button
                            onClick={() => handleOpenClaim(keyItem)}
                            className="py-1 px-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold transition-colors cursor-pointer shadow-2xs shrink-0"
                          >
                            Claim Key
                          </button>
                        ) : (
                          <>
                            <button
                              onClick={() => handleOpenTransfer(keyItem)}
                              className="py-1 px-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold flex items-center gap-1 transition-colors cursor-pointer shadow-2xs shrink-0"
                              title="Transfer key to another teammate"
                            >
                              <ArrowRightLeft className="w-3 h-3" />
                              <span>Transfer</span>
                            </button>
                            <button
                              onClick={() => onReturnKey(keyItem.id)}
                              className="py-1 px-2.5 bg-slate-100 hover:bg-slate-200 dark:bg-[#1E2630] dark:hover:bg-[#26313E] text-slate-700 dark:text-slate-200 rounded-lg text-xs font-bold transition-colors cursor-pointer shrink-0"
                              title="Return key"
                            >
                              Return
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Claim Key Modal */}
      {claimingKey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-[#181E24] w-full max-w-sm rounded-2xl border border-slate-200 dark:border-[#222A33] shadow-2xl p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-[#222A33]">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <Key className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">Claim Key</h3>
                  <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE] truncate">Sign out {claimingKey.code || `KEY-0${claimingKey.id}`}</p>
                </div>
              </div>
              <button
                onClick={() => setClaimingKey(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-2.5 bg-slate-50 dark:bg-[#14181D] rounded-xl border border-slate-200/80 dark:border-[#222A33] flex items-center justify-between">
              <span className="font-mono text-xs font-black text-slate-900 dark:text-white">{claimingKey.code || `KEY-0${claimingKey.id}`}</span>
              <span className="text-[11px] text-slate-500 dark:text-[#8E9DAE]">Status: Available</span>
            </div>

            <form onSubmit={handleConfirmClaim} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Assign To
                </label>
                <input
                  type="text"
                  disabled
                  value={currentUser?.name || 'All-Access Admin'}
                  className="w-full bg-slate-100 dark:bg-[#14181D] text-slate-600 dark:text-slate-400 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-[#222A33]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setClaimingKey(null)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-[#8E9DAE] hover:bg-slate-100 dark:hover:bg-[#20272F] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
                >
                  Confirm Claim
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Transfer Key Modal */}
      {transferringKey && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white dark:bg-[#181E24] w-full max-w-sm rounded-2xl border border-slate-200 dark:border-[#222A33] shadow-2xl p-4 sm:p-5 space-y-3.5">
            <div className="flex items-center justify-between pb-2.5 border-b border-slate-100 dark:border-[#222A33]">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400 flex items-center justify-center shrink-0">
                  <ArrowRightLeft className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">Transfer Key</h3>
                  <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE] truncate">Handover {transferringKey.code || `KEY-0${transferringKey.id}`}</p>
                </div>
              </div>
              <button
                onClick={() => setTransferringKey(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-2.5 bg-slate-50 dark:bg-[#14181D] rounded-xl border border-slate-200/80 dark:border-[#222A33] flex items-center justify-between text-xs">
              <span className="font-mono text-xs font-black text-slate-900 dark:text-white">{transferringKey.code || `KEY-0${transferringKey.id}`}</span>
              <span className="text-[11px] text-slate-500 dark:text-[#8E9DAE] truncate max-w-[180px]">
                Held by: <strong className="text-slate-800 dark:text-slate-200">{getHolderName(transferringKey) || 'Unassigned'}</strong>
              </span>
            </div>

            <form onSubmit={handleConfirmTransfer} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Transfer To
                </label>
                <select
                  value={transferTargetUserId}
                  onChange={(e) => setTransferTargetUserId(e.target.value)}
                  className="w-full bg-white dark:bg-[#14181D] text-slate-900 dark:text-white text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-[#222A33] focus:border-blue-500 focus:outline-hidden"
                  required
                >
                  <option value="" disabled>Select member...</option>
                  {userList.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.name} ({u.subsystem || u.role})
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setTransferringKey(null)}
                  className="px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-[#8E9DAE] hover:bg-slate-100 dark:hover:bg-[#20272F] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!transferTargetUserId}
                  className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
                >
                  Confirm Transfer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
