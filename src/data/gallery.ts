export interface GalleryItem {
  id: string;
  image: string;
  captionMr: string;
  captionEn: string;
  category: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 'g1',
    image: '/assets/images/baglan_banner_main.jpg',
    captionMr: 'न्यू बागलाण बेकरी – अस्सल ब्रँडिंग आणि उत्पादन दालन',
    captionEn: 'New Baglan Bakery – Authentic Branding & Product Showcase',
    category: 'Branding',
  },
  {
    id: 'g2',
    image: '/assets/images/gahu_khari_pack.jpg',
    captionMr: 'गहू खारी – ताजी व कुरकुरीत गव्हाची खारी पॅकेजिंग',
    captionEn: 'Gahu Khari – Fresh & Crisp Wheat Khari Packaging',
    category: 'Khari',
  },
  {
    id: 'g3',
    image: '/assets/images/gahu_toast_pack.jpg',
    captionMr: 'गहू टोस्ट – 100% गहू टोस्ट पॅक',
    captionEn: 'Gahu Toast – 100% Wheat Toast Pack',
    category: 'Toast',
  },
  {
    id: 'g4',
    image: '/assets/images/maska_khari_pack.jpg',
    captionMr: 'मस्का खारी – अस्सल मस्का खारी पॅकेट',
    captionEn: 'Maska Khari – Authentic Maska Khari Pack',
    category: 'Khari',
  },
  {
    id: 'g5',
    image: '/assets/images/slice_bread_pack.jpg',
    captionMr: 'स्लाइस ब्रेड – मऊ व ताजी ब्रेड',
    captionEn: 'Slice Bread – Soft & Fresh Bread',
    category: 'Bread',
  },
  {
    id: 'g6',
    image: '/assets/images/bread_pav_pack1.jpg',
    captionMr: 'ब्रेड व पाव – ताज्या लादी पाव चे पॅकेट',
    captionEn: 'Bread & Pav – Fresh Ladi Pav Packaging',
    category: 'Bread',
  },
  {
    id: 'g7',
    image: '/assets/images/nankatai_fresh.jpg',
    captionMr: 'नानकटाई – चविष्ट गावरान नानकटाई बिस्किटे',
    captionEn: 'Nankatai – Traditional Cardamom Shortbread Cookies',
    category: 'Cookies',
  },
  {
    id: 'g8',
    image: '/assets/images/bakery_cake.jpg',
    captionMr: 'स्पेशल केक – वाढदिवस व सणांसाठी ताजे केक',
    captionEn: 'Special Cakes – Fresh Celebration Cakes for Occasions',
    category: 'Cakes',
  },
  {
    id: 'g9',
    image: '/assets/images/jeera_butter.jpg',
    captionMr: 'जिरा बटर – खमंग चहाचा साथीदार',
    captionEn: 'Jeera Butter – Savory Cumin Butter Biscuits',
    category: 'Butter',
  },
];
