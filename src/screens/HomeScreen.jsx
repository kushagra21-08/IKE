import React, { useState } from 'react';
import { 
  Package, 
  ChevronRight, 
  Wallet, 
  Repeat, 
  Camera, 
  Wrench,
  FileText, 
  TrendingUp,
  Star,
  AlertTriangle,
  CheckCircle2,
  FileCheck2,
  Clock,
  Bell
} from 'lucide-react';
import KeyManagementSystem from '../components/KeyManagementSystem';
import sublines from '../data/sublines.json';

export default function HomeScreen({
  currentUser,
  keys,
  users,
  onClaimKey,
  onTransferKey,
  onReturnKey,
  showToast,
  activities,
  clubBalance = 0,
  accounts,
  onNavigate,
  onOpenActivityLog,
  onOpenAccountBreakdown,
  notifications,
  unreadNotificationsCount,
  onOpenNotifications,
  onOpenSettings,
  onToggleImportant,
  onToggleRead,
}) {
  const notifList = notifications || [];
  const keyList = keys || [];
  const userList = users || [];
  const activityList = activities || [];
  const accountList = accounts || [];

  // All notifications marked as important
  const importantNotices = notifList.filter((n) => n.isImportant);

  // Unread notifications count
  const unreadCount =
    unreadNotificationsCount !== undefined
      ? unreadNotificationsCount
      : notifList.filter((n) => !n.isRead).length;

  // Random tagline from sublines.json on initial load
  const [subline] = useState(() => {
    if (sublines && sublines.length > 0) {
      const randomIndex = Math.floor(Math.random() * sublines.length);
      return sublines[randomIndex];
    }
    return 'Precision electric racing engineering and team workshop management.';
  });

  return (
    <div className="w-full flex-1 overflow-y-auto no-scrollbar px-4 sm:px-6 pt-safe pt-2 sm:pt-6 pb-32 md:pb-10 transition-colors animate-in fade-in duration-300">
      {/* Top Header with Greeting Banner & Inline Actions */}
      <div className="pt-2 sm:pt-1 pb-4 sm:pb-5 mb-3 sm:mb-4 flex items-center justify-between gap-3 border-b border-slate-100 dark:border-[#1E2630]/60 sm:border-none">
        <div className="min-w-0 flex-1">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            Hey {currentUser?.name?.split(' ')[0] || 'Admin'},
          </h1>
          <p className="text-slate-500 dark:text-[#8E9DAE] text-xs sm:text-sm font-medium mt-1 line-clamp-2 leading-relaxed">
            {subline}
          </p>
        </div>

        {/* User pic and bell icon inline with greeting */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 self-center">
          {/* Notifications Bell */}
          <button
            type="button"
            onClick={() => {
              if (onOpenNotifications) {
                onOpenNotifications();
              } else if (onNavigate) {
                onNavigate('notifications');
              }
            }}
            className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-slate-100 hover:bg-slate-200/80 dark:bg-[#181E24] dark:hover:bg-[#20272F] border border-slate-200/80 dark:border-[#222A33] text-slate-700 dark:text-slate-200 flex items-center justify-center transition-all cursor-pointer shadow-2xs active:scale-95"
            title="Notifications"
            aria-label="Notifications"
          >
            <Bell className="w-4.5 h-4.5 text-slate-600 dark:text-slate-300" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-red-500 text-white text-[10px] font-black rounded-full flex items-center justify-center border-2 border-white dark:border-[#111519] shadow-xs">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </button>

          {/* User Profile Avatar */}
          <button
            type="button"
            onClick={() => {
              if (onOpenSettings) {
                onOpenSettings();
              } else if (onNavigate) {
                onNavigate('settings');
              }
            }}
            className="flex items-center p-0.5 rounded-full hover:ring-2 hover:ring-emerald-500/40 dark:hover:ring-emerald-400/30 transition-all cursor-pointer group active:scale-95"
            title="Open Member Profile & Settings"
            aria-label="Profile"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-black text-xs sm:text-sm flex items-center justify-center shadow-xs border border-white dark:border-[#222A33]">
              {currentUser?.initials || currentUser?.name?.[0]?.toUpperCase() || 'IK'}
            </div>
          </button>
        </div>
      </div>

      {/* Important Team Notices (Shown strictly if any important notices exist, showing 2 most recent) */}
      {importantNotices.length > 0 && (
        <div className="mb-5 space-y-2">
          <div className="flex items-center justify-between px-0.5">
            <h2 className="text-xs font-bold text-slate-700 dark:text-slate-300">
              Important Notices
            </h2>
            <button
              onClick={() => onNavigate('notifications')}
              className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-[#8E9DAE] dark:hover:text-white flex items-center gap-0.5 cursor-pointer"
            >
              View all <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2">
            {importantNotices.slice(0, 2).map((notif) => (
              <div
                key={notif.id}
                onClick={() => onNavigate('notifications')}
                className="bg-white dark:bg-[#181E24] border border-slate-200/90 dark:border-[#222A33] rounded-2xl p-3.5 sm:p-4 shadow-2xs hover:border-slate-300 dark:hover:border-[#2f3a47] transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-[#14181D] text-slate-600 dark:text-slate-300 flex items-center justify-center shrink-0 mt-0.5">
                      <Star className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-tight">
                          {notif.title}
                        </h3>
                        <span className="text-[10px] font-medium px-2 py-0.2 rounded-md bg-slate-100 dark:bg-[#14181D] text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-[#222A33]">
                          {notif.category}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-[#8E9DAE] mt-1 leading-relaxed">
                        {notif.message}
                      </p>
                      <div className="flex items-center gap-2 mt-2 text-[10px] text-slate-400 dark:text-[#64748B]">
                        <span>{notif.author || 'Chief Engineer'}</span>
                        <span>•</span>
                        <span>{notif.date} at {notif.time}</span>
                      </div>
                    </div>
                  </div>

                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 1. Club Balance - Navigates directly to Finance page */}
      <div
        onClick={() => onNavigate('finance')}
        className="bg-white dark:bg-[#181E24] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#222A33] shadow-2xs hover:border-blue-400 dark:hover:border-blue-500 transition-all cursor-pointer mb-5 group"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-center">
          {/* Balance Total Column */}
          <div className="md:col-span-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-blue-50 dark:bg-[#172332] text-blue-600 dark:text-[#3B82F6] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Wallet className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-slate-500 dark:text-[#8E9DAE]">Club Balance</div>
                  <div className="flex items-baseline gap-2 mt-0.5">
                    <span className="text-xl sm:text-2xl lg:text-3xl font-black text-slate-900 dark:text-white truncate">
                      ₹{clubBalance.toLocaleString('en-IN')}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-bold text-emerald-600 dark:text-[#22C55E] shrink-0">
                      Active
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-400 dark:text-[#8E9DAE] mt-0.5">Operating funds &amp; treasury ledger</div>
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs font-bold text-blue-600 dark:text-[#60A5FA] md:hidden shrink-0">
                <span>Finance</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Account Breakdown List (Shown under the club balance on mobile, side-by-side on desktop) */}
          <div className="md:col-span-7 pt-3 md:pt-0 border-t md:border-t-0 md:border-l border-slate-100 dark:border-[#222A33] md:pl-6 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-[#8E9DAE]">
              <span>Account Breakdown</span>
              <span className="text-[11px] text-blue-600 dark:text-[#60A5FA] flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform font-bold">
                Finance Page <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {accountList.map((acc) => {
                const percentage = Math.round((acc.balance / (clubBalance || 1)) * 100);
                return (
                  <div key={acc.id} className="space-y-1 bg-slate-50/70 dark:bg-[#14181D]/70 p-2 sm:p-2.5 rounded-xl border border-slate-100/80 dark:border-[#20272F]">
                    <div className="flex items-center justify-between text-xs gap-1">
                      <span className="font-semibold text-slate-700 dark:text-[#CBD5E1] truncate">{acc.name}</span>
                      <span className="font-mono font-bold text-slate-900 dark:text-white shrink-0 text-xs">
                        ₹{acc.balance.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="w-full bg-slate-200/70 dark:bg-[#222A33] h-1.5 rounded-full overflow-hidden">
                      <div
                        style={{ width: `${Math.min(100, percentage)}%` }}
                        className="h-full bg-blue-600 dark:bg-[#3B82F6] rounded-full"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 2. Key Management (Shown first on mobile after Club Balance) */}
      <div className="mb-5">
        <KeyManagementSystem
          keys={keyList}
          users={userList}
          currentUser={currentUser}
          onClaimKey={onClaimKey}
          onTransferKey={onTransferKey}
          onReturnKey={onReturnKey}
          showToast={showToast}
        />
      </div>

      {/* 3. Quick Actions: Documents, Parts Request, Sponsor Leads */}
      <div className="mb-5">
        <div className="grid grid-cols-3 gap-2 sm:gap-4">
          <button
            onClick={() => onNavigate('documents')}
            className="flex items-center gap-2 sm:gap-3 p-3 bg-white dark:bg-[#181E24] hover:bg-slate-50 dark:hover:bg-[#1E252D] rounded-2xl border border-slate-200/90 dark:border-[#222A33] transition-all text-left shadow-2xs cursor-pointer min-w-0"
          >
            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-[#172332] text-blue-600 dark:text-[#60A5FA] flex items-center justify-center shrink-0">
              <FileCheck2 className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1 hidden sm:block">
              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">Documents</div>
              <div className="text-[10px] text-slate-500 dark:text-[#8E9DAE] truncate">Rulebooks &amp; CAD</div>
            </div>
            <div className="sm:hidden text-xs font-bold truncate">Docs</div>
          </button>

          <button
            onClick={() => onNavigate('requests')}
            className="flex items-center gap-2 sm:gap-3 p-3 bg-white dark:bg-[#181E24] hover:bg-slate-50 dark:hover:bg-[#1E252D] rounded-2xl border border-slate-200/90 dark:border-[#222A33] transition-all text-left shadow-2xs cursor-pointer min-w-0"
          >
            <div className="w-8 h-8 rounded-xl bg-indigo-50 dark:bg-[#1A2234] text-indigo-600 dark:text-[#60A5FA] flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1 hidden sm:block">
              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">Part Requests</div>
              <div className="text-[10px] text-slate-500 dark:text-[#8E9DAE] truncate">Purchases &amp; Budgets</div>
            </div>
            <div className="sm:hidden text-xs font-bold truncate">Parts</div>
          </button>

          <button
            onClick={() => onNavigate('leads')}
            className="flex items-center gap-2 sm:gap-3 p-3 bg-white dark:bg-[#181E24] hover:bg-slate-50 dark:hover:bg-[#1E252D] rounded-2xl border border-slate-200/90 dark:border-[#222A33] transition-all text-left shadow-2xs cursor-pointer min-w-0"
          >
            <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-[#152820] text-emerald-600 dark:text-[#22C55E] flex items-center justify-center shrink-0">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div className="min-w-0 flex-1 hidden sm:block">
              <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">Sponsors</div>
              <div className="text-[10px] text-slate-500 dark:text-[#8E9DAE] truncate">Pipeline &amp; Funding</div>
            </div>
            <div className="sm:hidden text-xs font-bold truncate">Sponsors</div>
          </button>
        </div>
      </div>

      {/* 4. Recent Activity */}
      <div className="bg-white dark:bg-[#181E24] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#222A33] shadow-2xs mb-4">
        <div className="flex items-center justify-between mb-3.5 gap-2">
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white tracking-tight truncate">Recent Activity</h2>
            <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-[#8E9DAE] truncate">Latest key claims, checkouts and team actions</p>
          </div>
          <button
            onClick={onOpenActivityLog}
            className="text-xs font-semibold text-blue-600 dark:text-[#3B82F6] hover:underline flex items-center gap-0.5 cursor-pointer shrink-0"
          >
            See all <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {activityList.slice(0, 4).map((act) => {
            let iconElement;
            if (act.type === 'key' || act.category === 'keys') {
              iconElement = (
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-amber-50 dark:bg-[#2A2315] text-amber-600 dark:text-[#FBBF24] flex items-center justify-center shrink-0">
                  <Repeat className="w-4 h-4 stroke-[2.2]" />
                </div>
              );
            } else if (act.type === 'issue' || act.type === 'return') {
              iconElement = (
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-emerald-50 dark:bg-[#152820] text-emerald-600 dark:text-[#22C55E] flex items-center justify-center shrink-0">
                  <Repeat className="w-4 h-4 stroke-[2.2]" />
                </div>
              );
            } else if (act.type === 'add' || act.icon === 'wrench') {
              iconElement = (
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-rose-50 dark:bg-[#2D191D] text-rose-500 dark:text-[#EF4444] flex items-center justify-center shrink-0">
                  <Wrench className="w-4 h-4 stroke-[2.2]" />
                </div>
              );
            } else if (act.icon === 'camera') {
              iconElement = (
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-slate-900 dark:bg-[#20272F] text-white flex items-center justify-center shrink-0">
                  <Camera className="w-4 h-4 stroke-[2.2]" />
                </div>
              );
            } else {
              iconElement = (
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-blue-50 dark:bg-[#172332] text-blue-600 dark:text-[#3B82F6] flex items-center justify-center shrink-0">
                  <Package className="w-4 h-4 stroke-[2.2]" />
                </div>
              );
            }

            return (
              <div
                key={act.id}
                onClick={onOpenActivityLog}
                className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-[#1E252D] transition-colors cursor-pointer gap-2"
              >
                <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 flex-1">
                  {iconElement}
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">{act.title}</p>
                    <p className="text-[10px] sm:text-[11px] text-slate-500 dark:text-[#8E9DAE] truncate">{act.target}</p>
                  </div>
                </div>
                <span className="text-[10px] sm:text-[11px] font-medium text-slate-400 dark:text-[#64748B] shrink-0 ml-1">
                  {act.time}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
