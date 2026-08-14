import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const TrustHighlights: React.FC = () => {
  const { t } = useLanguage();

  const highlights = [
    {
      icon: '🍞',
      title: t.highlights.fresh.title,
      desc: t.highlights.fresh.desc,
    },
    {
      icon: '⏰',
      title: t.highlights.timing.title,
      desc: t.highlights.timing.desc,
    },
    {
      icon: '📍',
      title: t.highlights.branches.title,
      desc: t.highlights.branches.desc,
    },
    {
      icon: '❤️',
      title: t.highlights.trust.title,
      desc: t.highlights.trust.desc,
    },
  ];

  return (
    <section className="bg-cream py-8 border-b border-gold/20 relative z-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="bg-cream-light rounded-2xl p-5 border border-gold/30 shadow-warm hover:shadow-warm-hover hover:-translate-y-1 transition-all duration-300 flex items-start space-x-4"
            >
              <div className="text-3xl p-2.5 rounded-xl bg-gold/15 shrink-0">
                {item.icon}
              </div>
              <div>
                <h3 className="font-bold text-chocolate text-base sm:text-lg leading-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-chocolate/70 mt-1 font-medium">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
