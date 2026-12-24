import React, { useState } from 'react';
import { 
  Settings, 
  FileCheck2, 
  TrendingUp, 
  FileText, 
  Bell, 
  Clock, 
  ChevronRight, 
  Sun, 
  Moon, 
  LogOut, 
  RotateCcw, 
  FileSpreadsheet, 
  Shield, 
  Users,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import GoogleSheetsSyncModal from '../components/GoogleSheetsSyncModal';
import PWAInstallButton from '../components/PWAInstallButton';

export default function MoreScreen({
  currentUser,
  onNavigateSubScreen,
  pendingRequestsCount = 0,
  unreadNotificationsCount = 0,
  isDarkMode,
  onToggleDarkMode,
  onLogout,
  onResetData,
  showToast,
}) {
  const [isSyncModalOpen, setIsSyncModalOpen] = useState(false);

  const navigationSections = [
    {
      title: 'Operations & Management',
      items: [
        {
          id: 'settings',
          label: 'Club Settings & Balances',
          desc: 'Opening bank balances, accounts, and system configuration',
          icon: Settings,
          badge: null,
          color: 'text-slate-700 dark:text-slate-200',
          bgColor: 'bg-slate-100 dark:bg-[#1A222D]',
        },
        {
          id: 'documents',
          label: 'Document Repository',
          desc: 'CAD drawings, EV rules, bills, and engineering schematics',
          icon: FileCheck2,
          badge: null,
          color: 'text-blue-600 dark:text-[#60A5FA]',
          bgColor: 'bg-blue-50 dark:bg-[#14233A]',
        },
        {
          id: 'leads',
          label: 'Sponsor & Vendor Pipeline',
          desc: 'Track sponsorship outreach, alumni contacts, and funding',
          icon: TrendingUp,
          badge: null,
          color: 'text-emerald-600 dark:text-[#22C55E]',
          bgColor: 'bg-emerald-50 dark:bg-[#152B20]',
        },
        {
          id: 'requests',
          label: 'Part Requests & Procurement',
          desc: 'Submit parts requests, review budgets, and approve orders',
          icon: FileText,
          badge: pendingRequestsCount > 0 ? `${pendingRequestsCount} Pending` : null,
          badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
          color: 'text-amber-600 dark:text-[#FBBF24]',
          bgColor: 'bg-amber-50 dark:bg-[#2A2416]',
        },
        {
          id: 'notifications',
          label: 'Notifications & Alerts',
          desc: 'Workshop updates, high-priority notices, and assignments',
          icon: Bell,
          badge: unreadNotificationsCount > 0 ? `${unreadNotificationsCount} New` : null,
          badgeColor: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
          color: 'text-indigo-600 dark:text-[#818CF8]',
          bgColor: 'bg-indigo-50 dark:bg-[#1C2038]',
        },
        {
          id: 'activity',
          label: 'Activity & Audit Log',
          desc: 'Complete log of inventory checkouts, key transfers, and ledger entries',
          icon: Clock,
          badge: null,
          color: 'text-purple-600 dark:text-[#C084FC]',
          bgColor: 'bg-purple-50 dark:bg-[#251A33]',
        },
      ],
    },
  ];

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 sm:px-8 py-4 sm:py-5 pt-safe pb-32 md:pb-10 dark:bg-[#111519] transition-colors">
      {/* Top Header */}
      <div className="pb-4">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
          More &amp; Workspace Hub
        </h1>
        <p className="text-xs text-slate-500 dark:text-[#8E9DAE] font-medium mt-0.5">
          Access club configuration, documents, sponsor leads, and integrations
        </p>
      </div>

      {/* Member Profile Badge */}
      <div className="bg-white dark:bg-[#181E24] border border-slate-200/90 dark:border-[#222A33] rounded-2xl p-4 mb-5 shadow-2xs">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm">
              {currentUser?.initials || 'IK'}
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white truncate">
                  {currentUser?.name || 'Lead Engineer'}
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-[#142820] text-emerald-700 dark:text-[#22C55E] border border-emerald-200/80 dark:border-transparent shrink-0">
                  {currentUser?.status || 'Active'}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-[#8E9DAE] truncate mt-0.5">
                {currentUser?.email}
              </p>
              <div className="flex items-center gap-2 text-[11px] text-slate-400 dark:text-[#64748B] mt-1">
                <span>{currentUser?.subsystem}</span>
                <span>•</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">{currentUser?.role}</span>
              </div>
            </div>
          </div>

          <button
            onClick={() => onNavigateSubScreen('settings')}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#20272F] transition-colors cursor-pointer shrink-0"
            title="Edit settings"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* PWA App Install Banner */}
      <PWAInstallButton variant="card" className="mb-5" />

      {/* Special Feature Card: Google Sheets Auto-Sync */}
      <div 
        onClick={() => setIsSyncModalOpen(true)}
        className="bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-[#11261D] dark:to-[#142C28] border border-emerald-200/80 dark:border-[#1E4334] rounded-2xl p-4 mb-5 shadow-2xs hover:border-emerald-400 dark:hover:border-emerald-500 transition-all cursor-pointer group"
      >
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  Google Sheets Sponsor Auto-Sync
                </span>
                <span className="text-[10px] font-black bg-emerald-600 text-white px-2 py-0.2 rounded-full tracking-wider uppercase">
                  Connected
                </span>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-[#A7D4C2] mt-0.5 leading-snug">
                Link your Google Sheet with the app for 2-way real-time auto-updates
              </p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-emerald-600 dark:text-[#4ADE80] shrink-0 group-hover:translate-x-0.5 transition-transform" />
        </div>
      </div>

      {/* Navigation List Items */}
      {navigationSections.map((sec, idx) => (
        <div key={idx} className="mb-5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-[#64748B] px-1 mb-2">
            {sec.title}
          </div>

          <div className="bg-white dark:bg-[#181E24] border border-slate-200/90 dark:border-[#222A33] rounded-2xl divide-y divide-slate-100 dark:divide-[#20272F] shadow-2xs overflow-hidden">
            {sec.items.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigateSubScreen(item.id)}
                  className="w-full p-3.5 sm:p-4 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-[#1E252D] transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className={`w-9 h-9 rounded-xl ${item.bgColor} ${item.color} flex items-center justify-center shrink-0`}>
                      <Icon className="w-4.5 h-4.5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate">
                          {item.label}
                        </span>
                        {item.badge && (
                          <span className={`text-[10px] font-bold px-2 py-0.2 rounded-full ${item.badgeColor || 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'}`}>
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE] truncate mt-0.5">
                        {item.desc}
                      </p>
                    </div>
                  </div>

                  <ChevronRight className="w-4.5 h-4.5 text-slate-400 dark:text-[#64748B] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* System Preferences & Danger Area */}
      <div className="space-y-3">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 dark:text-[#64748B] px-1">
          Preferences &amp; Session
        </div>

        <div className="bg-white dark:bg-[#181E24] border border-slate-200/90 dark:border-[#222A33] rounded-2xl divide-y divide-slate-100 dark:divide-[#20272F] shadow-2xs overflow-hidden">
          {/* Theme Switcher */}
          <div className="p-3.5 sm:p-4 flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-[#20272F] text-slate-700 dark:text-[#CBD5E1] flex items-center justify-center">
                {isDarkMode ? <Moon className="w-4.5 h-4.5 text-amber-400" /> : <Sun className="w-4.5 h-4.5 text-amber-500" />}
              </div>
              <div>
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  Appearance Mode
                </span>
                <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE]">
                  Currently using {isDarkMode ? 'Dark' : 'Light'} theme
                </p>
              </div>
            </div>

            <button
              onClick={onToggleDarkMode}
              className="py-1.5 px-3 bg-slate-100 dark:bg-[#20272F] hover:bg-slate-200 dark:hover:bg-[#28323D] text-slate-800 dark:text-slate-200 text-xs font-bold rounded-xl transition-colors cursor-pointer"
            >
              Toggle {isDarkMode ? 'Light' : 'Dark'}
            </button>
          </div>

          {/* Reset App Data */}
          <div className="p-3.5 sm:p-4 flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-amber-50 dark:bg-[#261E16] text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <RotateCcw className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  Reset Demo Data
                </span>
                <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE]">
                  Restore stock team inventory, keys, and transactions
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                if (window.confirm('Reset all demo data back to factory defaults?')) {
                  onResetData();
                }
              }}
              className="py-1.5 px-3 bg-amber-50 dark:bg-[#261E16] hover:bg-amber-100 dark:hover:bg-[#33271C] text-amber-700 dark:text-amber-300 text-xs font-bold rounded-xl transition-colors cursor-pointer border border-amber-200/80 dark:border-amber-900/60"
            >
              Reset
            </button>
          </div>

          {/* Sign Out */}
          <div className="p-3.5 sm:p-4 flex items-center justify-between">
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-[#2B181B] text-rose-600 dark:text-rose-400 flex items-center justify-center">
                <LogOut className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                  Sign Out
                </span>
                <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE]">
                  Exit current session ({currentUser?.email})
                </p>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="py-1.5 px-3 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl transition-colors cursor-pointer shadow-2xs"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Google Sheets Sync Modal */}
      <GoogleSheetsSyncModal
        isOpen={isSyncModalOpen}
        onClose={() => setIsSyncModalOpen(false)}
        showToast={showToast}
      />
    </div>
  );
}
