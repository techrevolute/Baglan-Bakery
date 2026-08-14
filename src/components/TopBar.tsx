import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, Clock } from 'lucide-react';

export const TopBar: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="bg-gradient-to-r from-chocolate via-chocolate-light to-chocolate text-gold-light py-2 px-4 text-xs md:text-sm text-center border-b border-gold/30 flex items-center justify-center gap-2 font-medium tracking-wide shadow-sm z-50 relative">
      <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse shrink-0" />
      <span>{t.topBar.announcement}</span>
      <Clock className="w-3.5 h-3.5 text-gold shrink-0 hidden sm:inline-block" />
    </div>
  );
};
