import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Plus, 
  TrendingUp, 
  Building, 
  Mail, 
  Calendar, 
  DollarSign, 
  ChevronRight, 
  Award, 
  CheckCircle2,
  FileSpreadsheet
} from 'lucide-react';
import { LEAD_STAGES } from '../data/leads';
import GoogleSheetsSyncModal from '../components/GoogleSheetsSyncModal';

export default function LeadsScreen({
  leads,
  currentUser,
  onBack,
  onUpdateLeadStage,
  onCreateLead,
}) {
  const [selectedStage, setSelectedStage] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showSyncModal, setShowSyncModal] = useState(false);

  // Form states
  const [company, setCompany] = useState('');
  const [tier, setTier] = useState('Gold Sponsor');
  const [potentialValue, setPotentialValue] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [notes, setNotes] = useState('');

  const filteredLeads = leads.filter((l) => {
    if (selectedStage === 'All') return true;
    return l.stage === selectedStage;
  });

  const totalPipelineValue = leads.reduce((acc, curr) => acc + (curr.potentialValue || 0), 0);
  const securedValue = leads
    .filter((l) => l.stage === 'Won')
    .reduce((acc, curr) => acc + (curr.potentialValue || 0), 0);

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!company) return;

    onCreateLead({
      company,
      tier,
      potentialValue: parseFloat(potentialValue) || 25000,
      stage: 'Lead',
      contactPerson: contactPerson || 'Point of Contact',
      owner: currentUser?.name || 'Sneha Sharma',
      lastContact: 'Just now',
      notes,
    });

    setShowAddModal(false);
    setCompany('');
    setPotentialValue('');
    setContactPerson('');
    setNotes('');
  };

  const getStageColor = (stage) => {
    switch (stage) {
      case 'Won':
        return 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      case 'Negotiation':
      case 'Proposal':
        return 'bg-blue-100 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      case 'Meeting':
      case 'Contacted':
        return 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border-amber-200 dark:border-amber-800';
      case 'Lost':
        return 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-700';
      default:
        return 'bg-purple-100 dark:bg-purple-950/60 text-purple-800 dark:text-purple-300 border-purple-200 dark:border-purple-800';
    }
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
            <h1 className="text-sm sm:text-lg font-bold text-slate-900 dark:text-white truncate">Sponsor Pipeline</h1>
            <p className="text-[11px] text-slate-500 dark:text-[#8E9DAE] hidden sm:block">Track corporate partnerships, material donations &amp; grants</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSyncModal(true)}
            className="flex items-center gap-1.5 py-1.5 sm:py-2 px-2.5 sm:px-3 rounded-xl bg-emerald-50 dark:bg-[#142820] text-emerald-700 dark:text-[#22C55E] hover:bg-emerald-100 dark:hover:bg-[#1b362b] border border-emerald-200/80 dark:border-[#1E3B2C] font-bold text-xs transition-colors cursor-pointer shrink-0"
            title="Link & Sync Google Sheet"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Google Sheet Sync</span>
            <span className="sm:hidden">Sync</span>
          </button>

          <button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-1.5 py-1.5 sm:py-2 px-3 sm:px-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>New Lead</span>
          </button>
        </div>
      </div>

      {/* Pipeline Summary Stats: 2-col banner */}
      <div className="px-4 sm:px-8 py-4 bg-slate-50 dark:bg-[#14181D] border-b border-slate-200/80 dark:border-[#222A33] grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-[#181E24] p-4 rounded-2xl border border-slate-200/70 dark:border-[#222A33] shadow-2xs">
          <div className="text-[10px] font-semibold text-slate-400 dark:text-[#8E9DAE] uppercase tracking-wider">Secured Sponsors</div>
          <div className="text-lg sm:text-2xl font-black text-emerald-600 dark:text-[#22C55E] mt-0.5">
            ₹{securedValue.toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] text-slate-400 dark:text-[#8E9DAE] mt-0.5">Confirmed Season Funding</div>
        </div>
        <div className="bg-white dark:bg-[#181E24] p-4 rounded-2xl border border-slate-200/70 dark:border-[#222A33] shadow-2xs">
          <div className="text-[10px] font-semibold text-slate-400 dark:text-[#8E9DAE] uppercase tracking-wider">Active Pipeline Total</div>
          <div className="text-lg sm:text-2xl font-black text-blue-600 dark:text-[#60A5FA] mt-0.5">
            ₹{totalPipelineValue.toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] text-slate-400 dark:text-[#8E9DAE] mt-0.5">In Negotiations &amp; Meetings</div>
        </div>
      </div>

      {/* Stage Filter Pills */}
      <div className="flex items-center gap-2 px-4 sm:px-8 py-3 border-b border-slate-100 dark:border-[#222A33] overflow-x-auto select-none bg-white dark:bg-[#111519]">
        {['All', ...LEAD_STAGES].map((st) => (
          <button
            key={st}
            onClick={() => setSelectedStage(st)}
            className={`text-xs px-3.5 py-1.5 rounded-full font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              selectedStage === st
                ? 'bg-blue-600 text-white shadow-xs'
                : 'bg-slate-100 dark:bg-[#181E24] text-slate-600 dark:text-[#CBD5E1] hover:bg-slate-200 dark:hover:bg-[#20272F] border border-transparent dark:border-[#222A33]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {/* Leads List: Grid on Laptop/Desktop */}
      <div className="flex-1 overflow-y-auto no-scrollbar px-4 sm:px-8 py-5 pb-32 md:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredLeads.map((lead) => (
            <div
              key={lead.id}
              className="bg-white dark:bg-[#181E24] rounded-2xl p-5 border border-slate-200/90 dark:border-[#222A33] hover:border-blue-400 dark:hover:border-blue-500 hover:shadow-xs transition-all flex flex-col justify-between space-y-3"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-50 dark:bg-[#172332] text-blue-700 dark:text-[#60A5FA] border border-blue-100 dark:border-[#222A33]">
                        {lead.tier}
                      </span>
                      <span className="text-[11px] text-slate-400 dark:text-[#8E9DAE] font-medium">
                        Owner: {lead.owner}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mt-1.5">{lead.company}</h3>
                    <p className="text-xs text-slate-500 dark:text-[#8E9DAE] font-medium">{lead.contactPerson}</p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-base font-black font-mono text-slate-900 dark:text-white block">
                      ₹{lead.potentialValue?.toLocaleString('en-IN')}
                    </span>
                    <span
                      className={`inline-block text-[10px] font-bold px-2.5 py-0.5 rounded-full mt-1 border ${getStageColor(
                        lead.stage
                      )}`}
                    >
                      {lead.stage}
                    </span>
                  </div>
                </div>

                {lead.notes && (
                  <p className="text-xs text-slate-600 dark:text-[#CBD5E1] bg-slate-50 dark:bg-[#14181D] p-3 rounded-xl border border-slate-100 dark:border-[#222A33] mt-3 leading-relaxed">
                    {lead.notes}
                  </p>
                )}
              </div>

              {/* Quick stage advance dropdown */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-[#222A33] text-xs">
                <span className="text-slate-400 dark:text-[#8E9DAE] text-[11px]">Pipeline Stage:</span>
                <select
                  value={lead.stage}
                  onChange={(e) => onUpdateLeadStage(lead.id, e.target.value)}
                  className="bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-[#CBD5E1] focus:outline-hidden cursor-pointer"
                >
                  {LEAD_STAGES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Lead Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-2xs z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in">
          <div className="w-full max-w-lg bg-white dark:bg-[#181E24] rounded-t-3xl sm:rounded-2xl p-5 sm:p-6 pb-safe space-y-4 max-h-[88dvh] overflow-y-auto border border-slate-200 dark:border-[#222A33] shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#222A33]">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">Add New Sponsor Lead</h2>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 dark:hover:text-white text-lg font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-900 dark:text-white mb-1">Company / Organization</label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="e.g. Brembo India Pvt Ltd"
                  className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-900 dark:text-white mb-1">Sponsorship Tier</label>
                  <select
                    value={tier}
                    onChange={(e) => setTier(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
                  >
                    <option value="Title Sponsor">Title Sponsor</option>
                    <option value="Platinum Sponsor">Platinum Sponsor</option>
                    <option value="Gold Sponsor">Gold Sponsor</option>
                    <option value="Silver Sponsor">Silver Sponsor</option>
                    <option value="Technical Partner">Technical Partner</option>
                    <option value="In-Kind Partner">In-Kind Partner</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-900 dark:text-white mb-1">Estimated Value (₹)</label>
                  <input
                    type="number"
                    value={potentialValue}
                    onChange={(e) => setPotentialValue(e.target.value)}
                    placeholder="50000"
                    className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-900 dark:text-white mb-1">Contact Person &amp; Title</label>
                <input
                  type="text"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  placeholder="e.g. Ramesh Chandra (CSR Director)"
                  className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-900 dark:text-white mb-1">Notes &amp; Deliverables</label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Branding on sidepod, student recruitment booth..."
                  className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-colors shadow-xs cursor-pointer"
              >
                Add Sponsor to Pipeline
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Google Sheets Sync Modal */}
      <GoogleSheetsSyncModal
        isOpen={showSyncModal}
        onClose={() => setShowSyncModal(false)}
        showToast={() => {}}
      />
    </div>
  );
}
