import React from 'react';
import { Product } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { X, Phone, MessageCircle, Clock, CheckCircle2, Award } from 'lucide-react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  const { language, t } = useLanguage();

  if (!product) return null;

  const isMarathi = language === 'mr';
  const name = isMarathi ? product.nameMr : product.nameEn;
  const description = isMarathi ? product.descriptionMr : product.descriptionEn;

  // Dynamic WhatsApp message
  const waText = isMarathi
    ? `नमस्कार न्यू बागलाण बेकरी, मला ${product.nameMr} बद्दल अधिक माहिती हवी आहे.`
    : `Hello New Baglan Bakery, I would like to know more about ${product.nameEn}.`;

  const waUrl = `https://wa.me/919766939109?text=${encodeURIComponent(waText)}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-chocolate-dark/70 backdrop-blur-sm animate-fadeIn">
      <div
        className="relative w-full max-w-lg bg-cream-light rounded-3xl border-2 border-gold/40 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col animate-scaleUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/90 text-chocolate hover:text-maroon shadow-md transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Large Image Header */}
        <div className="relative h-64 sm:h-72 bg-cream p-4 flex items-center justify-center border-b border-gold/30">
          <img
            src={product.image}
            alt={isMarathi ? product.altMr : product.altEn}
            className="max-h-full max-w-full object-contain drop-shadow-md"
          />
          {product.badgeMr && (
            <div className="absolute top-4 left-4 bg-maroon text-gold-light text-xs font-bold px-3 py-1 rounded-full shadow border border-gold/40 flex items-center gap-1">
              <Award className="w-3.5 h-3.5" />
              <span>{isMarathi ? product.badgeMr : product.badgeEn}</span>
            </div>
          )}
        </div>

        {/* Modal Content Details */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div>
            <h3 className="text-2xl font-extrabold text-chocolate leading-tight">
              {name}
            </h3>
            <p className="text-sm font-semibold text-chocolate/60 font-english mt-0.5">
              {isMarathi ? product.nameEn : product.nameMr}
            </p>
          </div>

          <p className="text-sm sm:text-base text-chocolate/85 leading-relaxed font-medium">
            {description}
          </p>

          {/* Contact for Price Banner */}
          <div className="p-3 rounded-xl bg-gold/15 border border-gold/40 text-chocolate font-bold text-sm text-center">
            🏷️ {t.products.contactForPrice}
          </div>

          {/* Availability Message */}
          <div className="flex items-center gap-2 p-3 rounded-xl bg-cream border border-gold/20 text-xs sm:text-sm font-semibold text-chocolate/80">
            <Clock className="w-4 h-4 text-maroon shrink-0" />
            <span>{t.products.modalAvailability}</span>
          </div>

          {/* Action CTAs */}
          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <a
              href="tel:+919766939109"
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-chocolate text-gold-light font-bold text-sm hover:bg-chocolate-light transition shadow"
            >
              <Phone className="w-4 h-4 text-gold" />
              <span>{t.products.modalCallBtn}</span>
            </a>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition shadow"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.products.modalWhatsappBtn}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
