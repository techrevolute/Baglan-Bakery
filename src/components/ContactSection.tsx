import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { products } from '../data/products';
import { Phone, MessageCircle, MapPin, Clock, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { language, t } = useLanguage();
  const isMarathi = language === 'mr';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedProduct, setSelectedProduct] = useState('');
  const [message, setMessage] = useState('');
  const [branchChoice, setBranchChoice] = useState<'satana' | 'taharabad'>('satana');

  const [errorMessage, setErrorMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage(t.contact.nameError);
      return;
    }

    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length < 10) {
      setErrorMessage(t.contact.phoneError);
      return;
    }

    // Build WhatsApp enquiry string
    const prodName = selectedProduct ? (isMarathi ? products.find(p => p.id === selectedProduct)?.nameMr : products.find(p => p.id === selectedProduct)?.nameEn) : '';
    
    let text = isMarathi
      ? `नमस्कार न्यू बागलाण बेकरी,\n\nमी वेबसाईट वरून संपर्क करत आहे:\n👤 नाव: ${name}\n📞 मोबाईल: ${cleanPhone}`
      : `Hello New Baglan Bakery,\n\nI am contacting from your website:\n👤 Name: ${name}\n📞 Phone: ${cleanPhone}`;

    if (prodName) {
      text += isMarathi ? `\n🍞 पदार्थ: ${prodName}` : `\n🍞 Product: ${prodName}`;
    }

    if (message.trim()) {
      text += isMarathi ? `\n💬 संदेश: ${message}` : `\n💬 Message: ${message}`;
    }

    const targetNum = branchChoice === 'taharabad' ? '919970619109' : '919766939109';
    const waUrl = `https://wa.me/${targetNum}?text=${encodeURIComponent(text)}`;

    setSubmitted(true);

    // Redirect to WhatsApp after short feedback delay
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 800);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-cream relative border-b border-gold/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-gold/15 text-maroon text-xs font-bold uppercase tracking-wider border border-gold/30">
            <MessageCircle className="w-3.5 h-3.5" />
            <span>ऑर्डर व चौकशी</span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-chocolate tracking-tight">
            {t.contact.title}
          </h2>

          <p className="text-base sm:text-lg text-chocolate/80 font-medium">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Quick Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Phone Card */}
            <div className="bg-cream-light rounded-2xl p-6 border border-gold/30 shadow-warm flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-chocolate text-gold flex items-center justify-center shrink-0 shadow">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-chocolate text-base">{t.contact.infoCall}</h4>
                <div className="mt-1 space-y-1 text-sm font-semibold text-chocolate/80">
                  <div>ताहाराबाद: <a href="tel:+912555242109" className="hover:text-maroon underline">02555-242109</a> / <a href="tel:+919970619109" className="hover:text-maroon underline">9970619109</a></div>
                  <div>सटाणा: <a href="tel:+919766939109" className="hover:text-maroon underline">9766939109</a> / <a href="tel:+919921091092" className="hover:text-maroon underline">9921091092</a></div>
                </div>
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="bg-cream-light rounded-2xl p-6 border border-gold/30 shadow-warm flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-chocolate text-base">{t.contact.infoWhatsapp}</h4>
                <p className="text-xs text-chocolate/70 font-medium mt-0.5">
                  शाखा सटाणा (9766939109) &amp; ताहाराबाद (9970619109)
                </p>
                <a
                  href="https://wa.me/919766939109?text=Hello%20New%20Baglan%20Bakery"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 underline"
                >
                  <span>थेट WhatsApp वर चॅट करा</span>
                </a>
              </div>
            </div>

            {/* Location Card */}
            <div className="bg-cream-light rounded-2xl p-6 border border-gold/30 shadow-warm flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-maroon text-gold-light flex items-center justify-center shrink-0 shadow">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-chocolate text-base">{t.contact.infoLocation}</h4>
                <p className="text-xs sm:text-sm text-chocolate/80 font-medium mt-1">
                  1. ताहाराबाद (मुख्य रस्ता)<br />
                  2. 60 फूटी रोड, अपेक्स हॉस्पिटलजवळ, सटाणा – 423301
                </p>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="bg-cream-light rounded-2xl p-6 border border-gold/30 shadow-warm flex items-start space-x-4">
              <div className="w-12 h-12 rounded-xl bg-gold/20 text-maroon flex items-center justify-center shrink-0 shadow">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-chocolate text-base">{t.contact.infoTime}</h4>
                <p className="text-sm font-semibold text-emerald-700 mt-1">
                  {t.footer.openFrom}
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive WhatsApp Form */}
          <div className="lg:col-span-7">
            <div className="bg-cream-light rounded-3xl p-6 sm:p-8 border-2 border-gold/40 shadow-warm">
              
              <h3 className="text-2xl font-extrabold text-chocolate mb-6">
                {isMarathi ? 'ऑनलाइन चौकशी फॉर्म' : 'Online Enquiry Form'}
              </h3>

              {errorMessage && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-semibold flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
                  <span>{errorMessage}</span>
                </div>
              )}

              {submitted ? (
                <div className="py-8 text-center space-y-4 animate-fadeIn">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-extrabold text-chocolate">{t.contact.successTitle}</h4>
                  <p className="text-base text-chocolate/80 font-semibold">{t.contact.successDesc}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  
                  {/* Select Branch target */}
                  <div>
                    <label className="block text-xs font-bold text-chocolate uppercase tracking-wider mb-2">
                      {isMarathi ? 'शाखा निवडा' : 'Select Branch'}
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setBranchChoice('satana')}
                        className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold border transition ${
                          branchChoice === 'satana'
                            ? 'bg-maroon text-white border-maroon shadow'
                            : 'bg-cream text-chocolate border-gold/30 hover:bg-gold/10'
                        }`}
                      >
                        सटाणा (Satana)
                      </button>
                      <button
                        type="button"
                        onClick={() => setBranchChoice('taharabad')}
                        className={`py-2.5 px-4 rounded-xl text-xs sm:text-sm font-bold border transition ${
                          branchChoice === 'taharabad'
                            ? 'bg-maroon text-white border-maroon shadow'
                            : 'bg-cream text-chocolate border-gold/30 hover:bg-gold/10'
                        }`}
                      >
                        ताहाराबाद (Taharabad)
                      </button>
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold text-chocolate uppercase tracking-wider mb-1.5">
                      {t.contact.formName} *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={isMarathi ? 'तुमचे पूर्ण नाव प्रविष्ट करा' : 'Enter your full name'}
                      className="w-full px-4 py-3 rounded-xl bg-cream border border-gold/40 text-chocolate focus:outline-none focus:ring-2 focus:ring-maroon font-medium text-sm"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold text-chocolate uppercase tracking-wider mb-1.5">
                      {t.contact.formPhone} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10 digit mobile number (eg. 9766939109)"
                      className="w-full px-4 py-3 rounded-xl bg-cream border border-gold/40 text-chocolate focus:outline-none focus:ring-2 focus:ring-maroon font-medium text-sm"
                    />
                  </div>

                  {/* Select Product */}
                  <div>
                    <label className="block text-xs font-bold text-chocolate uppercase tracking-wider mb-1.5">
                      {t.contact.formProduct}
                    </label>
                    <select
                      value={selectedProduct}
                      onChange={(e) => setSelectedProduct(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-cream border border-gold/40 text-chocolate focus:outline-none focus:ring-2 focus:ring-maroon font-medium text-sm"
                    >
                      <option value="">{t.contact.formProductPlaceholder}</option>
                      {products.map((p) => (
                        <option key={p.id} value={p.id}>
                          {isMarathi ? p.nameMr : p.nameEn}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-chocolate uppercase tracking-wider mb-1.5">
                      {t.contact.formMessage}
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={isMarathi ? 'ऑर्डर किंवा उत्पादनाबद्दल काय विचारायचे आहे?' : 'Write your enquiry or order query'}
                      className="w-full px-4 py-3 rounded-xl bg-cream border border-gold/40 text-chocolate focus:outline-none focus:ring-2 focus:ring-maroon font-medium text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base shadow-lg transition-all"
                  >
                    <Send className="w-5 h-5" />
                    <span>{t.contact.formSubmit}</span>
                  </button>

                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
