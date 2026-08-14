export interface Branch {
  id: string;
  nameMr: string;
  nameEn: string;
  addressMr: string;
  addressEn: string;
  phones: string[];
  phoneLinks: string[];
  whatsappNumber: string;
  openingMr: string;
  openingEn: string;
  mapUrl: string;
}

export const branches: Branch[] = [
  {
    id: 'taharabad',
    nameMr: 'शाखा क्र. 1 – ताहाराबाद',
    nameEn: 'Branch 1 – Taharabad',
    addressMr: 'मुख्य रस्ता, ताहाराबाद, तालुका बागलाण, जिल्हा नाशिक',
    addressEn: 'Main Road, Taharabad, Taluka Baglan, Nashik District',
    phones: ['02555-242109', '9970619109'],
    phoneLinks: ['tel:+912555242109', 'tel:+919970619109'],
    whatsappNumber: '919970619109',
    openingMr: 'सकाळी 7:00 वाजता उघडते',
    openingEn: 'Opens at 7:00 AM',
    mapUrl: 'https://maps.google.com/?q=Taharabad+Bakery+Baglan',
  },
  {
    id: 'satana',
    nameMr: 'शाखा क्र. 2 – सटाणा',
    nameEn: 'Branch 2 – Satana',
    addressMr: '60 फूटी रोड, अपेक्स हॉस्पिटलजवळ, सटाणा – 423301',
    addressEn: '60 Futi Road, Near Apex Hospital, Satana – 423301',
    phones: ['9766939109', '9921091092'],
    phoneLinks: ['tel:+919766939109', 'tel:+919921091092'],
    whatsappNumber: '919766939109',
    openingMr: 'सकाळी 7:00 वाजता उघडते',
    openingEn: 'Opens at 7:00 AM',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Apex+Multi+Speciality+Hospital,+60+Feet+Rd,+Satana,+Maharashtra+423301',
  },
];
