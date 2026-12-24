import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Plus, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  FileText, 
  AlertCircle
} from 'lucide-react';
import { REQUEST_STATUS, REQUEST_TYPES } from '../data/requests';

export default function RequestsScreen({
  requests,
  currentUser,
  onBack,
  onApproveRequest,
  onRejectRequest,
  onCreateRequest,
}) {
  const [filter, setFilter] = useState('All');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedReq, setSelectedReq] = useState(null);

  // Form states
  const [title, setTitle] = useState('');
  const [type, setType] = useState(REQUEST_TYPES.PURCHASE);
  const [subsystem, setSubsystem] = useState(currentUser?.subsystem || 'Powertrain');
  const [amount, setAmount] = useState('');
  const [urgency, setUrgency] = useState('Medium');
  const [justification, setJustification] = useState('');
  const [vendor, setVendor] = useState('');

  const canApprove =
    currentUser?.role === 'Finance' ||
    currentUser?.role === 'Admin' ||
    currentUser?.role === 'Team Lead' ||
    currentUser?.role?.includes('Lead') ||
    (typeof currentUser?.clearance_level === 'number' && currentUser.clearance_level >= 2);

  const filteredRequests = requests.filter((r) => {
    if (filter === 'All') return true;
    return r.status === filter;
  });

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    onCreateRequest({
      title,
      type,
      subsystem,
      amount: parseFloat(amount) || 0,
      urgency,
      justification,
      vendor: vendor || 'Direct Purchase',
      requestedBy: currentUser?.name || 'Ananya Rao',
    });

    setShowCreateModal(false);
    setTitle('');
    setAmount('');
    setJustification('');
  };

  return (
    <div className="flex-1 flex flex-col bg-white dark:bg-[#111519] overflow-hidden transition-colors">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-3.5 sm:px-8 py-3.5 pt-safe border-b border-slate-100 dark:border-[#222A33] gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {onBack && (
            <button
              onClick={onBack}
              className="p-1.5 -ml-1.5 rounded-full text-slate-700 dark:text-white hover:bg-slate-100 dark:hover:bg-[#181E24] transition-colors md:hidden cursor-pointer shrink-0"
              title="Back"
            >
              <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
            </button>
          )}
          <div className="min-w-0">
            <h1 className="text-sm sm:text-lg font-bold text-slate-900 dark:text-white truncate">Purchase Requests</h1>
            <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE] hidden sm:block">Authorize parts acquisition and sub-team allocations</p>
          </div>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-1.5 py-1.5 sm:py-2 px-3 sm:px-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>New Requisition</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 px-4 sm:px-8 py-3 border-b border-slate-100 dark:border-[#222A33] overflow-x-auto select-none bg-slate-50/50 dark:bg-[#14181D]">
        {['All', REQUEST_STATUS.PENDING, REQUEST_STATUS.APPROVED, REQUEST_STATUS.REJECTED].map((st) => (
          <button
            key={st}
            onClick={() => setFilter(st)}
            className={`text-xs px-3.5 py-1.5 rounded-full font-semibold transition-colors cursor-pointer ${
              filter === st
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-white dark:bg-[#181E24] text-slate-600 dark:text-[#CBD5E1] border border-slate-200 dark:border-[#222A33] hover:bg-slate-100 dark:hover:bg-[#20272F]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Requests List: Grid on Laptop/Desktop */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 sm:px-8 py-5 pb-32 md:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredRequests.map((req) => {
            const isPending = req.status === REQUEST_STATUS.PENDING;
            const isApproved = req.status === REQUEST_STATUS.APPROVED;

            return (
              <div
                key={req.id}
                onClick={() => setSelectedReq(selectedReq?.id === req.id ? null : req)}
                className="bg-white dark:bg-[#181E24] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#222A33] hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-xs transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#14181D] text-slate-700 dark:text-[#CBD5E1] border border-transparent dark:border-[#222A33]">
                          {req.type}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400 dark:text-[#8E9DAE]">
                          {req.subsystem}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white mt-1.5">{req.title}</h3>
                      <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE] font-medium mt-0.5">
                        Requested by <strong className="text-slate-700 dark:text-white">{req.requestedBy}</strong> • {req.date}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-sm sm:text-base font-black font-mono text-slate-900 dark:text-white block">
                        ₹{req.amount.toLocaleString('en-IN')}
                      </span>
                      <span
                        className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 border ${
                          isApproved
                            ? 'bg-emerald-50 dark:bg-[#142820] text-emerald-700 dark:text-[#22C55E] border-emerald-200 dark:border-transparent'
                            : isPending
                            ? 'bg-amber-50 dark:bg-[#2A2214] text-amber-700 dark:text-[#FBBF24] border-amber-200 dark:border-transparent'
                            : 'bg-rose-50 dark:bg-[#2D191D] text-rose-700 dark:text-[#EF4444] border-rose-200 dark:border-transparent'
                        }`}
                      >
                        {req.status}
                      </span>
                    </div>
                  </div>

                  {/* Justification details */}
                  <p className="text-xs text-slate-600 dark:text-[#CBD5E1] mt-3 bg-slate-50 dark:bg-[#14181D] p-3 rounded-xl border border-slate-100 dark:border-[#222A33] leading-relaxed">
                    {req.justification}
                  </p>
                </div>

                {/* Approvals Actions if user has permission & request is pending */}
                {isPending && canApprove && (
                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2.5 mt-4 pt-3 border-t border-slate-100 dark:border-[#222A33]"
                  >
                    <button
                      onClick={() => onApproveRequest(req.id)}
                      className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Approve Requisition
                    </button>
                    <button
                      onClick={() => onRejectRequest(req.id)}
                      className="py-2 px-4 bg-rose-50 dark:bg-[#2D191D] hover:bg-rose-100 dark:hover:bg-[#3D2227] text-rose-700 dark:text-[#EF4444] font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer border border-transparent dark:border-[#3D2227]"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Reject
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {filteredRequests.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-400 dark:text-[#64748B] text-xs">
              No requests matching filter "{filter}".
            </div>
          )}
        </div>
      </div>

      {/* Create Request Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-2xs z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in">
          <div className="w-full max-w-lg bg-white dark:bg-[#181E24] rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 pb-safe space-y-4 max-h-[88dvh] overflow-y-auto border border-slate-200 dark:border-[#222A33] shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#222A33]">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">New Purchase / Budget Request</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-900 dark:text-white mb-1">Item / Expense Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Toray Carbon Fiber Fabric (5m)"
                  className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-900 dark:text-white mb-1">Type</label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
                  >
                    <option value={REQUEST_TYPES.PURCHASE}>Purchase</option>
                    <option value={REQUEST_TYPES.BUDGET}>Budget</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-900 dark:text-white mb-1">Estimated Cost (₹)</label>
                  <input
                    type="number"
                    required
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="5000"
                    className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-900 dark:text-white mb-1">Subsystem</label>
                <select
                  value={subsystem}
                  onChange={(e) => setSubsystem(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
                >
                  <option value="Chassis">Chassis</option>
                  <option value="Powertrain">Powertrain</option>
                  <option value="Aerodynamics">Aerodynamics</option>
                  <option value="Electronics & Telemetry">Electronics &amp; Telemetry</option>
                  <option value="Suspension & Steering">Suspension &amp; Steering</option>
                  <option value="Brakes">Brakes</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-900 dark:text-white mb-1">Engineering Justification</label>
                <textarea
                  required
                  rows={3}
                  value={justification}
                  onChange={(e) => setJustification(e.target.value)}
                  placeholder="Reason or justification for this requisition..."
                  className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-colors shadow-xs cursor-pointer"
              >
                Submit Requisition for Finance Approval
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
