import React from 'react';

// Crisp, high-detail vector renders matching the screenshots
export default function ItemImage({ type, name, className = "w-full h-full object-contain" }) {
  if (type === 'socket_set' || name?.toLowerCase().includes('socket')) {
    return (
      <div className={`bg-neutral-900 rounded-lg p-1.5 flex items-center justify-center relative overflow-hidden shadow-inner ${className}`}>
        {/* Blow molded case */}
        <div className="w-full h-full bg-neutral-800 rounded border border-neutral-700 p-1 flex flex-col justify-between">
          <div className="flex gap-0.5 justify-center">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-1.5 h-3 bg-gradient-to-b from-slate-200 to-slate-400 rounded-t-xs shadow-sm" />
            ))}
          </div>
          <div className="w-full h-1.5 bg-gradient-to-r from-red-600 via-slate-300 to-slate-200 rounded-sm my-0.5 shadow-sm" />
          <div className="flex gap-0.5 justify-center">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="w-1.5 h-2 bg-gradient-to-b from-slate-300 to-slate-500 rounded-b-xs shadow-sm" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'torque_wrench' || name?.toLowerCase().includes('torque')) {
    return (
      <div className={`bg-slate-50 rounded-lg p-1 flex items-center justify-center relative ${className}`}>
        {/* Diagonal torque wrench matching screenshot */}
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          {/* Shaft */}
          <line x1="20" y1="25" x2="85" y2="78" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
          <line x1="22" y1="26.5" x2="65" y2="62" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
          {/* Head */}
          <circle cx="20" cy="25" r="9" fill="#475569" />
          <circle cx="20" cy="25" r="5" fill="#1e293b" />
          <rect x="17" y="22" width="6" height="6" fill="#0f172a" rx="1" />
          {/* Handle Grip */}
          <line x1="62" y1="59" x2="88" y2="80" stroke="#0f172a" strokeWidth="8" strokeLinecap="round" />
          {/* Red Accent Band */}
          <line x1="68" y1="64" x2="72" y2="67" stroke="#dc2626" strokeWidth="8" strokeLinecap="butt" />
          {/* Vernier scale notches */}
          <circle cx="56" cy="54" r="2" fill="#64748b" />
        </svg>
      </div>
    );
  }

  if (type === 'jack_stands' || name?.toLowerCase().includes('jack')) {
    return (
      <div className={`bg-slate-50 rounded-lg p-1 flex items-center justify-center relative ${className}`}>
        {/* Red Jack Stands */}
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          {/* Left Stand */}
          <polygon points="35,35 25,85 45,85" fill="#dc2626" stroke="#991b1b" strokeWidth="1" />
          <rect x="31" y="22" width="8" height="16" fill="#1e293b" rx="1" />
          <path d="M28,22 Q35,16 42,22 Z" fill="#0f172a" />
          {/* Right Stand */}
          <polygon points="65,35 55,85 75,85" fill="#dc2626" stroke="#991b1b" strokeWidth="1" />
          <rect x="61" y="22" width="8" height="16" fill="#1e293b" rx="1" />
          <path d="M58,22 Q65,16 72,22 Z" fill="#0f172a" />
          {/* Pins */}
          <circle cx="35" cy="48" r="2" fill="#f8fafc" />
          <circle cx="65" cy="48" r="2" fill="#f8fafc" />
        </svg>
      </div>
    );
  }

  if (type === 'obd_scanner' || name?.toLowerCase().includes('obd')) {
    return (
      <div className={`bg-slate-50 rounded-lg p-1 flex items-center justify-center relative ${className}`}>
        {/* Red handheld OBD Scanner */}
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          {/* Red rubber bumper body */}
          <rect x="28" y="20" width="44" height="65" rx="7" fill="#dc2626" stroke="#b91c1c" strokeWidth="1.5" />
          {/* Inner dark chassis */}
          <rect x="32" y="24" width="36" height="57" rx="4" fill="#0f172a" />
          {/* Backlit screen */}
          <rect x="36" y="28" width="28" height="22" rx="2" fill="#059669" />
          <text x="39" y="42" fill="#ffffff" fontSize="6" fontFamily="monospace" fontWeight="bold">DTC:OK</text>
          {/* Keypad */}
          <circle cx="50" cy="58" r="4.5" fill="#dc2626" />
          <circle cx="41" cy="68" r="3" fill="#475569" />
          <circle cx="59" cy="68" r="3" fill="#475569" />
          {/* Top Cable */}
          <path d="M50,20 L50,10 Q50,6 44,6" fill="none" stroke="#0f172a" strokeWidth="3" />
        </svg>
      </div>
    );
  }

  if (type === 'impact_driver' || name?.toLowerCase().includes('impact')) {
    return (
      <div className={`bg-slate-50 rounded-lg p-1 flex items-center justify-center relative ${className}`}>
        {/* Yellow / Black Cordless Impact Driver */}
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          {/* Motor Body */}
          <path d="M22,30 L65,30 Q72,30 72,40 L72,50 Q72,55 65,55 L48,55 L42,80 L30,80 L32,55 L22,55 Q18,55 18,42 Z" fill="#eab308" stroke="#ca8a04" strokeWidth="1" />
          {/* Black Rubber Grip */}
          <path d="M38,55 L44,80 L32,80 L30,55 Z" fill="#0f172a" />
          {/* Chuck */}
          <rect x="72" y="36" width="14" height="9" fill="#475569" rx="1" />
          <rect x="86" y="38" width="4" height="5" fill="#0f172a" />
          {/* Battery Base */}
          <rect x="24" y="80" width="26" height="10" rx="3" fill="#0f172a" />
          {/* Trigger */}
          <path d="M46,45 Q50,48 46,52 Z" fill="#dc2626" />
        </svg>
      </div>
    );
  }

  if (type === 'multimeter' || name?.toLowerCase().includes('multi')) {
    return (
      <div className={`bg-slate-50 rounded-lg p-1 flex items-center justify-center relative ${className}`}>
        {/* Yellow Digital Multimeter */}
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          <rect x="28" y="15" width="44" height="72" rx="8" fill="#eab308" stroke="#ca8a04" strokeWidth="1.5" />
          <rect x="32" y="20" width="36" height="62" rx="5" fill="#1e293b" />
          {/* LCD */}
          <rect x="36" y="24" width="28" height="18" rx="2" fill="#cbd5e1" />
          <text x="39" y="37" fill="#0f172a" fontSize="8" fontFamily="monospace" fontWeight="bold">12.64</text>
          {/* Rotary Dial */}
          <circle cx="50" cy="54" r="8" fill="#0f172a" stroke="#475569" strokeWidth="2" />
          <line x1="50" y1="54" x2="50" y2="48" stroke="#eab308" strokeWidth="2" strokeLinecap="round" />
          {/* Terminals */}
          <circle cx="42" cy="72" r="2.5" fill="#dc2626" />
          <circle cx="58" cy="72" r="2.5" fill="#0f172a" stroke="#64748b" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  if (type === 'gopro' || name?.toLowerCase().includes('gopro')) {
    return (
      <div className={`bg-slate-50 rounded-lg p-1 flex items-center justify-center relative ${className}`}>
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          <rect x="24" y="28" width="52" height="44" rx="6" fill="#1e293b" />
          <rect x="28" y="32" width="20" height="24" rx="2" fill="#0284c7" />
          <circle cx="62" cy="50" r="14" fill="#0f172a" stroke="#475569" strokeWidth="2" />
          <circle cx="62" cy="50" r="8" fill="#0369a1" />
          <circle cx="64" cy="48" r="3" fill="#bae6fd" opacity="0.6" />
          <rect x="42" y="24" width="8" height="4" rx="1" fill="#dc2626" />
        </svg>
      </div>
    );
  }

  if (type === 'welding_helmet' || name?.toLowerCase().includes('weld')) {
    return (
      <div className={`bg-slate-50 rounded-lg p-1 flex items-center justify-center relative ${className}`}>
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
          <path d="M30,22 Q50,15 70,22 Q75,45 68,75 Q50,85 32,75 Q25,45 30,22 Z" fill="#0f172a" stroke="#334155" strokeWidth="2" />
          {/* Visor */}
          <rect x="40" y="38" width="20" height="15" rx="2" fill="#15803d" stroke="#166534" strokeWidth="1.5" />
          <rect x="42" y="40" width="16" height="5" fill="#86efac" opacity="0.4" />
        </svg>
      </div>
    );
  }

  // Fallback generic high-tech tool icon
  return (
    <div className={`bg-slate-100 rounded-lg p-2 flex items-center justify-center text-slate-500 ${className}`}>
      <svg viewBox="0 0 24 24" className="w-6 h-6 stroke-current fill-none" strokeWidth="1.75">
        <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
      </svg>
    </div>
  );
}
