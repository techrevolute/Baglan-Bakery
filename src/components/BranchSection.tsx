import React from 'react';
import { branches } from '../data/branches';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, Phone, MessageCircle, Navigation, Clock, Building2 } from 'lucide-react';

export const BranchSection: React.FC = () => {
  const { language, t } = useLanguage();
  const isMarathi = language === 'mr';

  return (
    <section id="branches" className="py-16 md:py-24 bg-cream relative border-b border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 text-maroon text-xs font-bold uppercase tracking-wider border border-gold/30">
            <Building2 className="w-3.5 h-3.5" />
            <span>लोकेशन माहिती</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-chocolate tracking-tight">
            {t.branches.title}
          </h2>

          <p className="text-base sm:text-lg text-chocolate/80 font-medium">
            {t.branches.subtitle}
          </p>
        </div>

        {/* 2 Branch Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {branches.map((branch) => {
            const name = isMarathi ? branch.nameMr : branch.nameEn;
            const address = isMarathi ? branch.addressMr : branch.addressEn;
            const opening = isMarathi ? branch.openingMr : branch.openingEn;

            const waText = isMarathi
              ? `नमस्कार न्यू बागलाण बेकरी, मी ${branch.nameMr} संदर्भामध्ये संपर्क साधत आहे.`
              : `Hello New Baglan Bakery, contacting regarding ${branch.nameEn}.`;
            const waUrl = `https://wa.me/${branch.whatsappNumber}?text=${encodeURIComponent(waText)}`;

            return (
              <div
                key={branch.id}
                className="bg-cream-light rounded-3xl p-6 sm:p-8 border-2 border-gold/40 shadow-warm hover:shadow-warm-hover transition-all duration-300 flex flex-col justify-between"
              >
                <div className="space-y-5">
                  
                  {/* Branch Header */}
                  <div className="flex items-start justify-between gap-4 pb-4 border-b border-gold/20">
                    <div>
                      <span className="text-xs font-bold text-maroon uppercase tracking-wider bg-gold/20 px-2.5 py-1 rounded-md">
                        {branch.id === 'satana' ? 'Main Branch Satana' : 'Taharabad Branch'}
                      </span>
                      <h3 className="text-2xl font-extrabold text-chocolate mt-2">
                        {name}
                      </h3>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-chocolate text-gold flex items-center justify-center shrink-0 shadow">
                      <Building2 className="w-6 h-6" />
                    </div>
                  </div>

                  {/* Address */}
                  <div className="flex items-start gap-3 text-chocolate/85">
                    <MapPin className="w-5 h-5 text-maroon shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-chocolate/50 uppercase">{t.contact.infoLocation}</div>
                      <div className="text-base font-semibold">{address}</div>
                    </div>
                  </div>

                  {/* Phone Numbers (Clickable tel: links) */}
                  <div className="flex items-start gap-3 text-chocolate/85">
                    <Phone className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-chocolate/50 uppercase">{t.contact.infoCall}</div>
                      <div className="flex flex-wrap items-center gap-3 mt-1">
                        {branch.phones.map((phone, idx) => (
                          <a
                            key={idx}
                            href={branch.phoneLinks[idx]}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cream hover:bg-gold/20 text-chocolate font-bold text-sm border border-gold/30 transition"
                          >
                            <Phone className="w-3.5 h-3.5 text-maroon" />
                            <span>{phone}</span>
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Opening Hours */}
                  <div className="flex items-start gap-3 text-chocolate/85">
                    <Clock className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-chocolate/50 uppercase">{t.contact.infoTime}</div>
                      <div className="text-base font-semibold text-emerald-700">{opening}</div>
                    </div>
                  </div>

                </div>

                {/* Branch CTAs */}
                <div className="pt-6 mt-6 border-t border-gold/20 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={branch.phoneLinks[0]}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-chocolate text-gold-light font-bold text-sm hover:bg-chocolate-light transition shadow-sm"
                  >
                    <Phone className="w-4 h-4 text-gold" />
                    <span>{t.branches.callBtn}</span>
                  </a>

                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition shadow-sm"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.branches.whatsappBtn}</span>
                  </a>

                  <a
                    href={branch.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-cream-dark text-chocolate font-bold text-sm hover:bg-gold/20 border border-gold/40 transition shadow-sm"
                  >
                    <Navigation className="w-4 h-4 text-maroon" />
                    <span>{t.branches.directionsBtn}</span>
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
