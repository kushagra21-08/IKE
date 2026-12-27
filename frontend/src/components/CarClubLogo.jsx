import React from 'react';
import logoLight from '../assets/logo-light.jpeg';
import logoDark from '../assets/logo-dark.jpeg';

export default function CarClubLogo({ className = "h-9", showText = false, textClassName = "" }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Light Mode Logo */}
      <img
        src={logoLight}
        alt="Inspired Katers Electric"
        className="h-full w-auto max-h-12 object-contain rounded-md dark:hidden"
      />
      {/* Dark Mode Logo */}
      <img
        src={logoDark}
        alt="Inspired Katers Electric"
        className="h-full w-auto max-h-12 object-contain rounded-md hidden dark:block"
      />
      {showText && (
        <span className={`text-xs font-black tracking-wide text-slate-900 dark:text-white uppercase leading-tight ${textClassName}`}>
          Inspired Katers Electric
        </span>
      )}
    </div>
  );
}
