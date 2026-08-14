import React, { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import { TopBar } from './components/TopBar';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustHighlights } from './components/TrustHighlights';
import { About } from './components/About';
import { ProductGrid } from './components/ProductGrid';
import { WhyChooseUs } from './components/WhyChooseUs';
import { BranchSection } from './components/BranchSection';
import { MapSection } from './components/MapSection';
import { CakeSection } from './components/CakeSection';
import { GallerySection } from './components/GallerySection';
import { CustomerExperience } from './components/CustomerExperience';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { WhatsAppModal } from './components/WhatsAppModal';
import { MobileStickyBar } from './components/MobileStickyBar';

export const AppContent: React.FC = () => {
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);

  const openWhatsAppModal = () => setIsWhatsAppModalOpen(true);
  const closeWhatsAppModal = () => setIsWhatsAppModalOpen(false);

  return (
    <div className="min-h-screen flex flex-col bg-cream-light text-chocolate selection:bg-gold selection:text-chocolate-dark font-devanagari">
      {/* 1. Announcement Bar */}
      <TopBar />

      {/* 2. Sticky Navbar */}
      <Navbar onOpenWhatsAppModal={openWhatsAppModal} />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 3. Hero Section */}
        <Hero onOpenWhatsAppModal={openWhatsAppModal} />

        {/* 4. Trust Highlights */}
        <TrustHighlights />

        {/* 5. About Section */}
        <About />

        {/* 6. Product Categories & Grid */}
        <ProductGrid />

        {/* 7. Why Choose Us */}
        <WhyChooseUs />

        {/* 8. Branches */}
        <BranchSection />

        {/* 9. Satana Map Card */}
        <MapSection />

        {/* 10. Cake Special Occasions */}
        <CakeSection onOpenWhatsAppModal={openWhatsAppModal} />

        {/* 11. Gallery */}
        <GallerySection />

        {/* 12. Emotional Brand Experience */}
        <CustomerExperience />

        {/* 13. Contact & Enquiry */}
        <ContactSection />
      </main>

      {/* 14. Footer */}
      <Footer />

      {/* Floating Action Elements */}
      <WhatsAppModal isOpen={isWhatsAppModalOpen} onClose={closeWhatsAppModal} />
      <MobileStickyBar onOpenWhatsAppModal={openWhatsAppModal} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
