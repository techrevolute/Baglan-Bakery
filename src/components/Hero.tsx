import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowRight, MessageCircle, Phone, Sparkles, Award } from 'lucide-react';

interface HeroProps {
  onOpenWhatsAppModal: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenWhatsAppModal }) => {
  const { t } = useLanguage();

  return (
    <section id="home" className="relative bg-gradient-to-b from-cream via-cream-light to-cream-dark/30 pt-8 pb-16 lg:pt-14 lg:pb-24 overflow-hidden border-b border-gold/15">
      {/* Background Decorative Flourishes */}
      <div className="absolute top-10 left-5 w-72 h-72 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-5 w-96 h-96 bg-maroon/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cream-dark border border-gold/40 text-chocolate text-xs md:text-sm font-semibold shadow-sm">
              <Sparkles className="w-4 h-4 text-gold fill-gold" />
              <span>सकाळी 7:00 पासून ताजे बेकरी पदार्थ • Fresh Since 7 AM</span>
            </div>

            {/* Brand Title & Tagline */}
            <div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-maroon tracking-tight leading-tight">
                {t.hero.brandName}
              </h1>
              <p className="mt-3 text-lg sm:text-xl md:text-2xl font-bold text-chocolate-light leading-snug">
                {t.hero.tagline}
              </p>
            </div>

            {/* Supporting Text */}
            <p className="text-base sm:text-lg text-chocolate/80 max-w-2xl leading-relaxed">
              {t.hero.supportingText}
            </p>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-maroon text-white font-bold text-base shadow-warm hover:shadow-warm-hover hover:scale-[1.02] transition-all duration-300"
              >
                <span>{t.hero.exploreBtn}</span>
                <ArrowRight className="w-5 h-5 text-gold" />
              </a>

              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-cream-dark text-chocolate border border-gold/40 font-bold text-base hover:bg-gold/20 transition-all duration-300 shadow-sm"
              >
                <Phone className="w-4 h-4 text-maroon" />
                <span>{t.hero.contactBtn}</span>
              </a>

              <button
                onClick={onOpenWhatsAppModal}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow transition-all duration-300"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{t.hero.whatsappBtn}</span>
              </button>
            </div>

            {/* Location Pill Badges */}
            <div className="pt-4 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-xs font-semibold text-chocolate/70">
              <div className="flex items-center gap-1.5 bg-cream px-3 py-1.5 rounded-lg border border-gold/30">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>शाखा 1: ताहाराबाद (02555-242109)</span>
              </div>
              <div className="flex items-center gap-1.5 bg-cream px-3 py-1.5 rounded-lg border border-gold/30">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>शाखा 2: सटाणा, 60 फूटी रोड (9766939109)</span>
              </div>
            </div>

          </div>

          {/* Right Hero Product Collage (Using Real Uploaded Product Package Assets) */}
          <div className="lg:col-span-5 relative">
            
            {/* Background Glow Ring */}
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Banner Visual Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-warm-hover border-4 border-gold/40 bg-white p-2 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                <img
                  src="/assets/images/baglan_banner_main.jpg"
                  alt="New Baglan Bakery Products & Branding"
                  className="w-full h-auto rounded-2xl object-cover"
                />
                
                <div className="absolute top-4 left-4 bg-maroon/90 text-gold-light text-xs font-bold px-3 py-1 rounded-full backdrop-blur-md shadow border border-gold/50 flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-gold" />
                  <span>100% ताजे बेकरी उत्पादने</span>
                </div>
              </div>

              {/* Floating Product Card 1: Gahu Khari */}
              <div className="absolute -bottom-6 -left-4 sm:-left-8 w-44 sm:w-52 rounded-2xl overflow-hidden shadow-2xl border-2 border-gold bg-white p-1.5 animate-float">
                <img
                  src="/assets/images/gahu_khari_pack.jpg"
                  alt="गहू खारी - New Baglan Bakery"
                  className="w-full h-24 sm:h-28 object-contain bg-cream rounded-xl"
                />
                <div className="p-1.5 text-center bg-cream-light rounded-b-xl">
                  <div className="text-xs font-bold text-maroon">गहू खारी</div>
                  <div className="text-[10px] text-chocolate/70 font-english">Wheat Khari</div>
                </div>
              </div>

              {/* Floating Product Card 2: Wheat Toast */}
              <div className="absolute -top-6 -right-4 sm:-right-6 w-40 sm:w-48 rounded-2xl overflow-hidden shadow-2xl border-2 border-gold bg-white p-1.5 hidden sm:block animate-float" style={{ animationDelay: '1.5s' }}>
                <img
                  src="/assets/images/gahu_toast_pack.jpg"
                  alt="गहू टोस - New Baglan Bakery"
                  className="w-full h-24 object-contain bg-cream rounded-xl"
                />
                <div className="p-1 text-center bg-cream-light rounded-b-xl">
                  <div className="text-xs font-bold text-maroon">गहू टोस्ट</div>
                  <div className="text-[10px] text-chocolate/70 font-english">Wheat Toast</div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
