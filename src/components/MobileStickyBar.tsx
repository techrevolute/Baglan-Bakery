import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Phone, MessageCircle, Navigation } from 'lucide-react';

interface MobileStickyBarProps {
  onOpenWhatsAppModal: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({ onOpenWhatsAppModal }) => {
  const { t } = useLanguage();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-chocolate-dark/95 backdrop-blur-md border-t border-gold/30 px-3 py-2 sm:hidden shadow-2xl">
      <div className="grid grid-cols-3 gap-2">
        
        <a
          href="tel:+919766939109"
          className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-chocolate text-gold-light text-center font-bold text-[11px] active:scale-95 transition"
        >
          <Phone className="w-4 h-4 text-gold mb-0.5" />
          <span>{t.mobileBar.call}</span>
        </a>

        <button
          onClick={onOpenWhatsAppModal}
          className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-emerald-600 text-white text-center font-bold text-[11px] active:scale-95 transition"
        >
          <MessageCircle className="w-4 h-4 mb-0.5" />
          <span>{t.mobileBar.whatsapp}</span>
        </button>

        <a
          href="#branches"
          className="flex flex-col items-center justify-center py-1.5 rounded-xl bg-cream-dark text-chocolate text-center font-bold text-[11px] active:scale-95 transition"
        >
          <Navigation className="w-4 h-4 text-maroon mb-0.5" />
          <span>{t.mobileBar.directions}</span>
        </a>

      </div>
    </div>
  );
};
