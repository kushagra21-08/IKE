import React, { useState, useMemo } from 'react';
import { 
  Users, 
  Search, 
  Plus, 
  Package, 
  Phone, 
  UserCheck
} from 'lucide-react';
import { SUBSYSTEMS, ROLES } from '../data/users';

export default function MembersScreen({
  users,
  inventory,
  currentUser,
  onOpenEditMember,
  onReturnMemberItem,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubsystem, setSelectedSubsystem] = useState('All');
  const [selectedMember, setSelectedMember] = useState(null);

  // Filter users
  const filteredUsers = useMemo(() => {
    return users.filter((u) => {
      const matchesSearch =
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.subsystem.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesSubsystem =
        selectedSubsystem === 'All' || u.subsystem === selectedSubsystem;

      return matchesSearch && matchesSubsystem;
    });
  }, [users, searchQuery, selectedSubsystem]);

  // Calculate items held by a user
  const getHeldItems = (userName) => {
    return inventory.filter((item) =>
      item.history?.some(
        (h) => h.type === 'issued' && h.member?.toLowerCase() === userName.toLowerCase()
      ) && item.issuedQuantity > 0
    );
  };

  const getRoleBadge = (role) => {
    switch (role) {
      case ROLES.ADMIN:
        return 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800';
      case ROLES.FINANCE:
        return 'bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800';
      case ROLES.INVENTORY:
        return 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      case ROLES.LEADS:
        return 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      case ROLES.TEAM_LEAD:
        return 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800';
      default:
        return 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700';
    }
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 sm:px-8 py-4 sm:py-5 pt-safe pb-32 md:pb-10 dark:bg-[#111519] transition-colors">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Team Members</h1>
          <p className="text-xs text-slate-500 dark:text-[#8E9DAE] font-medium mt-0.5">
            Inspired Katers Electric Roster ({users.length} members)
          </p>
        </div>
      </div>

      {/* Active Session Banner */}
      <div className="bg-white dark:bg-[#181E24] border border-slate-200/90 dark:border-[#222A33] rounded-2xl p-4 mb-5 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-600 text-white font-black text-xs flex items-center justify-center">
            {currentUser?.initials || 'IK'}
          </div>
          <div>
            <div className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
              Current Session: <span className="text-blue-600 dark:text-[#60A5FA]">{currentUser?.name}</span>
            </div>
            <div className="text-[11px] text-slate-500 dark:text-[#8E9DAE]">
              Role: <strong className="text-slate-700 dark:text-white">{currentUser?.role}</strong> ({currentUser?.subsystem})
            </div>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 dark:bg-[#142820] text-emerald-700 dark:text-[#22C55E] border border-emerald-200/70 dark:border-[#1E3B2C] rounded-full text-[11px] font-bold">
          Active Session
        </span>
      </div>

      {/* Search Bar */}
      <div className="relative mb-3.5">
        <Search className="w-4 h-4 text-slate-400 dark:text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search member, subsystem, or role..."
          className="w-full bg-white dark:bg-[#181E24] hover:bg-slate-50 dark:hover:bg-[#1B2127] focus:bg-white dark:focus:bg-[#181E24] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#64748B] text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-xl border border-slate-200/90 dark:border-[#222A33] focus:border-blue-500 focus:outline-hidden transition-all"
        />
      </div>

      {/* Subsystem Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none select-none">
        {['All', ...SUBSYSTEMS].map((sub) => {
          const isSelected = selectedSubsystem === sub;
          return (
            <button
              key={sub}
              onClick={() => setSelectedSubsystem(sub)}
              className={`text-xs px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all font-medium cursor-pointer ${
                isSelected
                  ? 'bg-blue-600 text-white shadow-xs font-semibold'
                  : 'bg-white dark:bg-[#181E24] hover:bg-slate-100 dark:hover:bg-[#20272F] text-slate-600 dark:text-[#CBD5E1] border border-slate-200/80 dark:border-[#222A33]'
              }`}
            >
              {sub}
            </button>
          );
        })}
      </div>

      {/* Members Cards: Multi-column grid on Laptop/Desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
        {filteredUsers.map((user) => {
          const heldItems = getHeldItems(user.name);
          const isHolding = heldItems.length > 0;

          return (
            <div
              key={user.id}
              onClick={() => setSelectedMember(selectedMember?.id === user.id ? null : user)}
              className="bg-white dark:bg-[#181E24] rounded-2xl p-4 border border-slate-200/90 dark:border-[#222A33] hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-xs transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Avatar */}
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 dark:from-slate-700 dark:to-slate-800 text-white font-black text-sm flex items-center justify-center shrink-0 shadow-2xs">
                      {user.initials}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">{user.name}</h3>
                        {user.id === currentUser?.id && (
                          <span className="text-[9px] bg-blue-100 dark:bg-[#172332] text-blue-700 dark:text-[#60A5FA] font-bold px-1.5 py-0.2 rounded-sm">
                            YOU
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 dark:text-[#8E9DAE] font-medium truncate mt-0.5">
                        {user.subsystem} • {user.year || 'Member'}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getRoleBadge(
                        user.role
                      )}`}
                    >
                      {user.role}
                    </span>
                  </div>
                </div>

                {/* Items holding pill */}
                {isHolding && (
                  <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-[#222A33] flex items-center justify-between text-xs bg-blue-50/60 dark:bg-[#172332] -mx-4 -mb-4 p-3 rounded-b-2xl border-t border-blue-100 dark:border-[#222A33]">
                    <div className="flex items-center gap-1.5 text-blue-700 dark:text-[#60A5FA] font-semibold text-[11px] truncate">
                      <Package className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">Holding: {heldItems.map((i) => i.name).join(', ')}</span>
                    </div>
                    <span className="text-[10px] text-blue-600 dark:text-[#60A5FA] font-bold shrink-0 ml-2">Active Loan</span>
                  </div>
                )}
              </div>

              {/* Expanded details when tapped */}
              {selectedMember?.id === user.id && (
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="mt-3 pt-3 border-t border-slate-100 dark:border-[#222A33] text-xs text-slate-600 dark:text-[#CBD5E1] space-y-2 animate-in fade-in"
                >
                  <div className="flex items-center gap-2 text-slate-500 dark:text-[#8E9DAE]">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{user.phone}</span>
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={() => onOpenEditMember(user)}
                      className="w-full py-1.5 bg-blue-50 dark:bg-[#172332] hover:bg-blue-100 dark:hover:bg-[#1d2d3e] text-blue-700 dark:text-[#60A5FA] rounded-lg font-bold text-[11px] transition-colors cursor-pointer text-center"
                    >
                      View &amp; Edit Member Details
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
