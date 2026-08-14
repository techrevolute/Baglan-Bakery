import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Cake, Sparkles, MessageCircle, PartyPopper } from 'lucide-react';

interface CakeSectionProps {
  onOpenWhatsAppModal: () => void;
}

export const CakeSection: React.FC<CakeSectionProps> = ({ onOpenWhatsAppModal }) => {
  const { t } = useLanguage();

  return (
    <section className="py-16 md:py-24 bg-gradient-to-r from-chocolate via-chocolate-light to-chocolate text-white relative border-b border-gold/30 overflow-hidden">
      {/* Decorative Gold Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-maroon/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Cake Banner Details */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/20 text-gold-light text-xs sm:text-sm font-bold border border-gold/40">
              <PartyPopper className="w-4 h-4 text-gold" />
              <span>खास प्रसंग • Birthday &amp; Anniversary Special</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gold-light tracking-tight">
              {t.cakes.title}
            </h2>

            <p className="text-base sm:text-xl text-cream-light/90 max-w-2xl leading-relaxed font-medium">
              {t.cakes.description}
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={onOpenWhatsAppModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-gold to-gold-light text-chocolate-dark font-extrabold text-base shadow-lg hover:scale-105 transition-all duration-300"
              >
                <Cake className="w-5 h-5" />
                <span>{t.cakes.ctaBtn}</span>
              </button>

              <a
                href="https://wa.me/919766939109?text=%E0%A4%A8%E0%A4%AE%E0%A4%B8%E0%A5%8D%E0%A4%95%E0%A4%BE%E0%A4%B0%20%E0%A4%A8%E0%A5%8D%E0%A4%AF%E0%A5%81%20%E0%A4%AC%E0%A4%BE%E0%A4%97%E0%A4%B2%E0%A4%BE%E0%A4%A3%20%E0%A4%AC%E0%A5%8D%E0%A4%AC%E0%A5%87%E0%A4%95%E0%A4%B0%E0%A5%80%2C%20%E0%A4%AE%E0%A4%B2%E0%A4%BE%20%E0%A4%95%E0%A5%87%E0%A4%95%E0%A4%AC%E0%A4%A6%E0%A5%8D%E0%A4%A6%E0%A4%B2%20%E0%A4%9A%E0%A5%8C%E0%A4%95%E0%A4%B6%E0%A5%80%20%E0%A4%95%E0%A4%B0%E0%A4%BE%E0%A4%AF%E0%A4%9A%E0%A5%80%20%E0%A4%B9%E0%A4%B5%E0%A5%80%20%E0%A4%AE%E0%A4%BE%E0%A4%B9%E0%A5%80%E0%A4%A4%E0%A5%80."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-base border border-gold/40 backdrop-blur-md transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5 text-emerald-400" />
                <span>WhatsApp चौकशी</span>
              </a>
            </div>
          </div>

          {/* Right Cake Image Display */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-gold/50 bg-white p-2">
              <img
                src="/assets/images/bakery_cake.jpg"
                alt="New Baglan Bakery Celebration Cakes"
                className="w-full h-[320px] sm:h-[380px] object-cover rounded-2xl"
              />
              <div className="absolute top-4 right-4 bg-maroon/90 text-gold-light text-xs font-bold px-3 py-1 rounded-full shadow border border-gold/40 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                <span>ताजे ऑर्डरप्रमाणे केक</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
