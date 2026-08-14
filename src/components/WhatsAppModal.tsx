import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MessageCircle, X, MapPin, ExternalLink } from 'lucide-react';

interface WhatsAppModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({ isOpen, onClose }) => {
  const { t } = useLanguage();

  if (!isOpen) return null;

  const satanaUrl = `https://wa.me/919766939109?text=${encodeURIComponent('नमस्कार न्यू बागलाण बेकरी (सटाणा शाखा), मला बेकरी पदार्थांबद्दल चौकशी करायची आहे.')}`;
  const taharabadUrl = `https://wa.me/919970619109?text=${encodeURIComponent('नमस्कार न्यू बागलाण बेकरी (ताहाराबाद शाखा), मला बेकरी पदार्थांबद्दल चौकशी करायची आहे.')}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-chocolate-dark/70 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md bg-cream-light rounded-3xl border-2 border-gold/40 shadow-2xl overflow-hidden p-6 animate-scaleUp space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-cream text-chocolate hover:text-maroon transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center space-y-2">
          <div className="w-14 h-14 rounded-full bg-emerald-600 text-white flex items-center justify-center mx-auto shadow-md">
            <MessageCircle className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-extrabold text-chocolate">
            {t.whatsappModal.title}
          </h3>
          <p className="text-xs text-chocolate/70 font-semibold">
            न्यू बागलाण बेकरी WhatsApp सहाय्य
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <a
            href={satanaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full flex items-center justify-between p-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow transition"
          >
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gold-light" />
              <span>{t.whatsappModal.satanaBtn}</span>
            </div>
            <ExternalLink className="w-4 h-4 opacity-80" />
          </a>

          <a
            href={taharabadUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="w-full flex items-center justify-between p-4 rounded-2xl bg-chocolate hover:bg-maroon text-gold-light font-bold text-sm shadow transition border border-gold/40"
          >
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-gold" />
              <span>{t.whatsappModal.taharabadBtn}</span>
            </div>
            <ExternalLink className="w-4 h-4 opacity-80" />
          </a>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-cream border border-gold/30 text-chocolate font-bold text-xs hover:bg-gold/20 transition"
        >
          {t.whatsappModal.closeBtn}
        </button>

      </div>
    </div>
  );
};
