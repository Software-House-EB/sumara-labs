// Sample designs shown on the portfolio page. They are illustrations, not client
// projects: the page heading frames them as what can be built, not past work. Keep
// that wording while any entry is still a sample. For real work, replace an entry
// and add `image: '/previews/name.jpg'`.

// REAL PROJECTS: add finished work here. As soon as this list has at least one
// entry, the portfolio page shows only these under "Proyek Kami" / "Our Projects"
// and the samples below are hidden. Example:
//
// {
//   id: 'nama-proyek',
//   image: '/previews/nama-proyek.jpg',   // file in public/previews/
//   url: 'https://alamat-website.com',    // optional, opens the live site
//   category: 'Company Profile',
//   title: { id: 'Nama Proyek', en: 'Project Name' },
//   desc: { id: 'Apa yang dikerjakan.', en: 'What was built.' },
// },
export const projects = [
  {
    id: 'sumara-website',
    image: '/previews/sumara-website.png',
    category: 'Company Profile',
    title: { id: 'Website Sumara Labs', en: 'Sumara Labs Website' },
    desc: { id: 'Website profil dua bahasa dengan asisten tanya jawab dan katalog layanan.', en: 'A bilingual profile website with a Q&A assistant and a service catalogue.' },
  },
  {
    id: 'ordering',
    layout: 'shop',
    theme: 'from-violet-800 to-amber-400',
    category: { id: 'Aplikasi Bisnis', en: 'Business App' },
    title: { id: 'Web Pemesanan', en: 'Ordering Website' },
    desc: { id: 'Pelanggan memesan secara online, pesanan masuk rapi dalam satu dasbor.', en: 'Customers order online and every order lands neatly in one dashboard.' },
  },
  {
    id: 'ads',
    layout: 'hero',
    theme: 'from-orange-700 to-rose-400',
    category: { id: 'Aplikasi Bisnis', en: 'Business App' },
    title: { id: 'Web Iklan & Promosi', en: 'Ads & Promo Website' },
    desc: { id: 'Halaman promosi produk dengan tombol langsung untuk menghubungi atau membeli.', en: 'A product promo page with direct buttons to contact or buy.' },
  },
];

export const sampleWorks = [
  {
    id: 'coffee',
    layout: 'hero',
    theme: 'from-amber-800 to-orange-500',
    category: 'Company Profile',
    title: { id: 'Website Kedai Kopi', en: 'Coffee Shop Website' },
    desc: { id: 'Profil kedai, daftar menu, lokasi, dan tombol pesan lewat WhatsApp.', en: 'Shop profile, menu, location, and a WhatsApp order button.' },
  },
  {
    id: 'builder',
    layout: 'hero',
    theme: 'from-slate-900 to-sky-700',
    category: 'Company Profile',
    title: { id: 'Profil Perusahaan Kontraktor', en: 'Contractor Company Profile' },
    desc: { id: 'Layanan, galeri proyek, dan formulir permintaan penawaran.', en: 'Services, project gallery, and a quote request form.' },
  },
  {
    id: 'clinic',
    layout: 'dashboard',
    theme: 'from-teal-700 to-emerald-400',
    category: { id: 'Aplikasi Bisnis', en: 'Business App' },
    title: { id: 'Reservasi Klinik', en: 'Clinic Booking' },
    desc: { id: 'Jadwal dokter, pendaftaran online, dan dasbor antrean.', en: 'Doctor schedules, online registration, and a queue dashboard.' },
  },
  {
    id: 'fashion',
    layout: 'shop',
    theme: 'from-rose-600 to-pink-400',
    category: { id: 'Toko Online', en: 'Online Store' },
    title: { id: 'Toko Online Busana', en: 'Fashion Online Store' },
    desc: { id: 'Katalog produk, keranjang belanja, dan pembayaran online.', en: 'Product catalogue, shopping cart, and online payment.' },
  },
  {
    id: 'warehouse',
    layout: 'dashboard',
    theme: 'from-indigo-800 to-blue-500',
    category: { id: 'Aplikasi Bisnis', en: 'Business App' },
    title: { id: 'Dasbor Stok Gudang', en: 'Warehouse Stock Dashboard' },
    desc: { id: 'Pantau stok, barang masuk dan keluar, serta laporan harian.', en: 'Track stock, incoming and outgoing goods, and daily reports.' },
  },
  {
    id: 'wedding',
    layout: 'invite',
    theme: 'from-violet-700 to-fuchsia-400',
    category: { id: 'Undangan Digital', en: 'Digital Invitation' },
    title: { id: 'Undangan Pernikahan', en: 'Wedding Invitation' },
    desc: { id: 'Detail acara, galeri foto, RSVP, dan petunjuk lokasi.', en: 'Event details, photo gallery, RSVP, and directions.' },
  },
];
