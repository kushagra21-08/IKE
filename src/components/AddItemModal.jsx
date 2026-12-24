import React, { useState } from 'react';
import { Plus, X, Package, Wrench, Cpu } from 'lucide-react';
import { CATEGORIES } from '../data/inventory';

export default function AddItemModal({ isOpen, onClose, onAddItem }) {
  const [name, setName] = useState('');
  const [department, setDepartment] = useState('Mechanical');
  const [category, setCategory] = useState('Tools');
  const [quantity, setQuantity] = useState(1);
  const [location, setLocation] = useState('Tool Room');
  const [condition, setCondition] = useState('Good');
  const [purchaseDate, setPurchaseDate] = useState('12 Jun 2024');
  const [description, setDescription] = useState('');
  const [serialNumber, setSerialNumber] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    onAddItem({
      name: name.trim(),
      department,
      category,
      quantity: parseInt(String(quantity), 10) || 1,
      availableQuantity: parseInt(String(quantity), 10) || 1,
      issuedQuantity: 0,
      location: location || 'Tool Room',
      condition,
      purchaseDate,
      description,
      serialNumber: serialNumber || `FS-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Available',
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-2xs z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in">
      <div className="w-full max-w-lg bg-white dark:bg-[#181E24] rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 pb-safe space-y-4 max-h-[88dvh] overflow-y-auto border border-slate-200 dark:border-[#222A33] shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#222A33]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-[#172332] text-blue-600 dark:text-[#60A5FA] flex items-center justify-center">
              <Package className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Register Inventory Item</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#20272F] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">Item Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Cordless Dremel Tool or Multimeter"
              className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-blue-500"
            />
          </div>

          {/* Department Selection: Mechanical vs Electrical */}
          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1.5">
              Assigned Department
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setDepartment('Mechanical')}
                className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  department === 'Mechanical'
                    ? 'bg-blue-50 dark:bg-[#172332] border-blue-500 text-blue-700 dark:text-[#60A5FA] shadow-2xs'
                    : 'bg-slate-50 dark:bg-[#14181D] border-slate-200 dark:border-[#222A33] text-slate-600 dark:text-[#8E9DAE]'
                }`}
              >
                <Wrench className="w-4 h-4" />
                <span>Mechanical (Mech)</span>
              </button>

              <button
                type="button"
                onClick={() => setDepartment('Electrical')}
                className={`p-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  department === 'Electrical'
                    ? 'bg-amber-50 dark:bg-[#2A2214] border-amber-500 text-amber-700 dark:text-[#FBBF24] shadow-2xs'
                    : 'bg-slate-50 dark:bg-[#14181D] border-slate-200 dark:border-[#222A33] text-slate-600 dark:text-[#8E9DAE]'
                }`}
              >
                <Cpu className="w-4 h-4" />
                <span>Electrical (Elec)</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
              >
                {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Quantity</label>
              <input
                type="number"
                min="1"
                required
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Storage Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Tool Room, Bay 1"
                className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Condition</label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
              >
                <option value="New">Brand New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
                <option value="Needs Service">Needs Service</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">Specification / Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Details on torque range, drive size, or battery model..."
              className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-colors shadow-xs mt-2 cursor-pointer active:scale-95"
          >
            Add to Club Inventory
          </button>
        </form>
      </div>
    </div>
  );
}
