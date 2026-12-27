import React, { useState, useMemo } from 'react';
import { 
  FileText, 
  Search, 
  Plus, 
  Download, 
  ExternalLink, 
  Trash2, 
  X, 
  Tag, 
  Calendar, 
  User, 
  Layers, 
  FileCode, 
  FileSpreadsheet, 
  AlertCircle,
  CheckCircle2,
  Cpu,
  Wrench
} from 'lucide-react';
import { DOCUMENT_CATEGORIES } from '../data/documents';

export default function DocumentsScreen({
  documents,
  onAddDocument,
  onDeleteDocument,
  currentUser,
  showToast,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Document Form State
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Technical Regulations');
  const [department, setDepartment] = useState('Electrical');
  const [version, setVersion] = useState('v1.0');
  const [fileType, setFileType] = useState('PDF');
  const [size, setSize] = useState('2.4 MB');
  const [url, setUrl] = useState('');
  const [description, setDescription] = useState('');

  const filteredDocuments = useMemo(() => {
    return (documents || []).filter((doc) => {
      const matchesSearch =
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.author?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCat =
        selectedCategory === 'All' || doc.category === selectedCategory;

      const matchesDept =
        selectedDepartment === 'All' ||
        doc.department === selectedDepartment ||
        doc.department === 'General';

      return matchesSearch && matchesCat && matchesDept;
    });
  }, [documents, searchQuery, selectedCategory, selectedDepartment]);

  const handleCreateDocument = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newDoc = {
      id: `doc-${Date.now()}`,
      title: title.trim(),
      category,
      department,
      version: version.trim() || 'v1.0',
      fileType,
      size: size.trim() || '1.5 MB',
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      author: currentUser?.name || 'Lead Engineer',
      description: description.trim() || 'Formula Student Electric technical specification document.',
      url: url.trim() || 'https://example.com/docs/fsev_specs.pdf',
    };

    onAddDocument(newDoc);
    showToast?.(`Document "${newDoc.title}" added to repository.`);
    setIsAddModalOpen(false);

    // Reset Form
    setTitle('');
    setUrl('');
    setDescription('');
    setVersion('v1.0');
  };

  const getFileIcon = (type) => {
    const t = (type || '').toLowerCase();
    if (t.includes('cad') || t.includes('schematic') || t.includes('code')) {
      return <FileCode className="w-5 h-5 text-indigo-500" />;
    }
    if (t.includes('xlsx') || t.includes('sheet') || t.includes('table')) {
      return <FileSpreadsheet className="w-5 h-5 text-emerald-500" />;
    }
    return <FileText className="w-5 h-5 text-blue-500" />;
  };

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar px-4 sm:px-8 py-4 sm:py-5 pt-safe pb-32 md:pb-10 dark:bg-[#111519] transition-colors">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/80 dark:border-[#222A33]">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">Team Documents</h1>
          <p className="text-xs text-slate-500 dark:text-[#8E9DAE] font-medium mt-0.5">
            Technical rulebooks, CAD drawings, electrical schematics &amp; compliance sheets ({filteredDocuments.length} files)
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="self-start sm:self-auto flex items-center gap-2 py-2.5 px-4 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition-colors cursor-pointer active:scale-95"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative my-4">
        <Search className="w-4 h-4 text-slate-400 dark:text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search documents by title, keyword, rulebook or author..."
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

      {/* Department Filter Toggle */}
      <div className="flex items-center gap-2 mb-3 overflow-x-auto pb-1 scrollbar-none">
        <span className="text-[11px] font-bold text-slate-400 dark:text-[#8E9DAE] uppercase tracking-wider shrink-0 mr-1">
          Department:
        </span>
        {['All', 'Mechanical', 'Electrical'].map((dept) => (
          <button
            key={dept}
            onClick={() => setSelectedDepartment(dept)}
            className={`text-xs px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
              selectedDepartment === dept
                ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xs'
                : 'bg-white dark:bg-[#181E24] text-slate-600 dark:text-[#8E9DAE] border border-slate-200/80 dark:border-[#222A33] hover:bg-slate-50 dark:hover:bg-[#1f2732]'
            }`}
          >
            {dept === 'Mechanical' && <Wrench className="w-3.5 h-3.5 text-blue-500" />}
            {dept === 'Electrical' && <Cpu className="w-3.5 h-3.5 text-amber-500" />}
            <span>{dept}</span>
          </button>
        ))}
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mb-5 scrollbar-none select-none">
        {DOCUMENT_CATEGORIES.map((cat) => {
          const isSelected = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all font-medium cursor-pointer ${
                isSelected
                  ? 'bg-blue-600 text-white font-semibold shadow-2xs'
                  : 'bg-white dark:bg-[#181E24] hover:bg-slate-100 dark:hover:bg-[#1E252D] text-slate-600 dark:text-[#8E9DAE] border border-slate-200/80 dark:border-[#222A33]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredDocuments.map((doc) => (
          <div
            key={doc.id}
            className="bg-white dark:bg-[#181E24] rounded-2xl p-4 sm:p-5 border border-slate-200/90 dark:border-[#222A33] hover:border-blue-400 dark:hover:border-blue-500 transition-all shadow-2xs flex flex-col justify-between group"
          >
            <div>
              {/* Card Header with Icon, Version, and Department */}
              <div className="flex items-start justify-between gap-3 mb-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-[#14181D] border border-slate-200/80 dark:border-[#20272F] flex items-center justify-center shrink-0">
                    {getFileIcon(doc.fileType)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight line-clamp-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {doc.title}
                    </h3>
                    <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-500 dark:text-[#8E9DAE]">
                      <span className="font-semibold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#14181D] text-slate-700 dark:text-[#CBD5E1]">
                        {doc.version || 'v1.0'}
                      </span>
                      <span>•</span>
                      <span>{doc.fileType}</span>
                      <span>•</span>
                      <span>{doc.size}</span>
                    </div>
                  </div>
                </div>

                {/* Department Tag */}
                <div className="shrink-0">
                  {doc.department === 'Electrical' && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-amber-50 dark:bg-[#2A2214] text-amber-700 dark:text-[#FBBF24] border border-amber-200/60 dark:border-[#3D3019]">
                      <Cpu className="w-3 h-3" />
                      <span>Elec</span>
                    </span>
                  )}
                  {doc.department === 'Mechanical' && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-blue-50 dark:bg-[#172332] text-blue-700 dark:text-[#60A5FA] border border-blue-200/60 dark:border-[#223348]">
                      <Wrench className="w-3 h-3" />
                      <span>Mech</span>
                    </span>
                  )}
                  {doc.department === 'Finance' && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-[#142820] text-emerald-700 dark:text-[#22C55E] border border-emerald-200/60 dark:border-[#1E3B2C]">
                      <span>Finance</span>
                    </span>
                  )}
                  {(!doc.department || doc.department === 'General') && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-[#14181D] text-slate-600 dark:text-[#8E9DAE]">
                      <span>General</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-slate-600 dark:text-[#94A3B8] line-clamp-2 mt-2 leading-relaxed">
                {doc.description}
              </p>
            </div>

            {/* Footer with Metadata & Actions */}
            <div className="pt-4 mt-3 border-t border-slate-100 dark:border-[#222A33] flex items-center justify-between text-xs text-slate-500 dark:text-[#8E9DAE]">
              <div className="flex items-center gap-2 text-[11px] truncate">
                <span className="truncate">{doc.author || 'Team Lead'}</span>
                <span>•</span>
                <span className="shrink-0">{doc.date}</span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={doc.url || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (!doc.url || doc.url.startsWith('#')) {
                      e.preventDefault();
                      showToast?.(`Opening preview for ${doc.title}...`);
                    }
                  }}
                  className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 dark:bg-[#172332] dark:hover:bg-[#202E42] text-blue-600 dark:text-[#60A5FA] transition-colors cursor-pointer flex items-center gap-1 font-semibold text-[11px] px-2.5"
                  title="Open or View Document"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm(`Delete document "${doc.title}"?`)) {
                      onDeleteDocument(doc.id);
                      showToast?.(`Document removed.`);
                    }
                  }}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-[#2D191D] transition-colors cursor-pointer"
                  title="Delete Document"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredDocuments.length === 0 && (
          <div className="col-span-full text-center py-12 px-4 bg-white dark:bg-[#181E24] rounded-2xl border border-dashed border-slate-300 dark:border-[#222A33]">
            <AlertCircle className="w-8 h-8 text-slate-400 dark:text-[#64748B] mx-auto mb-2" />
            <h4 className="text-sm font-bold text-slate-800 dark:text-white">No documents found</h4>
            <p className="text-xs text-slate-500 dark:text-[#8E9DAE] mt-1 max-w-xs mx-auto">
              Try adjusting your search query or select another category or department filter.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setSelectedDepartment('All');
              }}
              className="mt-3 text-xs font-semibold text-blue-600 dark:text-[#3B82F6] hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>

      {/* Add Document Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-2xs z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in">
          <div className="w-full max-w-lg bg-white dark:bg-[#181E24] rounded-t-3xl sm:rounded-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto border border-slate-200 dark:border-[#222A33] shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-[#222A33]">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-[#172332] text-blue-600 dark:text-[#60A5FA] flex items-center justify-center">
                  <FileText className="w-4 h-4" />
                </div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">Add Team Document</h2>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-[#20272F] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateDocument} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-bold text-slate-900 dark:text-white mb-1">Document Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Inverter CAN Bus Protocol Spec v1.4"
                  className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-900 dark:text-white mb-1">Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden font-semibold"
                  >
                    <option value="Electrical">Electrical (Elec)</option>
                    <option value="Mechanical">Mechanical (Mech)</option>
                    <option value="General">General / Regulations</option>
                    <option value="Finance">Finance &amp; Sponsorship</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-900 dark:text-white mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
                  >
                    {DOCUMENT_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-900 dark:text-white mb-1">Version</label>
                  <input
                    type="text"
                    value={version}
                    onChange={(e) => setVersion(e.target.value)}
                    placeholder="v1.0"
                    className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-900 dark:text-white mb-1">File Format</label>
                  <select
                    value={fileType}
                    onChange={(e) => setFileType(e.target.value)}
                    className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
                  >
                    <option value="PDF">PDF Report</option>
                    <option value="CAD / Schematic">CAD / Altium</option>
                    <option value="STEP / 3D">SolidWorks / STEP</option>
                    <option value="XLSX">Spreadsheet (XLSX)</option>
                    <option value="DOCX / SOP">Procedure / DOCX</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-900 dark:text-white mb-1">File Size</label>
                  <input
                    type="text"
                    value={size}
                    onChange={(e) => setSize(e.target.value)}
                    placeholder="2.4 MB"
                    className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-900 dark:text-white mb-1">Document Link / URL</label>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://drive.google.com/... or https://team.club/docs/..."
                  className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-900 dark:text-white mb-1">Release Notes / Description</label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Summary of engineering calculations, revisions, or safety standards..."
                  className="w-full bg-slate-50 dark:bg-[#14181D] border border-slate-200 dark:border-[#222A33] rounded-xl p-3 text-xs text-slate-900 dark:text-white focus:outline-hidden resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-colors shadow-xs mt-2 cursor-pointer active:scale-95"
              >
                Save &amp; Publish Document
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
