import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { LanguageToggle } from './LanguageToggle';
import { Phone, MessageCircle, Menu, X, Wheat } from 'lucide-react';

interface NavbarProps {
  onOpenWhatsAppModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenWhatsAppModal }) => {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.nav.home, href: '#home' },
    { name: t.nav.about, href: '#about' },
    { name: t.nav.products, href: '#products' },
    { name: t.nav.branches, href: '#branches' },
    { name: t.nav.gallery, href: '#gallery' },
    { name: t.nav.contact, href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-warm py-2 border-b border-gold/20'
          : 'bg-cream py-3 border-b border-gold/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Left Brand / Logo */}
          <a href="#home" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 rounded-full bg-gradient-maroon p-1 shadow-md group-hover:scale-105 transition-transform flex items-center justify-center shrink-0 border-2 border-gold">
              <span className="text-white font-extrabold text-xs text-center leading-tight">
                बागलाण<br/><span className="text-gold text-[9px] font-normal">बेकरी</span>
              </span>
            </div>
            <div>
              <div className="font-extrabold text-lg md:text-xl text-maroon tracking-wide group-hover:text-gold-dark transition-colors flex items-center gap-1">
                न्यू बागलाण बेकरी
                <Wheat className="w-4 h-4 text-gold shrink-0 hidden sm:inline-block" />
              </div>
              <div className="text-xs font-semibold text-chocolate/80 tracking-wider uppercase font-english">
                New Baglan Bakery
              </div>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-chocolate hover:text-maroon font-semibold text-base transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-maroon hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="hidden lg:flex items-center space-x-4">
            <LanguageToggle />

            <a
              href="tel:+919766939109"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-chocolate text-gold-light hover:bg-maroon hover:text-white font-medium text-xs shadow-sm transition-all duration-300"
              aria-label="Call Now"
            >
              <Phone className="w-3.5 h-3.5 text-gold" />
              <span>{t.nav.callNow}</span>
            </a>

            <button
              onClick={onOpenWhatsAppModal}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs shadow-sm transition-all duration-300"
              aria-label="WhatsApp Enquiry"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{t.nav.whatsapp}</span>
            </button>
          </div>

          {/* Mobile Menu & Language Toggle button */}
          <div className="flex items-center space-x-2 lg:hidden">
            <LanguageToggle className="scale-90" />

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-cream-dark text-chocolate hover:text-maroon focus:outline-none"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-cream-light border-b border-gold/30 shadow-lg px-4 pt-3 pb-6 animate-fadeIn">
          <nav className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-chocolate font-semibold text-lg hover:text-maroon py-2 border-b border-gold/10"
              >
                {link.name}
              </a>
            ))}

            <div className="pt-3 flex flex-col space-y-2">
              <a
                href="tel:+919766939109"
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-chocolate text-white font-semibold text-sm shadow"
              >
                <Phone className="w-4 h-4 text-gold" />
                <span>{t.nav.callNow}: 9766939109</span>
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenWhatsAppModal();
                }}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 text-white font-semibold text-sm shadow"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.nav.whatsapp}</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
