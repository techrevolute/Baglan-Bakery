import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Heart, Coffee, UtensilsCrossed } from 'lucide-react';

export const CustomerExperience: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-16 bg-cream-light border-b border-gold/15 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="inline-flex items-center justify-center p-3 rounded-full bg-gold/20 text-maroon mb-6 shadow-sm border border-gold/40">
          <Coffee className="w-8 h-8" />
        </div>

        <blockquote className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-chocolate leading-tight tracking-tight">
          "{t.customerExp.quote}"
        </blockquote>

        <p className="mt-4 text-xl sm:text-2xl font-bold text-maroon font-devanagari">
          {t.customerExp.subquote}
        </p>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-chocolate/60">
          <UtensilsCrossed className="w-4 h-4 text-gold" />
          <span>ताहाराबाद &amp; सटाणा • Trusted Quality Since Years</span>
          <UtensilsCrossed className="w-4 h-4 text-gold" />
        </div>

      </div>
    </section>
  );
};
