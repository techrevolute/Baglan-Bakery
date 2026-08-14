import React from 'react';
import { Product } from '../data/products';
import { useLanguage } from '../context/LanguageContext';
import { PhoneCall, MessageCircle, Sparkles } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onSelectProduct }) => {
  const { language, t } = useLanguage();

  const isMarathi = language === 'mr';
  const name = isMarathi ? product.nameMr : product.nameEn;
  const description = isMarathi ? product.descriptionMr : product.descriptionEn;
  const badge = isMarathi ? product.badgeMr : product.badgeEn;

  return (
    <div
      onClick={() => onSelectProduct(product)}
      className="group bg-cream-light rounded-2xl border border-gold/30 shadow-warm hover:shadow-warm-hover hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Card Header Image */}
        <div className="relative h-48 sm:h-52 w-full bg-cream overflow-hidden border-b border-gold/20 flex items-center justify-center p-2">
          <img
            src={product.image}
            alt={isMarathi ? product.altMr : product.altEn}
            className="h-full w-full object-contain group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />

          {badge && (
            <div className="absolute top-3 left-3 bg-maroon/90 text-gold-light text-[11px] font-bold px-2.5 py-1 rounded-full shadow border border-gold/40 backdrop-blur-sm">
              {badge}
            </div>
          )}

          <div className="absolute top-3 right-3 bg-chocolate/80 text-white text-[10px] font-semibold px-2 py-0.5 rounded-md backdrop-blur-sm">
            {product.category.toUpperCase()}
          </div>
        </div>

        {/* Card Body */}
        <div className="p-4 sm:p-5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-extrabold text-lg sm:text-xl text-chocolate group-hover:text-maroon transition-colors line-clamp-1">
                {name}
              </h3>
              <p className="text-xs text-chocolate/60 font-semibold font-english">
                {isMarathi ? product.nameEn : product.nameMr}
              </p>
            </div>
          </div>

          <p className="mt-2 text-xs sm:text-sm text-chocolate/75 line-clamp-2 font-medium">
            {description}
          </p>
        </div>
      </div>

      {/* Card Footer */}
      <div className="px-4 pb-4 sm:px-5 sm:pb-5 pt-0">
        <div className="mb-3 py-1.5 px-3 rounded-lg bg-gold/15 text-chocolate-dark text-xs font-bold text-center border border-gold/30 flex items-center justify-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-gold shrink-0" />
          <span>{t.products.contactForPrice}</span>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            onSelectProduct(product);
          }}
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl bg-chocolate text-gold-light font-bold text-sm hover:bg-maroon hover:text-white transition-all shadow-sm group-hover:shadow"
        >
          <MessageCircle className="w-4 h-4 text-gold" />
          <span>{t.products.enquireBtn}</span>
        </button>
      </div>
    </div>
  );
};
