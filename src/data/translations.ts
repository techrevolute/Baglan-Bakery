export type Language = 'mr' | 'en';

export interface TranslationSchema {
  topBar: {
    announcement: string;
  };
  nav: {
    home: string;
    about: string;
    products: string;
    branches: string;
    gallery: string;
    contact: string;
    callNow: string;
    whatsapp: string;
  };
  hero: {
    brandName: string;
    tagline: string;
    supportingText: string;
    exploreBtn: string;
    contactBtn: string;
    whatsappBtn: string;
  };
  highlights: {
    fresh: { title: string; desc: string };
    timing: { title: string; desc: string };
    branches: { title: string; desc: string };
    trust: { title: string; desc: string };
  };
  about: {
    title: string;
    subtitle: string;
    p1: string;
    p2: string;
    badge1: string;
    badge2: string;
  };
  products: {
    title: string;
    subtitle: string;
    filterAll: string;
    filterBread: string;
    filterKhari: string;
    filterToast: string;
    filterButter: string;
    filterCakes: string;
    filterSnacks: string;
    filterOthers: string;
    contactForPrice: string;
    enquireBtn: string;
    modalAvailability: string;
    modalCallBtn: string;
    modalWhatsappBtn: string;
  };
  whyChoose: {
    title: string;
    subtitle: string;
    card1Title: string;
    card1Desc: string;
    card2Title: string;
    card2Desc: string;
    card3Title: string;
    card3Desc: string;
    card4Title: string;
    card4Desc: string;
    card5Title: string;
    card5Desc: string;
    card6Title: string;
    card6Desc: string;
  };
  branches: {
    title: string;
    subtitle: string;
    openingTimeLabel: string;
    callBtn: string;
    whatsappBtn: string;
    directionsBtn: string;
    satanaMapTitle: string;
    satanaMapSubtitle: string;
    openInMapsBtn: string;
  };
  cakes: {
    title: string;
    description: string;
    ctaBtn: string;
  };
  gallery: {
    title: string;
    subtitle: string;
  };
  customerExp: {
    quote: string;
    subquote: string;
  };
  contact: {
    title: string;
    subtitle: string;
    infoCall: string;
    infoWhatsapp: string;
    infoLocation: string;
    infoTime: string;
    formName: string;
    formPhone: string;
    formProduct: string;
    formProductPlaceholder: string;
    formMessage: string;
    formSubmit: string;
    successTitle: string;
    successDesc: string;
    phoneError: string;
    nameError: string;
  };
  whatsappModal: {
    title: string;
    taharabadBtn: string;
    satanaBtn: string;
    closeBtn: string;
  };
  mobileBar: {
    call: string;
    whatsapp: string;
    directions: string;
  };
  footer: {
    brandDesc: string;
    quickLinks: string;
    contactInfo: string;
    openingHours: string;
    openFrom: string;
    fssaiNotice: string;
    copyright: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  mr: {
    topBar: {
      announcement: "आजची ताजी बेकरी उत्पादने • सकाळी 7:00 वाजल्यापासून उपलब्ध",
    },
    nav: {
      home: "मुख्यपृष्ठ",
      about: "आमच्याबद्दल",
      products: "उत्पादने",
      branches: "आमच्या शाखा",
      gallery: "गॅलरी",
      contact: "संपर्क",
      callNow: "कॉल करा",
      whatsapp: "WhatsApp",
    },
    hero: {
      brandName: "न्यू बागलाण बेकरी",
      tagline: "ताहाराबाद आणि सटाणा परिसरातील दर्जेदार आणि ताज्या बेकरी पदार्थांसाठी विश्वासार्ह नाव!",
      supportingText: "सकाळच्या चहापासून ते खास प्रसंगांपर्यंत, तुमच्या प्रत्येक क्षणासाठी ताज्या आणि स्वादिष्ट बेकरी पदार्थांची साथ.",
      exploreBtn: "उत्पादने पहा",
      contactBtn: "आमच्याशी संपर्क करा",
      whatsappBtn: "WhatsApp वर चौकशी करा",
    },
    highlights: {
      fresh: { title: "🍞 ताजे बेकरी पदार्थ", desc: "दररोज ताजे आणि स्वादिष्ट" },
      timing: { title: "⏰ सकाळी 7:00 पासून", desc: "दुकान सकाळी 7 वाजता सुरू" },
      branches: { title: "📍 2 शाखा", desc: "ताहाराबाद आणि सटाणा" },
      trust: { title: "❤️ विश्वासाची सेवा", desc: "स्थानिक ग्राहकांचा विश्वास" },
    },
    about: {
      title: "आमच्याबद्दल",
      subtitle: "दर्जा आणि ताजेपणाची गौरवशाली परंपरा",
      p1: "न्यू बागलाण बेकरी ही ताहाराबाद आणि सटाणा परिसरातील ग्राहकांसाठी ताजे, दर्जेदार आणि स्वादिष्ट बेकरी पदार्थ उपलब्ध करून देणारी विश्वासार्ह बेकरी आहे.",
      p2: "ब्रेड, खारी, जिरा बटर, नानकटाई, टोस्ट, केक, डोनट्स, नान आणि इतर विविध बेकरी पदार्थांसह रोजच्या गरजेपासून खास प्रसंगांपर्यंत आम्ही तुमच्या सेवेत आहोत.",
      badge1: "100% शुद्ध गव्हाचा आटा उत्पादने उपलब्ध",
      badge2: "FSSAI प्रमाणित उच्च गुणवत्ता",
    },
    products: {
      title: "आमचे लोकप्रिय पदार्थ",
      subtitle: "दररोज ताजे तयार केलेले शुद्ध आणि रुचकर बेकरी पदार्थ",
      filterAll: "सर्व",
      filterBread: "ब्रेड",
      filterKhari: "खारी",
      filterToast: "टोस्ट",
      filterButter: "बटर",
      filterCakes: "केक",
      filterSnacks: "स्नॅक्स",
      filterOthers: "इतर",
      contactForPrice: "किंमतीसाठी संपर्क करा",
      enquireBtn: "चौकशी करा",
      modalAvailability: "दररोज सकाळी 7:00 वाजल्यापासून दुकानात उपलब्ध",
      modalCallBtn: "थेट कॉल करा",
      modalWhatsappBtn: "WhatsApp वर चौकशी करा",
    },
    whyChoose: {
      title: "न्यू बागलाण बेकरी का?",
      subtitle: "तुमच्या पसंतीची 6 मुख्य कारणे",
      card1Title: "ताजेपणा",
      card1Desc: "दररोज सकाळी ताज्या साहित्यापासून बनवलेले गरम व ताजे बेकरी पदार्थ.",
      card2Title: "दर्जेदार उत्पादने",
      card2Desc: "उच्च दर्जाचे गव्हाचे पीठ, बटर आणि शुद्ध घटकांचा वापर.",
      card3Title: "विविध प्रकार",
      card3Desc: "ब्रेड, खारी, टोस्ट, नानकटाई ते स्पेशल केक पर्यंत सर्वकाही एकाच छताखाली.",
      card4Title: "स्थानिक विश्वास",
      card4Desc: "ताहाराबाद व सटाणा परिसरातील हजारो कुटुंबांचा वर्षानुवर्षांचा विश्वास.",
      card5Title: "दोन सोयीस्कर शाखा",
      card5Desc: "ताहाराबाद आणि सटाणा (60 फूटी रोड) येथे सहज उपलब्ध.",
      card6Title: "दररोज सकाळपासून सेवा",
      card6Desc: "सकाळी 7:00 वाजल्यापासून ग्राहकांच्या सेवेत तत्पर.",
    },
    branches: {
      title: "आमच्या शाखा",
      subtitle: "ताहाराबाद आणि सटाणा येथे तुमच्या सेवेत",
      openingTimeLabel: "सकाळी 7:00 वाजता सुरू",
      callBtn: "कॉल करा",
      whatsappBtn: "WhatsApp",
      directionsBtn: "मार्ग पहा",
      satanaMapTitle: "सटाणा शाखेचे लोकेशन",
      satanaMapSubtitle: "60 फूटी रोड, अपेक्स हॉस्पिटलजवळ, सटाणा – 423301",
      openInMapsBtn: "Google Maps मध्ये उघडा",
    },
    cakes: {
      title: "तुमच्या खास क्षणांसाठी",
      description: "वाढदिवस, वर्धापनदिन आणि इतर खास प्रसंगांसाठी केक व बेकरी पदार्थांसाठी आमच्याशी संपर्क करा.",
      ctaBtn: "केकसाठी चौकशी करा",
    },
    gallery: {
      title: "बेकरी गॅलरी",
      subtitle: "आमची अस्सल उत्पादने आणि पॅकेजिंगची झलक",
    },
    customerExp: {
      quote: "सकाळच्या चहापासून ते खास प्रसंगांपर्यंत...",
      subquote: "न्यू बागलाण बेकरी तुमच्या सेवेत!",
    },
    contact: {
      title: "आमच्याशी संपर्क करा",
      subtitle: "ऑर्डर किंवा चौकशीसाठी आम्हाला थेट मेसेज किंवा कॉल करा",
      infoCall: "फोन नंबर",
      infoWhatsapp: "WhatsApp",
      infoLocation: "पत्ता / शाखा",
      infoTime: "वेळ",
      formName: "नाव",
      formPhone: "मोबाईल नंबर",
      formProduct: "पदार्थ निवडा (पर्यायी)",
      formProductPlaceholder: "-- पदार्थ निवडा --",
      formMessage: "तुमचा संदेश",
      formSubmit: "चौकशी पाठवा (WhatsApp)",
      successTitle: "चौकशी संदेश तयार!",
      successDesc: "तुम्हाला WhatsApp वर रीडायरेक्ट केले जात आहे...",
      phoneError: "कृपया 10 अंकी वैध मोबाईल नंबर प्रविष्ट करा.",
      nameError: "कृपया तुमचे नाव प्रविष्ट करा.",
    },
    whatsappModal: {
      title: "शाखा निवडा",
      taharabadBtn: "ताहाराबाद शाखेशी WhatsApp वर संपर्क",
      satanaBtn: "सटाणा शाखेशी WhatsApp वर संपर्क",
      closeBtn: "बंद करा",
    },
    mobileBar: {
      call: "कॉल करा",
      whatsapp: "WhatsApp",
      directions: "मार्ग पहा",
    },
    footer: {
      brandDesc: "ताहाराबाद आणि सटाणा परिसरातील ताज्या आणि दर्जेदार बेकरी पदार्थांचे विश्वासार्ह नाव.",
      quickLinks: "महत्वाच्या लिंक्स",
      contactInfo: "संपर्क माहिती",
      openingHours: "वेळ",
      openFrom: "दररोज सकाळी 7:00 वाजल्यापासून",
      fssaiNotice: "FSSAI प्रमाणित बेकरी • Lic No. 2520600319859789",
      copyright: "© 2026 न्यू बागलाण बेकरी. सर्व हक्क सुरक्षित.",
    },
  },

  en: {
    topBar: {
      announcement: "Fresh Bakery Products Every Day • Open from 7:00 AM",
    },
    nav: {
      home: "Home",
      about: "About",
      products: "Products",
      branches: "Branches",
      gallery: "Gallery",
      contact: "Contact",
      callNow: "Call Now",
      whatsapp: "WhatsApp",
    },
    hero: {
      brandName: "New Baglan Bakery",
      tagline: "A trusted name for fresh and quality bakery products in Taharabad and Satana.",
      supportingText: "From your morning tea to special occasions, enjoy fresh and delicious bakery products made for every moment.",
      exploreBtn: "Explore Products",
      contactBtn: "Contact Us",
      whatsappBtn: "Chat on WhatsApp",
    },
    highlights: {
      fresh: { title: "🍞 Fresh Bakery Products", desc: "Fresh and delicious every day" },
      timing: { title: "⏰ Open From 7:00 AM", desc: "Start your day with fresh bakery products" },
      branches: { title: "📍 2 Branches", desc: "Taharabad & Satana" },
      trust: { title: "❤️ Trusted Local Bakery", desc: "Serving customers with care" },
    },
    about: {
      title: "About New Baglan Bakery",
      subtitle: "A Tradition of Taste & Unmatched Freshness",
      p1: "New Baglan Bakery is a trusted local bakery serving customers across Taharabad and Satana with fresh, quality and delicious bakery products.",
      p2: "From everyday favorites such as bread, khari, jeera butter and toast to cakes and special-occasion treats, we offer a wide variety of bakery products for every moment.",
      badge1: "100% Pure Whole Wheat Flour Products Available",
      badge2: "FSSAI Certified Quality Assurance",
    },
    products: {
      title: "Our Popular Products",
      subtitle: "Freshly prepared every morning with traditional recipes",
      filterAll: "All",
      filterBread: "Bread",
      filterKhari: "Khari",
      filterToast: "Toast",
      filterButter: "Butter",
      filterCakes: "Cakes",
      filterSnacks: "Snacks",
      filterOthers: "Others",
      contactForPrice: "Contact for Price",
      enquireBtn: "Enquire Now",
      modalAvailability: "Available daily in store from 7:00 AM",
      modalCallBtn: "Call Bakery Directly",
      modalWhatsappBtn: "Chat on WhatsApp",
    },
    whyChoose: {
      title: "Why Choose New Baglan Bakery?",
      subtitle: "6 reasons why our local community trusts us",
      card1Title: "Freshness",
      card1Desc: "Baked hot and fresh every single morning using premium ingredients.",
      card2Title: "Quality Products",
      card2Desc: "Crafted with pure wheat flour, butter and high quality standards.",
      card3Title: "Wide Variety",
      card3Desc: "From tea-time khari and toast to special celebration cakes under one roof.",
      card4Title: "Trusted Locally",
      card4Desc: "Serving families across Satana & Taharabad with love and reliability.",
      card5Title: "Two Convenient Locations",
      card5Desc: "Easily accessible branches in Taharabad and Satana (60 Futi Road).",
      card6Title: "Serving From 7 AM",
      card6Desc: "Ready early in the morning for your daily tea time and breakfast.",
    },
    branches: {
      title: "Our Branches",
      subtitle: "Visit your nearest branch in Taharabad or Satana",
      openingTimeLabel: "Opens at 7:00 AM",
      callBtn: "Call Now",
      whatsappBtn: "WhatsApp",
      directionsBtn: "Get Directions",
      satanaMapTitle: "Satana Branch Location",
      satanaMapSubtitle: "60 Futi Road, Near Apex Hospital, Satana – 423301",
      openInMapsBtn: "Open in Google Maps",
    },
    cakes: {
      title: "For Your Special Moments",
      description: "Cakes and bakery treats for birthdays, anniversaries and special occasions.",
      ctaBtn: "Enquire About Cakes",
    },
    gallery: {
      title: "Bakery Gallery",
      subtitle: "A glimpse of our authentic products & packaging",
    },
    customerExp: {
      quote: "From your morning tea to your special moments...",
      subquote: "New Baglan Bakery is here to serve you!",
    },
    contact: {
      title: "Get In Touch",
      subtitle: "Send us a direct message or call for orders and enquiries",
      infoCall: "Phone Numbers",
      infoWhatsapp: "WhatsApp Support",
      infoLocation: "Branch Locations",
      infoTime: "Opening Hours",
      formName: "Your Name",
      formPhone: "Mobile Number",
      formProduct: "Select Product (Optional)",
      formProductPlaceholder: "-- Select Product --",
      formMessage: "Your Message",
      formSubmit: "Send Enquiry (WhatsApp)",
      successTitle: "Enquiry Prepared!",
      successDesc: "Redirecting you to WhatsApp...",
      phoneError: "Please enter a valid 10-digit mobile number.",
      nameError: "Please enter your name.",
    },
    whatsappModal: {
      title: "Select Branch",
      taharabadBtn: "Contact Taharabad Branch on WhatsApp",
      satanaBtn: "Contact Satana Branch on WhatsApp",
      closeBtn: "Close",
    },
    mobileBar: {
      call: "Call Now",
      whatsapp: "WhatsApp",
      directions: "Directions",
    },
    footer: {
      brandDesc: "Your trusted local bakery in Taharabad & Satana serving fresh and delicious baked treats daily.",
      quickLinks: "Quick Links",
      contactInfo: "Contact Details",
      openingHours: "Timings",
      openFrom: "Open daily from 7:00 AM",
      fssaiNotice: "FSSAI Certified Bakery • Lic No. 2520600319859789",
      copyright: "© 2026 New Baglan Bakery. All Rights Reserved.",
    },
  },
};
