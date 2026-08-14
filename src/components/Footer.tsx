import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Phone, MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { language, t } = useLanguage();
  const isMarathi = language === 'mr';

  return (
    <footer className="bg-chocolate-dark text-cream-light pt-16 pb-24 sm:pb-12 border-t-4 border-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gold/20">
          
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gradient-maroon p-1 shadow border-2 border-gold flex items-center justify-center shrink-0">
                <span className="text-white font-extrabold text-xs text-center leading-tight">
                  बागलाण<br/><span className="text-gold text-[9px]">बेकरी</span>
                </span>
              </div>
              <div>
                <h3 className="font-extrabold text-2xl text-gold-light">
                  न्यू बागलाण बेकरी
                </h3>
                <p className="text-xs text-cream/70 font-semibold font-english">
                  New Baglan Bakery
                </p>
              </div>
            </div>

            <p className="text-sm text-cream/80 leading-relaxed font-medium">
              {t.footer.brandDesc}
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-gold-light bg-chocolate/80 p-3 rounded-xl border border-gold/30">
              <ShieldCheck className="w-4 h-4 text-gold shrink-0" />
              <span>{t.footer.fssaiNotice}</span>
            </div>
          </div>

          {/* Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-extrabold text-lg text-gold-light border-b border-gold/30 pb-2">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2 text-sm font-semibold text-cream/80">
              <li><a href="#home" className="hover:text-gold transition">{t.nav.home}</a></li>
              <li><a href="#about" className="hover:text-gold transition">{t.nav.about}</a></li>
              <li><a href="#products" className="hover:text-gold transition">{t.nav.products}</a></li>
              <li><a href="#branches" className="hover:text-gold transition">{t.nav.branches}</a></li>
              <li><a href="#gallery" className="hover:text-gold transition">{t.nav.gallery}</a></li>
              <li><a href="#contact" className="hover:text-gold transition">{t.nav.contact}</a></li>
            </ul>
          </div>

          {/* Branch Contact Details (4 cols) */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="font-extrabold text-lg text-gold-light border-b border-gold/30 pb-2">
              {t.footer.contactInfo}
            </h4>

            <div className="space-y-3 text-xs sm:text-sm font-medium text-cream/80">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white">शाखा 1 (ताहाराबाद):</span> मुख्य रस्ता (02555-242109, 9970619109)
                </div>
              </div>

              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white">शाखा 2 (सटाणा):</span> 60 फूटी रोड, अपेक्स हॉस्पिटलजवळ (9766939109, 9921091092)
                </div>
              </div>

              <div className="flex items-center gap-2 text-emerald-400 font-bold pt-1">
                <Clock className="w-4 h-4 shrink-0" />
                <span>{t.footer.openFrom}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="pt-8 text-center text-xs text-cream/60 font-medium flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>{t.footer.copyright}</p>
          <div className="flex items-center gap-1 text-cream/50">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-maroon fill-maroon" />
            <span>for Taharabad &amp; Satana</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
