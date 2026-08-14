import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const LanguageToggle: React.FC<{ className?: string }> = ({ className = '' }) => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={`inline-flex items-center rounded-full bg-cream-dark p-1 border border-gold/40 shadow-inner ${className}`}>
      <button
        onClick={() => setLanguage('mr')}
        className={`px-3 py-1 text-sm font-semibold rounded-full transition-all duration-300 ${
          language === 'mr'
            ? 'bg-maroon text-white shadow-md scale-105'
            : 'text-chocolate hover:text-maroon font-medium'
        }`}
        aria-label="Switch to Marathi language"
      >
        मराठी
      </button>
      <span className="text-chocolate/40 px-1 text-xs select-none">|</span>
      <button
        onClick={() => setLanguage('en')}
        className={`px-3 py-1 text-sm font-semibold rounded-full transition-all duration-300 ${
          language === 'en'
            ? 'bg-maroon text-white shadow-md scale-105'
            : 'text-chocolate hover:text-maroon font-medium'
        }`}
        aria-label="Switch to English language"
      >
        English
      </button>
    </div>
  );
};
