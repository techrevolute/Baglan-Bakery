import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export type CategoryFilter = 'all' | 'bread' | 'khari' | 'toast' | 'butter' | 'cakes' | 'snacks' | 'others';

interface ProductCategoriesProps {
  selectedCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
}

export const ProductCategories: React.FC<ProductCategoriesProps> = ({
  selectedCategory,
  onSelectCategory,
}) => {
  const { t } = useLanguage();

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: t.products.filterAll },
    { id: 'bread', label: t.products.filterBread },
    { id: 'khari', label: t.products.filterKhari },
    { id: 'toast', label: t.products.filterToast },
    { id: 'butter', label: t.products.filterButter },
    { id: 'cakes', label: t.products.filterCakes },
    { id: 'snacks', label: t.products.filterSnacks },
    { id: 'others', label: t.products.filterOthers },
  ];

  return (
    <div className="w-full overflow-x-auto no-scrollbar py-2">
      <div className="flex items-center justify-start md:justify-center space-x-2 md:space-x-3 min-w-max px-2">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-4 py-2 rounded-full font-bold text-sm transition-all duration-300 whitespace-nowrap shadow-sm ${
              selectedCategory === cat.id
                ? 'bg-maroon text-white scale-105 shadow-md border-2 border-gold/50'
                : 'bg-cream-light text-chocolate hover:bg-cream-dark border border-gold/30'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>
    </div>
  );
};
