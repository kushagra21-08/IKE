import React, { useState } from 'react';
import { Download, Share2, PlusSquare, X, Smartphone, CheckCircle } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  className?: string;
  variant?: 'button' | 'card' | 'compact';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  className = '',
  variant = 'button',
}) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [isInstalling, setIsInstalling] = useState(false);

  // If already running as an installed standalone PWA, hide the prompt
  if (isInstalled) {
    return null;
  }

  const handleInstallClick = async () => {
    if (isIOS) {
      setShowIOSGuide(true);
      return;
    }
    if (isInstallable) {
      setIsInstalling(true);
      try {
        await install();
      } finally {
        setIsInstalling(false);
      }
    } else {
      // Fallback guide if browser does not fire beforeinstallprompt yet
      setShowIOSGuide(true);
    }
  };

  // Card Variant (ideal for More screen or Settings)
  if (variant === 'card') {
    return (
      <>
        <div className={`p-4 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md relative overflow-hidden ${className}`}>
          <div className="flex items-center justify-between gap-3 relative z-10">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center shrink-0">
                <Smartphone className="w-5 h-5 text-white" />
              </div>
              <div className="min-w-0">
                <h4 className="text-xs sm:text-sm font-black truncate">Install IKE Racing App</h4>
                <p className="text-[11px] text-white/80 line-clamp-1">
                  Fast offline launch &amp; full-screen telemetry portal
                </p>
              </div>
            </div>

            <button
              onClick={handleInstallClick}
              disabled={isInstalling}
              className="px-3.5 py-2 bg-white text-blue-700 hover:bg-white/90 rounded-xl font-black text-xs transition-all shadow-xs shrink-0 cursor-pointer flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>Install</span>
            </button>
          </div>
        </div>

        {/* Guided iOS Modal */}
        {showIOSGuide && (
          <IOSInstallModal onClose={() => setShowIOSGuide(false)} />
        )}
      </>
    );
  }

  // Compact Variant (ideal for header/nav)
  if (variant === 'compact') {
    return (
      <>
        <button
          onClick={handleInstallClick}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-blue-50 dark:bg-[#162232] text-blue-600 dark:text-[#60A5FA] hover:bg-blue-100 dark:hover:bg-[#1d2d42] border border-blue-200/60 dark:border-[#22364F] text-xs font-bold transition-all cursor-pointer ${className}`}
          title="Install as Progressive Web App"
        >
          <Download className="w-3.5 h-3.5 stroke-[2.2]" />
          <span>Install</span>
        </button>

        {showIOSGuide && (
          <IOSInstallModal onClose={() => setShowIOSGuide(false)} />
        )}
      </>
    );
  }

  // Standard Button Variant
  return (
    <>
      <button
        onClick={handleInstallClick}
        disabled={isInstalling}
        className={`flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 text-xs sm:text-sm font-bold shadow-xs transition-colors cursor-pointer ${className}`}
      >
        <Download className="w-4 h-4 stroke-[2.2]" />
        <span>Install App</span>
      </button>

      {showIOSGuide && (
        <IOSInstallModal onClose={() => setShowIOSGuide(false)} />
      )}
    </>
  );
};

// Modal for iOS Safari / Unsupported Browsers
const IOSInstallModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 dark:bg-black/75 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm rounded-2xl bg-white dark:bg-[#181E24] p-5 shadow-2xl border border-slate-200 dark:border-[#222A33] space-y-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950/70 text-blue-600 dark:text-[#60A5FA] flex items-center justify-center">
              <Smartphone className="w-4 h-4" />
            </div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Install IKE Racing
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs text-slate-600 dark:text-[#8E9DAE] leading-relaxed">
          Install the portal onto your iPhone, iPad, or mobile device for direct full-screen access and offline caching:
        </p>

        <div className="space-y-2.5 text-xs">
          <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-[#13171C] border border-slate-100 dark:border-[#222A33]">
            <Share2 className="w-4 h-4 text-blue-600 dark:text-[#60A5FA] shrink-0 mt-0.5" />
            <div className="text-slate-700 dark:text-[#CBD5E1]">
              <strong>Step 1:</strong> Tap the <strong>Share</strong> button in your browser toolbar.
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-[#13171C] border border-slate-100 dark:border-[#222A33]">
            <PlusSquare className="w-4 h-4 text-emerald-600 dark:text-[#22C55E] shrink-0 mt-0.5" />
            <div className="text-slate-700 dark:text-[#CBD5E1]">
              <strong>Step 2:</strong> Scroll down and select <strong>Add to Home Screen</strong>.
            </div>
          </div>

          <div className="flex items-start gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-[#13171C] border border-slate-100 dark:border-[#222A33]">
            <CheckCircle className="w-4 h-4 text-purple-600 dark:text-[#C084FC] shrink-0 mt-0.5" />
            <div className="text-slate-700 dark:text-[#CBD5E1]">
              <strong>Step 3:</strong> Tap <strong>Add</strong> to launch the native standalone app!
            </div>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-[#20272F] text-slate-800 dark:text-slate-200 font-bold text-xs hover:bg-slate-200 dark:hover:bg-[#28323D] transition-colors cursor-pointer"
        >
          Got it
        </button>
      </div>
    </div>
  );
};

export default PWAInstallButton;
