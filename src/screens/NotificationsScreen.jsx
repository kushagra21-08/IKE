import React, { useState, useMemo } from 'react';
import { 
  Bell, 
  Star, 
  CheckCircle, 
  CheckCircle2, 
  Trash2, 
  Plus, 
  X, 
  Clock, 
  Search
} from 'lucide-react';

export default function NotificationsScreen({
  notifications,
  onToggleImportant,
  onToggleRead,
  onMarkAllRead,
  onDeleteNotification,
  onAddNotification,
  showToast,
  currentUser,
}) {
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'important' | 'unread'
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Notice form
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [category, setCategory] = useState('Electrical Safety');
  const [isImportant, setIsImportant] = useState(false);

  const filteredNotifications = useMemo(() => {
    return (notifications || []).filter((notif) => {
      const matchesSearch =
        notif.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        notif.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
        notif.category?.toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      if (filterMode === 'important') return notif.isImportant;
      if (filterMode === 'unread') return !notif.read;
      return true;
    });
  }, [notifications, searchQuery, filterMode]);

  const importantCount = (notifications || []).filter((n) => n.isImportant).length;
  const unreadCount = (notifications || []).filter((n) => !n.read).length;

  const handleCreateNotice = (e) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;

    const newNotice = {
      id: `notif-${Date.now()}`,
      title: title.trim(),
      message: message.trim(),
      category,
      type: isImportant ? 'important' : 'general',
      isImportant,
      read: false,
      date: 'Today',
      time: 'Just now',
      author: currentUser?.name || 'Chief Engineer',
    };

    onAddNotification(newNotice);
    showToast?.(
      isImportant
        ? 'Notice added and pinned to Homepage.'
        : 'Team notification broadcasted.'
    );
    setIsAddModalOpen(false);

    // Reset Form
    setTitle('');
    setMessage('');
    setIsImportant(false);
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 sm:px-8 py-4 sm:py-5 pt-safe pb-32 md:pb-10 dark:bg-[#111519] transition-colors">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-[#222A33]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2.5">
            <span>Notifications &amp; Bulletins</span>
            {unreadCount > 0 && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-[#181E24] border border-slate-200 dark:border-[#222A33] text-slate-700 dark:text-[#CBD5E1]">
                {unreadCount} unread
              </span>
            )}
          </h1>
          <p className="text-xs text-slate-500 dark:text-[#8E9DAE] font-medium mt-0.5">
            Team alerts, directives &amp; technical updates ({notifications?.length || 0} total)
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {unreadCount > 0 && (
            <button
              onClick={() => {
                onMarkAllRead();
                showToast?.('All notifications marked as read.');
              }}
              className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-[#181E24] dark:hover:bg-[#20272F] text-slate-700 dark:text-[#CBD5E1] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer border border-transparent dark:border-[#222A33]"
            >
              <CheckCircle className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              <span>Mark all read</span>
            </button>
          )}

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center gap-2 py-2 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs shadow-2xs transition-colors cursor-pointer active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>New Notice</span>
          </button>
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 my-4">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 dark:text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search bulletins and alerts..."
            className="w-full bg-white dark:bg-[#181E24] hover:bg-slate-50 dark:hover:bg-[#1E252D] focus:bg-white dark:focus:bg-[#181E24] text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-[#64748B] text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-xl border border-slate-200/90 dark:border-[#222A33] focus:border-blue-500 focus:outline-hidden transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 dark:text-[#8E9DAE] hover:text-slate-600 dark:hover:text-white cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-[#181E24] p-1 rounded-xl border border-slate-200/70 dark:border-[#222A33] self-start sm:self-auto shrink-0">
          <button
            onClick={() => setFilterMode('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filterMode === 'all'
                ? 'bg-white dark:bg-[#222B35] text-slate-900 dark:text-white shadow-2xs font-bold'
                : 'text-slate-600 dark:text-[#8E9DAE] hover:text-slate-900'
            }`}
          >
            All ({notifications?.length || 0})
          </button>
          <button
            onClick={() => setFilterMode('important')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
              filterMode === 'important'
                ? 'bg-white dark:bg-[#222B35] text-slate-900 dark:text-white shadow-2xs font-bold'
                : 'text-slate-600 dark:text-[#8E9DAE] hover:text-slate-900'
            }`}
          >
            <Star className="w-3.5 h-3.5" />
            <span>Important ({importantCount})</span>
          </button>
          <button
            onClick={() => setFilterMode('unread')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              filterMode === 'unread'
                ? 'bg-white dark:bg-[#222B35] text-slate-900 dark:text-white shadow-2xs font-bold'
                : 'text-slate-600 dark:text-[#8E9DAE] hover:text-slate-900'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.map((notif) => {
          return (
            <div
              key={notif.id}
              className={`rounded-2xl p-4 sm:p-5 border transition-all shadow-2xs flex flex-col sm:flex-row sm:items-start justify-between gap-4 ${
                notif.read
                  ? 'bg-white dark:bg-[#181E24] border-slate-200/90 dark:border-[#222A33]'
                  : 'bg-slate-50/70 dark:bg-[#141B24] border-slate-300/80 dark:border-[#253242]'
              }`}
            >
              <div className="flex items-start gap-3.5 min-w-0 flex-1">
                {/* Notification Icon */}
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                    notif.isImportant
                      ? 'bg-slate-100 dark:bg-[#202731] text-slate-700 dark:text-slate-200'
                      : notif.read
                      ? 'bg-slate-100 dark:bg-[#14181D] text-slate-400 dark:text-[#64748B]'
                      : 'bg-slate-200 dark:bg-[#1D2530] text-slate-700 dark:text-slate-200'
                  }`}
                >
                  {notif.isImportant ? (
                    <Star className="w-4 h-4 text-slate-700 dark:text-slate-300" />
                  ) : (
                    <Bell className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                  )}
                </div>

                {/* Content */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <h3
                      className={`text-sm sm:text-base font-bold leading-tight ${
                        notif.read
                          ? 'text-slate-700 dark:text-slate-300'
                          : 'text-slate-900 dark:text-white'
                      }`}
                    >
                      {notif.title}
                    </h3>

                    {notif.isImportant && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.2 rounded-md bg-slate-100 dark:bg-[#202731] text-slate-700 dark:text-slate-300 border border-slate-200/70 dark:border-[#2a3442]">
                        <Star className="w-2.5 h-2.5 text-slate-500 dark:text-slate-400" />
                        <span>Important</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-[#94A3B8] leading-relaxed mt-1">
                    {notif.message}
                  </p>

                  <div className="flex flex-wrap items-center gap-2.5 mt-3 text-[11px] text-slate-400 dark:text-[#8E9DAE]">
                    <span className="font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#14181D] text-slate-600 dark:text-[#CBD5E1] border border-slate-200/60 dark:border-[#222A33]">
                      {notif.category || 'General Notice'}
                    </span>
                    <span>•</span>
                    <span>By {notif.author || 'Operations Lead'}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {notif.date} at {notif.time}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-1.5 self-end sm:self-start shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100 dark:border-[#222A33] w-full sm:w-auto justify-end">
                {/* Toggle Important / Homepage Display */}
                <button
                  type="button"
                  onClick={() => {
                    onToggleImportant(notif.id);
                    showToast?.(
                      !notif.isImportant
                        ? 'Notice pinned to Homepage.'
                        : 'Unmarked as important.'
                    );
                  }}
                  className={`p-2 rounded-xl text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                    notif.isImportant
                      ? 'bg-slate-100 dark:bg-[#202731] text-slate-800 dark:text-white border border-slate-200 dark:border-[#2a3442]'
                      : 'text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-[#20272F]'
                  }`}
                  title={notif.isImportant ? 'Unmark Important (Remove from Homepage)' : 'Mark as Important (Show on Homepage)'}
                >
                  <Star className="w-3.5 h-3.5" />
                  <span className="text-[11px] hidden sm:inline">
                    {notif.isImportant ? 'Important' : 'Mark Imp'}
                  </span>
                </button>

                {/* Toggle Read / Unread */}
                <button
                  type="button"
                  onClick={() => onToggleRead(notif.id)}
                  className={`p-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    notif.read
                      ? 'text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#20272F]'
                      : 'text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-[#1E252D] hover:bg-slate-200'
                  }`}
                  title={notif.read ? 'Mark as Unread' : 'Mark as Read'}
                >
                  <CheckCircle2 className="w-4 h-4" />
                </button>

                {/* Delete */}
                <button
                  type="button"
                  onClick={() => {
                    onDeleteNotification(notif.id);
                    showToast?.('Notification removed.');
                  }}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-[#2D191D] transition-colors cursor-pointer"
                  title="Delete Notification"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}

        {filteredNotifications.length === 0 && (
          <div className="text-center py-12 px-4 bg-white dark:bg-[#181E24] rounded-2xl border border-dashed border-slate-300 dark:border-[#222A33]">
            <Bell className="w-8 h-8 text-slate-400 dark:text-[#64748B] mx-auto mb-2" />
            <h4 className="text-sm font-bold text-slate-800 dark:text-white">No notifications found</h4>
            <p className="text-xs text-slate-500 dark:text-[#8E9DAE] mt-1 max-w-xs mx-auto">
              There are no notices matching your filter.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setFilterMode('all');
              }}
              className="mt-3 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Broadcast Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-2xs z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in">
          <div className="w-full max-w-lg bg-white dark:bg-[#181E24] rounded-t-3xl sm:rounded-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-[#222A33] shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#222A33]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-[#172332] text-slate-700 dark:text-slate-300 flex items-center justify-center">
                  <Bell className="w-4 h-4" />
                </div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Broadcast Team Notice</h2>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#20272F] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateNotice} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-900 dark:text-white mb-1">Notice Headline</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Dynamometer Calibration Schedule"
                  className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-900 dark:text-white mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
                >
                  <option value="Electrical Safety">Electrical Safety</option>
                  <option value="Mechanical Fabrication">Mechanical Fabrication</option>
                  <option value="Technical Regulations">Technical Regulations</option>
                  <option value="Workshop Operations">Workshop Operations</option>
                  <option value="Finance & Budget">Finance &amp; Budget</option>
                  <option value="Key Management">Key Management</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-900 dark:text-white mb-1">Detailed Message</label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Explain instructions, deadlines, or workshop safety precautions..."
                  className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden resize-none"
                />
              </div>

              {/* Mark as Important Checkbox */}
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <Star className="w-4 h-4 text-slate-500 dark:text-slate-400" />
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block text-xs">
                      Mark as Important
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-[#8E9DAE]">
                      Featured in the Important Notices section on the Homepage
                    </span>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={isImportant}
                  onChange={(e) => setIsImportant(e.target.checked)}
                  className="w-4 h-4 rounded text-slate-900 dark:text-white cursor-pointer"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold rounded-xl text-xs transition-colors shadow-xs mt-2 cursor-pointer active:scale-95"
              >
                Publish Notice
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
