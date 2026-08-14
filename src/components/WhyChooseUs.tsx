import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, ShieldCheck, Layers, HeartHandshake, MapPin, Clock } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const { t } = useLanguage();

  const cards = [
    {
      icon: Sparkles,
      title: t.whyChoose.card1Title,
      desc: t.whyChoose.card1Desc,
    },
    {
      icon: ShieldCheck,
      title: t.whyChoose.card2Title,
      desc: t.whyChoose.card2Desc,
    },
    {
      icon: Layers,
      title: t.whyChoose.card3Title,
      desc: t.whyChoose.card3Desc,
    },
    {
      icon: HeartHandshake,
      title: t.whyChoose.card4Title,
      desc: t.whyChoose.card4Desc,
    },
    {
      icon: MapPin,
      title: t.whyChoose.card5Title,
      desc: t.whyChoose.card5Desc,
    },
    {
      icon: Clock,
      title: t.whyChoose.card6Title,
      desc: t.whyChoose.card6Desc,
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-cream-light relative border-b border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 text-maroon text-xs font-bold uppercase tracking-wider border border-gold/30">
            <span>खास वैशिष्ट्ये</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-chocolate tracking-tight">
            {t.whyChoose.title}
          </h2>

          <p className="text-base sm:text-lg text-chocolate/80 font-medium">
            {t.whyChoose.subtitle}
          </p>
        </div>

        {/* 6 Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {cards.map((card, idx) => {
            const IconComponent = card.icon;
            return (
              <div
                key={idx}
                className="bg-cream rounded-2xl p-6 sm:p-8 border border-gold/30 shadow-warm hover:shadow-warm-hover hover:-translate-y-1 transition-all duration-300 relative group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-maroon text-gold-light flex items-center justify-center mb-6 shadow group-hover:scale-110 transition-transform">
                  <IconComponent className="w-7 h-7" />
                </div>

                <h3 className="text-xl font-extrabold text-chocolate group-hover:text-maroon transition-colors mb-2">
                  {card.title}
                </h3>

                <p className="text-sm text-chocolate/75 leading-relaxed font-medium">
                  {card.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
