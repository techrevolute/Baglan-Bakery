import React, { useState } from 'react';
import { galleryItems, GalleryItem } from '../data/gallery';
import { useLanguage } from '../context/LanguageContext';
import { Camera, X, ZoomIn, Wheat } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const { language, t } = useLanguage();
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const isMarathi = language === 'mr';

  return (
    <section id="gallery" className="py-16 md:py-24 bg-cream py-12 border-b border-gold/15 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 text-maroon text-xs font-bold uppercase tracking-wider border border-gold/30">
            <Camera className="w-3.5 h-3.5" />
            <span>अस्सल फोटो गॅलरी</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-chocolate tracking-tight">
            {t.gallery.title}
          </h2>

          <p className="text-base sm:text-lg text-chocolate/80 font-medium">
            {t.gallery.subtitle}
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => {
            const caption = isMarathi ? item.captionMr : item.captionEn;
            return (
              <div
                key={item.id}
                onClick={() => setActiveItem(item)}
                className="group relative rounded-2xl overflow-hidden shadow-warm hover:shadow-warm-hover border-2 border-gold/30 bg-white cursor-pointer transition-all duration-500 hover:-translate-y-1.5"
              >
                <div className="h-64 sm:h-72 w-full bg-cream overflow-hidden flex items-center justify-center p-2">
                  <img
                    src={item.image}
                    alt={caption}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                </div>

                {/* Overlay Hover details */}
                <div className="absolute inset-0 bg-gradient-to-t from-chocolate-dark/90 via-chocolate-dark/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-gold-light bg-maroon px-2 py-0.5 rounded">
                        {item.category}
                      </span>
                      <h4 className="font-extrabold text-base sm:text-lg mt-1 text-cream-light leading-snug">
                        {caption}
                      </h4>
                    </div>
                    <div className="p-2 rounded-full bg-white/20 text-gold-light backdrop-blur-md">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Lightbox Fullscreen Preview Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-chocolate-dark/90 backdrop-blur-md animate-fadeIn"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-cream-light rounded-3xl overflow-hidden border-2 border-gold/40 shadow-2xl p-2 sm:p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-chocolate text-white hover:bg-maroon shadow-md transition-colors"
              aria-label="Close preview"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="max-h-[75vh] flex items-center justify-center bg-cream rounded-2xl p-2">
              <img
                src={activeItem.image}
                alt={isMarathi ? activeItem.captionMr : activeItem.captionEn}
                className="max-h-[70vh] w-auto max-w-full object-contain rounded-xl"
              />
            </div>

            <div className="p-4 text-center">
              <span className="text-xs font-bold uppercase text-maroon bg-gold/20 px-3 py-1 rounded-full">
                {activeItem.category}
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-chocolate mt-2">
                {isMarathi ? activeItem.captionMr : activeItem.captionEn}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
