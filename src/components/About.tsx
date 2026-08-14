import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Wheat, CheckCircle2, ShieldCheck, Clock } from 'lucide-react';

export const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-16 md:py-24 bg-cream-light relative border-b border-gold/15 overflow-hidden">
      {/* Background Subtle Wheat Motifs */}
      <div className="absolute -top-10 -right-10 text-gold/10 pointer-events-none">
        <Wheat className="w-80 h-80" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image Showcase featuring Uploaded Baglan Bakery Packaging */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-warm-hover border-4 border-gold/40 bg-white p-2">
              <img
                src="/assets/images/maska_khari_pack.jpg"
                alt="New Baglan Bakery Maska Khari Packaging & Quality"
                className="w-full h-[380px] sm:h-[450px] object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-chocolate-dark/70 via-transparent to-transparent rounded-2xl" />

              {/* Bottom Floating Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-gold/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-maroon text-gold-light flex items-center justify-center shrink-0 shadow">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-chocolate text-sm sm:text-base">{t.about.badge1}</h4>
                    <p className="text-xs text-chocolate/70 font-medium">FSSAI Lic. No. 2520600319859789</p>
                  </div>
                </div>
              </div>
            </div>


          </div>

          {/* Right Column: About Details */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 text-maroon text-xs font-bold uppercase tracking-wider border border-gold/30">
              <Wheat className="w-3.5 h-3.5" />
              <span>{t.about.subtitle}</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-chocolate tracking-tight">
              {t.about.title}
            </h2>

            <p className="text-base sm:text-lg text-chocolate/85 leading-relaxed font-medium">
              {t.about.p1}
            </p>

            <p className="text-base sm:text-lg text-chocolate/85 leading-relaxed font-medium">
              {t.about.p2}
            </p>

            {/* Highlighted Feature Points */}
            <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex items-center gap-2.5 bg-cream p-3 rounded-xl border border-gold/30">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-chocolate">ताजे व स्वादिष्ट ब्रेड, खारी, टोस्ट</span>
              </div>
              <div className="flex items-center gap-2.5 bg-cream p-3 rounded-xl border border-gold/30">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-chocolate">जिरा बटर व पारंपरिक नानकटाई</span>
              </div>
              <div className="flex items-center gap-2.5 bg-cream p-3 rounded-xl border border-gold/30">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-chocolate">खास प्रसंगांसाठी सुंदर केक</span>
              </div>
              <div className="flex items-center gap-2.5 bg-cream p-3 rounded-xl border border-gold/30">
                <Clock className="w-5 h-5 text-maroon shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-chocolate">दररोज सकाळी 7:00 पासून सेवा</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
