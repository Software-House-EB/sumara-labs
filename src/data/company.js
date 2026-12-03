// Founders and office location (home page).
//
// Photos: put files in public/founders/ and set `photo: '/founders/name.jpg'`.
// While `photo` is empty a placeholder is shown. Portrait photos (4:5) fit best.

export const founders = [
  { id: 'founder-1', photo: null, name: { id: 'Nama Founder 1', en: 'Founder Name 1' }, role: 'Co-Founder' },
  { id: 'founder-2', photo: null, name: { id: 'Nama Founder 2', en: 'Founder Name 2' }, role: 'Co-Founder' },
];

// Office location block on the home page.
// PLACEHOLDERS: replace with the real details. Set `mapQuery` to the full address
// or the Google Maps business name to show the map; while empty a box is shown.
export const office = {
  name: 'Sumara Labs Jakarta',
  addressLines: {
    id: ['Nama jalan dan nomor', 'Kecamatan, Kota', 'Provinsi, Kode pos'],
    en: ['Street name and number', 'District, City', 'Province, Postal code'],
  },
  hours: { id: 'Jam operasional', en: 'Opening hours' },
  phone: '+62 8xx-xxxx-xxxx',
  website: 'www.domain-anda.com',
  mapQuery: '',
};

export const officeText = {
  id: { eyebrow: 'Lokasi kami', address: 'Alamat', hours: 'Jam buka', phone: 'Telepon', website: 'Website', map: 'Peta lokasi', open: 'Buka di Maps' },
  en: { eyebrow: 'Visit us', address: 'Address', hours: 'Hours', phone: 'Phone', website: 'Website', map: 'Location map', open: 'Open in Maps' },
};

export const foundersText = {
  id: { heading: 'Founder kami', photo: 'Foto founder' },
  en: { heading: 'Our founders', photo: 'Founder photo' },
};

// Social accounts, shown in the footer and on the contact page.
// CHECK: confirm every address, especially Threads.
export const socials = [
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/company/sumara-labs' },
  { id: 'instagram', label: 'Instagram', href: 'https://instagram.com/sumaralabs' },
  { id: 'tiktok', label: 'TikTok', href: 'https://tiktok.com/@sumara.labs' },
  { id: 'threads', label: 'Threads', href: 'https://threads.net/@sumaralabs' },
];
