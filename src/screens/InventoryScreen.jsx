import React, { useState, useMemo } from 'react';
import { 
  Search, 
  MoreHorizontal, 
  Plus, 
  AlertCircle, 
  Wrench, 
  Cpu, 
  Layers 
} from 'lucide-react';
import ItemImage from '../components/ItemImage';
import { CATEGORIES, ITEM_STATUS } from '../data/inventory';

export default function InventoryScreen({
  inventory,
  selectedCategory,
  onSelectCategory,
  statusFilter,
  onSelectStatusFilter,
  onSelectItem,
  onOpenAddItem,
  onQuickIssue,
  onQuickReturn,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeMenuId, setActiveMenuId] = useState(null);
  const [selectedDepartment, setSelectedDepartment] = useState('All'); // 'All' | 'Mechanical' | 'Electrical'

  // Department counts
  const mechCount = useMemo(
    () => inventory.filter((i) => i.department === 'Mechanical').length,
    [inventory]
  );
  const elecCount = useMemo(
    () => inventory.filter((i) => i.department === 'Electrical').length,
    [inventory]
  );

  const filteredItems = useMemo(() => {
    return inventory.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.serialNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesDept =
        selectedDepartment === 'All' ||
        item.department === selectedDepartment;

      const matchesCategory =
        !selectedCategory || selectedCategory === 'All' || item.category === selectedCategory;

      const matchesStatus =
        !statusFilter || statusFilter === 'All' || item.status === statusFilter;

      return matchesSearch && matchesDept && matchesCategory && matchesStatus;
    });
  }, [inventory, searchQuery, selectedDepartment, selectedCategory, statusFilter]);

  const getStatusBadge = (status) => {
    switch (status) {
      case ITEM_STATUS.AVAILABLE:
        return (
          <span className="text-[11px] font-semibold text-emerald-700 dark:text-[#22C55E] bg-emerald-50 dark:bg-[#142820] px-2.5 py-0.5 rounded-full border border-emerald-100 dark:border-transparent">
            Available
          </span>
        );
      case ITEM_STATUS.ISSUED:
        return (
          <span className="text-[11px] font-semibold text-blue-700 dark:text-[#60A5FA] bg-blue-50 dark:bg-[#172332] px-2.5 py-0.5 rounded-full border border-blue-100 dark:border-transparent">
            Issued
          </span>
        );
      case ITEM_STATUS.MAINTENANCE:
        return (
          <span className="text-[11px] font-semibold text-amber-700 dark:text-[#FBBF24] bg-amber-50 dark:bg-[#2A2214] px-2.5 py-0.5 rounded-full border border-amber-100 dark:border-transparent">
            Maintenance
          </span>
        );
      case ITEM_STATUS.DAMAGED:
        return (
          <span className="text-[11px] font-semibold text-rose-700 dark:text-[#EF4444] bg-rose-50 dark:bg-[#2D191D] px-2.5 py-0.5 rounded-full border border-rose-100 dark:border-transparent">
            Damaged
          </span>
        );
      default:
        return (
          <span className="text-[11px] font-semibold text-slate-600 dark:text-[#8E9DAE] bg-slate-100 dark:bg-[#1E252D] px-2.5 py-0.5 rounded-full">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 sm:px-8 py-4 sm:py-5 pt-safe pb-32 md:pb-10 dark:bg-[#111519] transition-colors">
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Inventory</h1>
          <p className="text-xs text-slate-500 dark:text-[#8E9DAE] font-medium mt-0.5">
            Workshop tools &amp; equipment separated by engineering department
          </p>
        </div>

        {/* Desktop Add Button */}
        <button
          onClick={onOpenAddItem}
          className="hidden sm:flex items-center gap-2 py-2 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Add New Item</span>
        </button>
      </div>

      {/* Dedicated Department Tabs (Mechanical & Electrical Separation) - Mobile-responsive, zero overflow */}
      <div className="w-full bg-slate-100 dark:bg-[#181E24] p-1 rounded-2xl border border-slate-200/80 dark:border-[#222A33] flex items-center gap-1 my-3 select-none overflow-x-auto no-scrollbar">
        <button
          onClick={() => setSelectedDepartment('All')}
          className={`flex-1 min-w-0 py-2 px-1.5 sm:px-3 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer ${
            selectedDepartment === 'All'
              ? 'bg-white dark:bg-[#222B35] text-slate-900 dark:text-white shadow-2xs'
              : 'text-slate-600 dark:text-[#8E9DAE] hover:text-slate-900 dark:hover:text-white'
          }`}
          title="All Departments"
        >
          <Layers className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            <span className="sm:hidden">All</span>
            <span className="hidden sm:inline">All Departments</span>
          </span>
          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-200 dark:bg-[#2A333D] font-mono shrink-0">
            {inventory.length}
          </span>
        </button>

        <button
          onClick={() => setSelectedDepartment('Mechanical')}
          className={`flex-1 min-w-0 py-2 px-1.5 sm:px-3 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer ${
            selectedDepartment === 'Mechanical'
              ? 'bg-blue-600 text-white shadow-xs'
              : 'text-slate-600 dark:text-[#8E9DAE] hover:text-blue-600 dark:hover:text-[#60A5FA]'
          }`}
          title="Mechanical Department"
        >
          <Wrench className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            <span className="sm:hidden">Mech</span>
            <span className="hidden sm:inline">Mechanical (Mech)</span>
          </span>
          <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono shrink-0 ${
            selectedDepartment === 'Mechanical' ? 'bg-blue-700 text-white' : 'bg-slate-200 dark:bg-[#2A333D]'
          }`}>
            {mechCount}
          </span>
        </button>

        <button
          onClick={() => setSelectedDepartment('Electrical')}
          className={`flex-1 min-w-0 py-2 px-1.5 sm:px-3 rounded-xl text-[11px] sm:text-xs font-bold transition-all flex items-center justify-center gap-1 sm:gap-1.5 cursor-pointer ${
            selectedDepartment === 'Electrical'
              ? 'bg-amber-500 text-slate-950 font-black shadow-xs'
              : 'text-slate-600 dark:text-[#8E9DAE] hover:text-amber-500'
          }`}
          title="Electrical Department"
        >
          <Cpu className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">
            <span className="sm:hidden">Elec</span>
            <span className="hidden sm:inline">Electrical (Elec)</span>
          </span>
          <span className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono shrink-0 ${
            selectedDepartment === 'Electrical' ? 'bg-amber-600 text-white' : 'bg-slate-200 dark:bg-[#2A333D]'
          }`}>
            {elecCount}
          </span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-3.5">
        <Search className="w-4 h-4 text-slate-400 dark:text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={`Search ${selectedDepartment !== 'All' ? selectedDepartment.toLowerCase() + ' ' : ''}items, tools, serial numbers...`}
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

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-4 scrollbar-none select-none">
        {CATEGORIES.map((cat) => {
          const isSelected = (!selectedCategory && cat === 'All') || selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => {
                onSelectCategory(cat === 'All' ? null : cat);
              }}
              className={`text-xs px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all font-medium cursor-pointer ${
                isSelected
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'bg-white dark:bg-[#181E24] hover:bg-slate-100 dark:hover:bg-[#1E252D] text-slate-600 dark:text-[#8E9DAE] border border-slate-200/80 dark:border-[#222A33]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Status Filter Indicator if active */}
      {statusFilter && statusFilter !== 'All' && (
        <div className="flex items-center justify-between bg-blue-50/70 dark:bg-[#172332] border border-blue-200/60 dark:border-[#222A33] rounded-xl px-3 py-1.5 mb-4 text-xs text-blue-700 dark:text-[#60A5FA]">
          <span>Filtering by status: <strong>{statusFilter}</strong></span>
          <button
            onClick={() => onSelectStatusFilter(null)}
            className="text-[11px] underline font-semibold cursor-pointer"
          >
            Clear status filter
          </button>
        </div>
      )}

      {/* Items List */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectItem(item)}
            className="bg-white dark:bg-[#181E24] rounded-2xl p-3.5 border border-slate-200/80 dark:border-[#222A33] hover:border-blue-400 dark:hover:border-blue-500 transition-all cursor-pointer flex items-center justify-between relative group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              {/* Product Thumbnail */}
              <div className="w-14 h-14 rounded-xl bg-slate-50 dark:bg-[#14181D] border border-slate-100 dark:border-[#20272F] p-1 shrink-0 flex items-center justify-center">
                <ItemImage type={item.imageType} name={item.name} className="w-12 h-12" />
              </div>

              {/* Title & Details */}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white truncate">{item.name}</h3>
                </div>

                <div className="flex items-center gap-1.5 mt-0.5">
                  {/* Department Pill */}
                  {item.department === 'Electrical' ? (
                    <span className="inline-flex items-center gap-0.5 text-[9px] font-black tracking-wider uppercase px-1.5 py-0.2 rounded bg-amber-100 dark:bg-[#2E2413] text-amber-800 dark:text-[#FBBF24]">
                      <Cpu className="w-2.5 h-2.5" />
                      <span>Elec</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-0.5 text-[9px] font-black tracking-wider uppercase px-1.5 py-0.2 rounded bg-blue-100 dark:bg-[#192738] text-blue-800 dark:text-[#60A5FA]">
                      <Wrench className="w-2.5 h-2.5" />
                      <span>Mech</span>
                    </span>
                  )}
                  <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE] font-medium truncate">
                    {item.category}
                  </p>
                </div>

                <p className="text-[11px] text-slate-700 dark:text-[#CBD5E1] font-semibold mt-0.5">
                  Qty: {item.quantity}{' '}
                  {item.availableQuantity !== undefined && item.availableQuantity !== item.quantity && (
                    <span className="text-slate-400 dark:text-[#64748B] font-normal">
                      ({item.availableQuantity} avail)
                    </span>
                  )}
                </p>
              </div>
            </div>

            {/* Right side: Status badge & More Menu */}
            <div className="flex items-center gap-2 shrink-0">
              {getStatusBadge(item.status)}

              <div className="relative">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveMenuId(activeMenuId === item.id ? null : item.id);
                  }}
                  className="p-1.5 rounded-lg text-slate-400 dark:text-[#64748B] hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#20272F] transition-colors"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </button>

                {/* Dropdown Menu */}
                {activeMenuId === item.id && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute right-0 top-8 w-44 bg-white dark:bg-[#1E252D] rounded-xl shadow-xl border border-slate-200 dark:border-[#26303B] py-1.5 z-30 animate-in fade-in zoom-in-95 text-xs text-slate-700 dark:text-[#CBD5E1] font-medium"
                  >
                    <button
                      onClick={() => {
                        setActiveMenuId(null);
                        onSelectItem(item);
                      }}
                      className="w-full text-left px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-[#252E38] transition-colors cursor-pointer"
                    >
                      View Details
                    </button>
                    {item.availableQuantity > 0 && (
                      <button
                        onClick={() => {
                          setActiveMenuId(null);
                          onQuickIssue(item);
                        }}
                        className="w-full text-left px-3.5 py-2 text-blue-600 dark:text-[#60A5FA] hover:bg-blue-50 dark:hover:bg-[#172332] transition-colors cursor-pointer"
                      >
                        Issue Item
                      </button>
                    )}
                    {item.issuedQuantity > 0 && (
                      <button
                        onClick={() => {
                          setActiveMenuId(null);
                          onQuickReturn(item);
                        }}
                        className="w-full text-left px-3.5 py-2 text-emerald-600 dark:text-[#22C55E] hover:bg-emerald-50 dark:hover:bg-[#142820] transition-colors cursor-pointer"
                      >
                        Return Item
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {filteredItems.length === 0 && (
          <div className="col-span-full text-center py-12 px-4 bg-white dark:bg-[#181E24] rounded-2xl border border-dashed border-slate-300 dark:border-[#222A33]">
            <AlertCircle className="w-8 h-8 text-slate-400 dark:text-[#64748B] mx-auto mb-2" />
            <h4 className="text-sm font-bold text-slate-800 dark:text-white">No items found</h4>
            <p className="text-xs text-slate-500 dark:text-[#8E9DAE] mt-1 max-w-xs mx-auto">
              No equipment found in {selectedDepartment !== 'All' ? `${selectedDepartment} department` : 'inventory'}.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedDepartment('All');
                onSelectCategory(null);
                onSelectStatusFilter(null);
              }}
              className="mt-3 text-xs font-semibold text-blue-600 dark:text-[#3B82F6] hover:underline cursor-pointer"
            >
              Reset department and filters
            </button>
          </div>
        )}
      </div>

      {/* Floating Action Button (FAB) on mobile */}
      <div className="sm:hidden fixed bottom-20 right-5 z-20">
        <button
          onClick={onOpenAddItem}
          className="w-13 h-13 rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center cursor-pointer group"
          title="Add New Item"
        >
          <Plus className="w-6 h-6 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
}
