import React, { useState } from 'react';
import { products, Product } from '../data/products';
import { ProductCard } from './ProductCard';
import { ProductCategories, CategoryFilter } from './ProductCategories';
import { ProductModal } from './ProductModal';
import { useLanguage } from '../context/LanguageContext';
import { Wheat } from 'lucide-react';

export const ProductGrid: React.FC = () => {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter((p) => p.category === selectedCategory);

  return (
    <section id="products" className="py-16 md:py-24 bg-cream py-12 border-b border-gold/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 text-maroon text-xs font-bold uppercase tracking-wider border border-gold/30">
            <Wheat className="w-3.5 h-3.5" />
            <span>न्यू बागलाण बेकरी मेन्यू</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-chocolate tracking-tight">
            {t.products.title}
          </h2>

          <p className="text-base sm:text-lg text-chocolate/80 font-medium">
            {t.products.subtitle}
          </p>
        </div>

        {/* Category Filters */}
        <div className="mb-10">
          <ProductCategories
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {/* Product Cards Grid: Desktop -> 3 or 4 cols, Tablet -> 2 or 3 cols, Mobile -> 2 or 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={setActiveModalProduct}
            />
          ))}
        </div>

      </div>

      {/* Product Detail Modal */}
      <ProductModal
        product={activeModalProduct}
        onClose={() => setActiveModalProduct(null)}
      />
    </section>
  );
};
