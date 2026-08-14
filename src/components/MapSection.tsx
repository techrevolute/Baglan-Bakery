import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { MapPin, ExternalLink, Navigation } from 'lucide-react';

export const MapSection: React.FC = () => {
  const { t } = useLanguage();
  const locationQuery = "Apex Multi Speciality Hospital, 60 Feet Rd, Satana, Maharashtra 423301";
  const mapSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(locationQuery)}`;
  const iframeSrc = `https://maps.google.com/maps?q=${encodeURIComponent(locationQuery)}&t=&z=16&ie=UTF8&iwloc=&output=embed`;

  return (
    <section className="py-12 bg-cream-light border-b border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Header Card */}
        <div className="bg-cream rounded-3xl p-6 md:p-8 border-2 border-gold/30 shadow-warm flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-maroon text-gold-light flex items-center justify-center shrink-0 shadow">
              <MapPin className="w-7 h-7" />
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-chocolate">
                {t.branches.satanaMapTitle}
              </h3>
              <p className="text-sm sm:text-base text-chocolate/80 font-bold mt-0.5">
                📍 60 Feet Road, Near Apex Multi Speciality Hospital, Satana - 423301
              </p>
            </div>
          </div>

          <a
            href={mapSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-chocolate text-gold-light font-bold text-base hover:bg-maroon hover:text-white transition-all shadow-md shrink-0"
          >
            <Navigation className="w-5 h-5 text-gold" />
            <span>{t.branches.openInMapsBtn}</span>
            <ExternalLink className="w-4 h-4 ml-1 opacity-70" />
          </a>

        </div>

        {/* Embedded Interactive Google Map showing Apex Multi Speciality Hospital, 60 Feet Rd Satana */}
        <div className="w-full h-80 sm:h-96 rounded-3xl overflow-hidden border-2 border-gold/40 shadow-warm bg-cream relative">
          <iframe
            title="Satana Branch Apex Hospital 60 Feet Rd Map - New Baglan Bakery"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            src={iframeSrc}
          />
        </div>

      </div>
    </section>
  );
};
