import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, FolderClosed, Users, Landmark, MoreHorizontal } from 'lucide-react';

/**
 * @param {any} [props]
 */
export default function BottomNav(props) {
  const { activeTab, onTabChange, activeSubScreen } = props || {};
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;

  const tabs = [
    { id: 'home', path: '/', label: 'Home', icon: Home },
    { id: 'inventory', path: '/inventory', label: 'Inventory', icon: FolderClosed },
    { id: 'members', path: '/members', label: 'Members', icon: Users },
    { id: 'finance', path: '/finance', label: 'Finance', icon: Landmark },
    { id: 'more', path: '/more', label: 'More', icon: MoreHorizontal },
  ];

  const getIsActive = (tabId) => {
    if (tabId === 'home') {
      return currentPath === '/';
    }
    if (tabId === 'inventory') {
      return currentPath.startsWith('/inventory');
    }
    if (tabId === 'members') {
      return currentPath.startsWith('/members');
    }
    if (tabId === 'finance') {
      return currentPath.startsWith('/finance');
    }
    if (tabId === 'more') {
      return (
        currentPath.startsWith('/more') ||
        currentPath.startsWith('/settings') ||
        currentPath.startsWith('/documents') ||
        currentPath.startsWith('/leads') ||
        currentPath.startsWith('/requests') ||
        currentPath.startsWith('/notifications')
      );
    }
    return false;
  };

  const handleTabClick = (tab) => {
    if (onTabChange) {
      onTabChange(tab.id);
    }
    navigate(tab.path);
  };

  return (
    <nav 
      aria-label="Mobile Navigation" 
      className="fixed bottom-0 inset-x-0 z-40 bg-white/95 dark:bg-[#111519]/95 backdrop-blur-md border-t border-slate-200/90 dark:border-[#1E252D] px-2 pt-1.5 flex items-center justify-around select-none transition-colors md:hidden"
      style={{ paddingBottom: 'max(14px, env(safe-area-inset-bottom, 14px))' }}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = getIsActive(tab.id);
        
        return (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab)}
            className={`flex flex-col items-center justify-center min-h-[44px] min-w-[50px] gap-1 transition-all px-2 py-1 rounded-xl cursor-pointer active:scale-95 ${
              isActive 
                ? 'text-blue-600 dark:text-[#3B82F6] font-bold' 
                : 'text-slate-400 dark:text-[#64748B] hover:text-slate-600 dark:hover:text-[#8E9DAE] font-medium'
            }`}
          >
            <Icon
              className={`w-5 h-5 transition-transform ${
                isActive ? 'stroke-[2.4] scale-110' : 'stroke-[1.75]'
              }`}
            />
            <span className="text-[10px] tracking-tight">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
