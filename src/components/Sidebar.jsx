import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { 
  Home, 
  FolderClosed, 
  Landmark, 
  Users, 
  FileText, 
  TrendingUp, 
  Clock, 
  Settings, 
  PlusCircle,
  ChevronRight,
  LogOut,
  FileCheck2,
  Bell
} from 'lucide-react';
import CarClubLogo from './CarClubLogo';

/**
 * @param {any} props
 */
export default function Sidebar(props) {
  const {
    activeTab,
    activeSubScreen,
    onNavigateTab,
    onNavigateSubScreen,
    pendingRequestsCount = 0,
    unreadNotificationsCount = 0,
    currentUser,
    onLogout,
    isDarkMode = false,
    onToggleDarkMode,
    onOpenAddItem,
    onOpenAddExpense,
  } = props || {};
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  const primaryNav = [
    { id: 'home', path: '/', label: 'Dashboard', icon: Home },
    { id: 'inventory', path: '/inventory', label: 'Inventory', icon: FolderClosed },
    { id: 'documents', path: '/documents', label: 'Documents', icon: FileCheck2 },
    { id: 'finance', path: '/finance', label: 'Finance', icon: Landmark },
    { id: 'members', path: '/members', label: 'Team Members', icon: Users },
  ];

  const operationsNav = [
    { 
      id: 'notifications', 
      path: '/notifications',
      label: 'Notifications', 
      icon: Bell, 
      badge: unreadNotificationsCount > 0 ? unreadNotificationsCount : null 
    },
    { 
      id: 'requests', 
      path: '/requests',
      label: 'Part Requests', 
      icon: FileText, 
      badge: pendingRequestsCount > 0 ? pendingRequestsCount : null 
    },
    { id: 'leads', path: '/leads', label: 'Sponsor Leads', icon: TrendingUp },
    { id: 'activity', path: null, label: 'Activity Log', icon: Clock },
    { id: 'settings', path: '/settings', label: 'Settings', icon: Settings },
  ];

  const isActive = (item) => {
    if (!item.path) {
      return activeSubScreen === item.id;
    }
    if (item.path === '/') {
      return currentPath === '/';
    }
    return currentPath.startsWith(item.path);
  };

  const handleNavClick = (item) => {
    if (item.id === 'activity') {
      onNavigateSubScreen?.('activity');
      return;
    }
    if (item.path) {
      navigate(item.path);
    }
  };

  return (
    <aside className="w-64 bg-white dark:bg-[#111519] border-r border-slate-200 dark:border-[#222A33] flex flex-col justify-between h-screen shrink-0 transition-colors select-none">
      {/* Top Brand Header */}
      <div>
        <div className="p-4 border-b border-slate-200/80 dark:border-[#222A33] flex items-center justify-center">
          <CarClubLogo className="h-10" showText={false} />
        </div>

        {/* Navigation Groups */}
        <div className="px-3 py-4 space-y-5 overflow-y-auto max-h-[calc(100vh-250px)] no-scrollbar">
          {/* Main Menu */}
          <div>
            <div className="px-3 mb-1.5 text-[10px] font-bold tracking-wider uppercase text-slate-400 dark:text-[#8E9DAE]">
              Workspace
            </div>
            <nav className="space-y-1">
              {primaryNav.map((item) => {
                const Icon = item.icon;
                const active = isActive(item);
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white font-bold shadow-2xs'
                        : 'text-slate-600 dark:text-[#CBD5E1] hover:bg-slate-100 dark:hover:bg-[#181E24]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${active ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                      <span>{item.label}</span>
                    </div>
                    {active && <ChevronRight className="w-3.5 h-3.5 opacity-70" />}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Operations Menu */}
          <div>
            <div className="px-3 mb-1.5 text-[10px] font-bold tracking-wider uppercase text-slate-400 dark:text-[#8E9DAE]">
              Operations &amp; Admin
            </div>
            <nav className="space-y-1">
              {operationsNav.map((item) => {
                const Icon = item.icon;
                const active = isActive(item);
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item)}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white font-bold shadow-2xs'
                        : 'text-slate-600 dark:text-[#CBD5E1] hover:bg-slate-100 dark:hover:bg-[#181E24]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${active ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge ? (
                      <span className={`text-[10px] font-bold px-1.5 py-0.2 rounded-full ${
                        active 
                          ? 'bg-white text-blue-700' 
                          : 'bg-slate-100 dark:bg-[#1E252D] text-slate-600 dark:text-[#CBD5E1]'
                      }`}>
                        {item.badge}
                      </span>
                    ) : active ? (
                      <ChevronRight className="w-3.5 h-3.5 opacity-70" />
                    ) : null}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Quick Actions Shortcuts */}
          <div className="pt-2 border-t border-slate-100 dark:border-[#222A33] px-1 space-y-2">
            <button
              onClick={onOpenAddItem}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-slate-100 dark:bg-[#181E24] text-slate-700 dark:text-[#CBD5E1] hover:bg-slate-200 dark:hover:bg-[#20272F] text-xs font-bold transition-colors cursor-pointer border border-transparent dark:border-[#222A33]"
            >
              <PlusCircle className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>+ Add Tool / Item</span>
            </button>
            <button
              onClick={onOpenAddExpense}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-slate-100 dark:bg-[#181E24] text-slate-700 dark:text-[#CBD5E1] hover:bg-slate-200 dark:hover:bg-[#20272F] text-xs font-bold transition-colors cursor-pointer border border-transparent dark:border-[#222A33]"
            >
              <PlusCircle className="w-3.5 h-3.5 text-rose-500" />
              <span>+ Record Expense</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Profile Bar */}
      <div className="p-3 border-t border-slate-200/80 dark:border-[#222A33] bg-slate-50/70 dark:bg-[#15191E]">
        {/* User Card */}
        <div className="flex items-center justify-between p-2.5 rounded-xl bg-white dark:bg-[#181E24] border border-slate-200 dark:border-[#222A33] transition-colors">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-full bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0">
              {currentUser?.initials || 'IK'}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-slate-900 dark:text-white truncate">
                {currentUser?.name || 'All-Access Admin'}
              </div>
              <div className="text-[10px] text-slate-500 dark:text-[#8E9DAE] truncate">
                {currentUser?.role || 'All-Access Lead'}
              </div>
            </div>
          </div>
          {onLogout && (
            <button
              onClick={onLogout}
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:text-[#8E9DAE] dark:hover:text-rose-400 hover:bg-slate-100 dark:hover:bg-[#1f2730] transition-colors cursor-pointer shrink-0"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
