import React, { useState, useEffect } from 'react';
import { X, Edit3, Trash2 } from 'lucide-react';
import { CATEGORIES, ITEM_STATUS } from '../data/inventory';

export default function UpdateItemModal({ isOpen, item, onClose, onUpdateItem, onDeleteItem }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [location, setLocation] = useState('');
  const [condition, setCondition] = useState('Good');
  const [status, setStatus] = useState('Available');
  const [description, setDescription] = useState('');

  useEffect(() => {
    if (item) {
      setName(item.name || '');
      setCategory(item.category || 'Tools');
      setQuantity(item.quantity || 1);
      setLocation(item.location || 'Tool Room');
      setCondition(item.condition || 'Good');
      setStatus(item.status || 'Available');
      setDescription(item.description || '');
    }
  }, [item]);

  if (!isOpen || !item) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdateItem({
      ...item,
      name,
      category,
      quantity: parseInt(String(quantity), 10) || 1,
      availableQuantity: Math.min(item.availableQuantity ?? quantity, parseInt(String(quantity), 10)),
      location,
      condition,
      status,
      description,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-2xs z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in">
      <div className="w-full max-w-lg bg-white dark:bg-[#181E24] rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 pb-safe space-y-4 max-h-[88dvh] overflow-y-auto border border-slate-200 dark:border-[#222A33] shadow-2xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#222A33]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-[#172332] text-blue-600 dark:text-[#60A5FA] flex items-center justify-center">
              <Edit3 className="w-4 h-4" />
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">Update Item: {item.name}</h2>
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
            <label className="block font-bold text-slate-900 dark:text-white mb-1">Item Title</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-blue-500"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
              >
                <option value={ITEM_STATUS.AVAILABLE}>Available</option>
                <option value={ITEM_STATUS.ISSUED}>Issued</option>
                <option value={ITEM_STATUS.MAINTENANCE}>Maintenance</option>
                <option value={ITEM_STATUS.DAMAGED}>Damaged</option>
              </select>
            </div>
            <div>
              <label className="block font-bold text-slate-900 dark:text-white mb-1">Total Stock</label>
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
                <option value="Good">Good</option>
                <option value="New">Brand New</option>
                <option value="Fair">Fair</option>
                <option value="Needs Service">Needs Service</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-bold text-slate-900 dark:text-white mb-1">Technical Notes</label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden resize-none"
            />
          </div>

          <div className="flex gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => {
                if (window.confirm('Are you sure you want to remove this item from the register?')) {
                  onDeleteItem(item.id);
                  onClose();
                }
              }}
              className="p-3 text-rose-600 dark:text-[#EF4444] bg-rose-50 dark:bg-[#2D191D] hover:bg-rose-100 dark:hover:bg-[#3D2227] rounded-xl font-bold flex items-center justify-center transition-colors cursor-pointer border border-transparent dark:border-[#3D2227]"
              title="Delete item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
            <button
              type="submit"
              className="flex-1 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-colors shadow-xs cursor-pointer"
            >
              Save Item Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
