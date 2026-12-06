// Offline knowledge base for the hero chat assistant.
//
// Each intent has:
//   keywords : words/phrases matched against the user's message (ID + EN mixed).
//              Multi-word phrases score higher than single words, so a specific
//              intent ("harga landing page") beats a generic one ("harga").
//   answer   : { id, en } — plain text, newlines are preserved.
//   actions  : buttons shown under the answer. Use `to` for internal routes,
//              `href` for external links (mailto:, https://wa.me/...).
//
// To add a new topic: copy an intent, change the id/keywords/answer. Done.

import { phones, whatsappUrl } from './company';

export const CONTACT = {
  email: 'sumaralabs@gmail.com',
  whatsapp: whatsappUrl,
  phoneDisplay: phones.map((p) => p.display).join(' / '),
};

const contactActions = [
  { label: { id: 'Kirim email', en: 'Send email' }, href: `mailto:${CONTACT.email}` },
  { label: { id: 'Chat WhatsApp', en: 'WhatsApp us' }, href: CONTACT.whatsapp },
  { label: { id: 'Form kontak', en: 'Contact form' }, to: '/contact' },
];

// `title` is a string, or { id, en } when the package name differs per language
const packagePath = (title) => `/contact?package=${encodeURIComponent(title)}`;
const pkgAction = (title, label) => ({
  label,
  to: typeof title === 'string' ? packagePath(title) : { id: packagePath(title.id), en: packagePath(title.en) },
});

export const intents = [
  {
    id: 'greeting',
    keywords: ['halo', 'hai', 'hallo', 'hi', 'hello', 'hey', 'pagi', 'siang', 'sore', 'malam', 'permisi', 'assalamualaikum'],
    answer: {
      id: 'Halo! 👋 Saya asisten Sumara Labs. Silakan tanya soal layanan, harga paket, lama pengerjaan, atau cara menghubungi tim kami.',
      en: "Hi! 👋 I'm the Sumara Labs assistant. Ask me about our services, package pricing, timelines, or how to reach the team.",
    },
  },
  {
    id: 'pricing',
    keywords: ['harga', 'biaya', 'tarif', 'ongkos', 'budget', 'bujet', 'mahal', 'murah', 'paket', 'pricing', 'price', 'prices', 'cost', 'costs', 'package', 'packages', 'rate', 'quote', 'berapa harga', 'berapa biaya', 'how much'],
    answer: {
      id: 'Berikut paket kami:\n\n• Company Profile — mulai Rp 500.000 / proyek 🔥\n• Aplikasi Bisnis & Manajemen — mulai Rp 1.250.000 / proyek\n• Aplikasi siap pakai — mulai Rp 59.000 / bulan\n• Custom App — harga sesuai kebutuhan\n\nLingkup & harga final disepakati sebelum mulai, tanpa biaya tersembunyi.',
      en: 'Here are our packages:\n\n• Company Profile — from Rp 500,000 / project 🔥\n• Business Management App — from Rp 1,250,000 / project\n• Ready to use apps — from Rp 59,000 / month\n• Custom App — priced to your needs\n\nFinal scope & price are agreed before kickoff, no hidden fees.',
    },
    actions: [
      { label: { id: 'Lihat semua paket', en: 'See all packages' }, to: '/service' },
      { label: { id: 'Minta penawaran', en: 'Get a quote' }, to: '/contact' },
    ],
  },
  {
    id: 'instant-build',
    keywords: ['instant', 'instan', 'sehari', 'satu hari', '1 hari', 'sehari jadi', 'kilat', 'express', 'mvp', 'one day', '24 jam', '24 hours', 'demo investor', 'investor demo', 'urgent', 'mendesak', 'in a day', 'within a day', 'same day', 'landing', 'landing page', 'satu halaman', 'one page', 'single page', 'onepage', 'waitlist', 'daftar tunggu', 'halaman promo', 'campaign page', 'company profile', 'compro', 'profil perusahaan', 'website perusahaan', 'web perusahaan', 'company website', 'showcase', 'corporate', 'korporat', 'website bisnis', 'business website', 'cms'],
    answer: {
      id: 'Company Profile: website profil perusahaan Anda, mulai Rp 500.000 / proyek.\n\nTermasuk: responsif di semua perangkat, high SEO, revisi sampai sesuai, gratis domain, gratis hosting, gratis SSL, gratis deploy, gratis maintenance, dan kode 100% milik Anda.',
      en: 'Company Profile: a company profile website for your business, from Rp 500,000 / project.\n\nIncludes: responsive on every device, high SEO, revisions until it fits, free domain, free hosting, free SSL, free deployment, free maintenance, and 100% code ownership.',
    },
    actions: [
      pkgAction('Company Profile', { id: 'Pilih paket ini', en: 'Choose this package' }),
      { label: { id: 'Detail layanan', en: 'Service details' }, to: '/service' },
    ],
  },
  {
    id: 'pkg-business',
    keywords: ['enterprise', 'web app','aplikasi web', 'webapp', 'dashboard', 'sistem informasi', 'erp', 'crm', 'platform', 'marketplace', 'payment gateway', 'pembayaran', 'midtrans', 'xendit', 'stripe', 'login', 'multi user', 'admin panel'],
    answer: {
      id: 'Aplikasi Bisnis & Manajemen — mulai Rp 1.250.000 / proyek.\n\nTermasuk: laporan penjualan, invoice otomatis, login aman untuk tim, gratis dashboard monitoring, data ter-backup, gratis domain, gratis hosting, gratis SSL, gratis deploy, gratis maintenance, garansi 30 hari, dan kode 100% milik Anda.',
      en: 'Business Management App — from Rp 1,250,000 / project.\n\nIncludes: sales reports, automatic invoices, secure team login, a free monitoring dashboard, backed up data, free domain, free hosting, free SSL, free deployment, free maintenance, a 30 day warranty, and 100% code ownership.',
    },
    actions: [
      pkgAction({ id: 'Aplikasi Bisnis & Manajemen', en: 'Business Management App' }, { id: 'Pilih paket ini', en: 'Choose this package' }),
      { label: { id: 'Diskusikan kebutuhan', en: 'Discuss requirements' }, to: '/contact' },
    ],
  },
  {
    id: 'booking',
    keywords: ['pemesanan', 'pesan online', 'booking', 'reservasi', 'reservation', 'order online', 'toko online', 'online store', 'olshop', 'ecommerce', 'e commerce', 'e-commerce', 'checkout', 'keranjang', 'cart', 'jadwal janji', 'appointment'],
    answer: {
      id: 'Bisa! Kami sering membuat website pemesanan, reservasi, dan toko online. Pilihan umumnya:\n\n• Sederhana (pesanan dikirim ke WhatsApp/email) — paket Company Profile mulai Rp 500.000\n• Lengkap (akun pelanggan, jadwal/stok, pembayaran online) — paket Aplikasi Bisnis & Manajemen mulai Rp 1.250.000',
      en: 'Yes! We often build ordering, booking and online-store websites. Typical options:\n\n• Simple (orders sent to WhatsApp/email) — Company Profile from Rp 500,000\n• Full (customer accounts, schedules/stock, online payments) — Business Management App from Rp 1,250,000',
    },
    actions: [
      { label: { id: 'Diskusikan kebutuhan', en: 'Discuss requirements' }, to: '/contact' },
      { label: { id: 'Bandingkan paket', en: 'Compare packages' }, to: '/service' },
    ],
  },
  {
    id: 'timeline',
    keywords: ['berapa lama', 'lama pengerjaan', 'durasi', 'timeline', 'deadline', 'kapan selesai', 'kapan jadi', 'kapan mulai', 'estimasi waktu', 'how long', 'turnaround', 'when can', 'start date', 'jadwal'],
    answer: {
      id: 'Lamanya tergantung banyaknya fitur. Perkiraan waktunya kami sampaikan sebelum mulai, dan pengerjaan biasanya dimulai 3–5 hari kerja setelah diskusi awal.',
      en: 'It depends on the number of features. We give you a time estimate before starting, and work usually begins 3–5 working days after our first discussion.',
    },
    actions: [{ label: { id: 'Mulai proyek', en: 'Start a project' }, to: '/contact' }],
  },
  {
    id: 'services',
    keywords: ['layanan', 'jasa', 'service', 'services', 'bisa bikin apa', 'bisa buat apa', 'bikin apa saja', 'what do you do', 'what can you build', 'offer', 'menawarkan', 'pengembangan', 'development', 'website', 'web'],
    answer: {
      id: 'Layanan utama kami:\n\n• Web development: company page instan, aplikasi bisnis & manajemen, custom app\n• Aplikasi bisnis siap pakai: web pemesanan, web iklan & promosi, kasir & invoice, undangan digital, inventori\n• Automation alur kerja\n• Prompt konten sosial media\n\nKami juga menangani:\n\n• Desain website\n• Dukungan & pemeliharaan',
      en: 'Our main services:\n\n• Web development: instant company pages, business management apps, custom apps\n• Ready to use business apps: ordering, ads & promo, point of sale, digital invitations, inventory\n• Workflow automation\n• Social media content prompts\n\nWe also handle:\n\n• Website design\n• Support & maintenance',
    },
    actions: [{ label: { id: 'Lihat layanan', en: 'View services' }, to: '/service' }],
  },
  {
    id: 'mobile',
    keywords: ['mobile', 'android', 'ios', 'iphone', 'aplikasi hp', 'aplikasi mobile', 'app store', 'play store', 'playstore', 'flutter', 'react native', 'mobile app'],
    answer: {
      id: 'Saat ini kami tidak membuat aplikasi mobile (iOS/Android). Kami fokus pada website dan aplikasi web yang responsif, jadi tetap nyaman dibuka di HP. Ceritakan kebutuhan Anda dan kami bantu carikan solusinya.',
      en: 'We don’t build mobile apps (iOS/Android) at the moment. We focus on responsive websites and web apps that work well on phones too. Tell us what you need and we’ll help find the right solution.',
    },
    actions: [{ label: { id: 'Hubungi kami', en: 'Contact us' }, to: '/contact' }],
  },
  {
    id: 'ai',
    keywords: ['ai', 'artificial intelligence', 'kecerdasan buatan', 'chatbot', 'bot', 'llm', 'gpt', 'chatgpt', 'claude', 'ai agent', 'agent', 'agen', 'prompt', 'konten', 'content', 'machine learning', 'video ai', 'ai video'],
    answer: {
      id: 'Kami bantu pakai AI untuk bisnis Anda: chatbot yang membalas pelanggan, automation pekerjaan berulang, dan konten video AI. Prompt konten sosial media segera hadir.',
      en: 'We help you use AI in your business: chatbots that reply to customers, automation for repetitive work, and AI video content. Social media content prompts are coming soon.',
    },
    actions: [
      { label: { id: 'Konsultasi AI', en: 'AI consultation' }, to: '/contact' },
      { label: { id: 'Lihat layanan AI', en: 'View AI services' }, to: '/service?category=ai' },
    ],
  },
  {
    id: 'automation',
    keywords: ['n8n', 'otomasi', 'otomatisasi', 'otomatis', 'automation', 'automate', 'workflow', 'alur kerja', 'integrasi api', 'zapier'],
    answer: {
      id: 'Kami merancang dan merawat automation alur kerja: balas WhatsApp & chat otomatis, rekap data otomatis, serta laporan & notifikasi otomatis. Lingkup dan harga disepakati sebelum mulai.',
      en: 'We design and maintain workflow automation: automatic WhatsApp & chat replies, automatic data recaps, and automatic reports & alerts. Scope and price are agreed before kickoff.',
    },
    actions: [
      { label: { id: 'Lihat layanan automation', en: 'View automation' }, to: '/service?category=ai' },
      { label: { id: 'Konsultasi', en: 'Consult us' }, to: '/contact' },
    ],
  },
  {
    id: 'saas',
    keywords: ['saas', 'aplikasi siap pakai', 'siap pakai', 'katalog', 'catalogue', 'catalog', 'produk siap pakai', 'langganan', 'subscription'],
    answer: {
      id: 'Aplikasi bisnis kami yang siap pakai: Web Pemesanan, Web Iklan & Promosi, Kasir & Invoice, Undangan Digital, dan Inventori. Produk lain segera hadir.',
      en: 'Our ready to use business apps: Ordering Website, Ads & Promo Website, Point of Sale, Digital Invitations, and Inventory. More products are coming soon.',
    },
    actions: [{ label: { id: 'Lihat aplikasi', en: 'Browse apps' }, to: '/service?category=saas' }],
  },
  {
    id: 'fun-projects',
    keywords: ['undangan', 'undangan digital', 'wedding', 'pernikahan', 'invitation', 'ulang tahun', 'birthday'],
    answer: {
      id: 'Bisa! Kami punya aplikasi Undangan Digital yang siap pakai. Hubungi kami untuk info lebih lanjut.',
      en: 'Yes! We have a ready to use Digital Invitations app. Contact us to learn more.',
    },
    actions: contactActions,
  },
  {
    id: 'design',
    keywords: ['desain', 'design', 'ui', 'ux', 'ui/ux', 'figma', 'prototipe', 'prototype', 'mockup', 'branding', 'brand', 'logo', 'design system', 'sistem desain'],
    answer: {
      id: 'Kami bisa bantu desain website dan identitas merek usaha Anda. Semua desain dibuat khusus, bukan template.',
      en: 'We can design your website and your brand identity. Every design is made for you, never a template.',
    },
    actions: [{ label: { id: 'Lihat layanan', en: 'View services' }, to: '/service' }],
  },
  {
    id: 'portfolio',
    keywords: ['portfolio', 'portofolio', 'karya', 'contoh', 'contoh proyek', 'hasil kerja', 'case study', 'studi kasus', 'proyek sebelumnya', 'previous work', 'examples', 'klien', 'client', 'clients'],
    answer: {
      id: 'Di halaman Portfolio ada proyek yang sudah kami kerjakan, seperti website Pentens Indonesia. Tim kami juga bisa berbagi contoh lain saat sesi diskusi.',
      en: 'The Portfolio page shows projects we have built, like the Pentens Indonesia website. Our team can also share more examples during a call.',
    },
    actions: [
      { label: { id: 'Lihat portfolio', en: 'View portfolio' }, to: '/portfolio' },
      { label: { id: 'Minta referensi', en: 'Ask for references' }, to: '/contact' },
    ],
  },
  {
    id: 'ownership',
    keywords: ['source code', 'kode sumber', 'kepemilikan', 'pemilik kode', 'hak milik', 'hak cipta', 'ownership', 'own the code', 'ip', 'intellectual property', 'nda', 'vendor lock', 'kerahasiaan', 'confidential'],
    answer: {
      id: 'Website atau aplikasi Anda, termasuk semua kodenya, 100% milik Anda. Anda bebas mengembangkannya kapan saja, tanpa harus terus memakai jasa kami.',
      en: 'Your website or app, including all its code, is 100% yours. You are free to develop it further anytime, without being tied to us.',
    },
  },
  {
    id: 'warranty',
    keywords: ['garansi', 'warranty', 'maintenance', 'pemeliharaan', 'perawatan', 'bug', 'error', 'support', 'dukungan', 'revisi', 'revision', 'setelah launching', 'after launch'],
    answer: {
      id: 'Setiap paket termasuk garansi gratis 30 hari setelah selesai, plus maintenance gratis. Kalau ada yang bermasalah, kabari kami dan akan kami perbaiki.',
      en: 'Every package includes a free 30 day warranty after launch, plus free maintenance. If something goes wrong, let us know and we will fix it.',
    },
    actions: [{ label: { id: 'Hubungi kami', en: 'Contact us' }, to: '/contact' }],
  },
  {
    id: 'retainer',
    keywords: ['retainer', 'bulanan', 'monthly', 'sewa tim', 'sewa engineer', 'hire', 'dedicated team', 'tim khusus', 'outsource', 'outsourcing', 'developer', 'programmer', 'engineer'],
    answer: {
      id: 'Bisa. Selain paket, kami juga bisa menjadi tim pengembang bulanan untuk bisnis Anda. Hubungi kami untuk diskusi.',
      en: 'Yes. Besides our packages, we can also work as your monthly development team. Contact us to discuss.',
    },
    actions: [{ label: { id: 'Diskusikan tim', en: 'Discuss a team' }, to: '/contact' }],
  },
  {
    id: 'about',
    keywords: ['tentang', 'about', 'siapa', 'who are you', 'sumara', 'sutra', 'pendiri', 'founder', 'tim kalian', 'your team', 'perusahaan', 'company', 'pengalaman', 'experience'],
    answer: {
      id: 'Sumara Labs adalah studio pembuatan website, aplikasi, dan solusi AI. Nama kami berakar dari kata Sanskerta "Sutra": kebenaran, kemurnian, dan kejelasan. Para pendiri membawa pengalaman dari perusahaan multinasional, dan kami fokus pada harga transparan, komunikasi jelas, serta hasil bisnis yang nyata.',
      en: 'Sumara Labs is a studio for websites, apps, and AI solutions. Our name comes from the Sanskrit "Sutra": truth, purity and clarity. Our founders bring multinational-company experience, and we focus on transparent pricing, clear communication and real business outcomes.',
    },
    actions: [{ label: { id: 'Lihat portfolio', en: 'View portfolio' }, to: '/portfolio' }],
  },
  {
    id: 'location',
    keywords: ['lokasi', 'kantor', 'alamat', 'dimana', 'di mana', 'where', 'office', 'location', 'address', 'prague', 'praha', 'jakarta', 'tangerang', 'alam sutera', 'indonesia', 'ceko', 'czech'],
    answer: {
      id: 'Kantor kami berada di Alam Sutera, Tangerang. Kami juga melayani klien secara remote di seluruh dunia.',
      en: 'Our office is in Alam Sutera, Tangerang. We also work with clients remotely worldwide.',
    },
    actions: [{ label: { id: 'Info kontak', en: 'Contact info' }, to: '/contact' }],
  },
  {
    id: 'contact',
    keywords: ['kontak', 'hubungi', 'menghubungi', 'contact', 'email', 'e-mail', 'whatsapp', 'wa', 'telepon', 'telp', 'phone', 'call', 'nomor', 'konsultasi', 'consultation', 'meeting', 'ngobrol', 'talk', 'reach'],
    answer: {
      id: `Anda bisa menghubungi kami lewat:\n\n• Email: ${CONTACT.email}\n• WhatsApp / telepon: ${CONTACT.phoneDisplay}\n• Form kontak di website\n\nTim kami biasanya membalas dalam 24 jam.`,
      en: `You can reach us via:\n\n• Email: ${CONTACT.email}\n• WhatsApp / phone: ${CONTACT.phoneDisplay}\n• The contact form on our site\n\nWe usually reply within 24 hours.`,
    },
    actions: contactActions,
  },
  {
    id: 'thanks',
    keywords: ['terima kasih', 'terimakasih', 'makasih', 'thanks', 'thank you', 'thx', 'tq', 'mantap', 'oke', 'ok', 'sip'],
    answer: {
      id: 'Sama-sama! Kalau ada pertanyaan lain, tanya saja ya. 😊',
      en: "You're welcome! Feel free to ask anything else. 😊",
    },
  },
];

export const fallback = {
  answer: {
    id: 'Maaf, saya belum punya info soal itu. 🙏 Tim kami bisa bantu menjawab langsung:',
    en: "Sorry, I don't have info on that yet. 🙏 Our team can answer you directly:",
  },
  actions: contactActions,
};

export const welcome = {
  id: 'Halo! Saya asisten Sumara Labs. Tanyakan apa saja tentang layanan, harga, atau proses kerja kami.',
  en: "Hi! I'm the Sumara Labs assistant. Ask me anything about our services, pricing, or how we work.",
};

export const suggestions = {
  id: ['Berapa harga paketnya?', 'Ada aplikasi siap pakai apa saja?', 'Layanan apa saja?', 'Cara menghubungi tim'],
  en: ['How much are your packages?', 'Which ready to use apps do you have?', 'What services do you offer?', 'How do I contact the team?'],
};

// Example questions that rotate in the input placeholder.
export const placeholders = {
  id: ['Bisa bikin website pemesanan?', 'Berapa harga company page?', 'Dapat gratis domain?', 'Berapa lama pengerjaannya?'],
  en: ['Can you build a booking website?', 'How much is a company page?', 'Is the domain free?', 'How long does it take?'],
};

// ---------------------------------------------------------------------------
// Matching
// ---------------------------------------------------------------------------

const normalize = (s) =>
  ` ${s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9#./+\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()} `;

// Pre-normalise keywords once.
const compiled = intents.map((intent) => ({
  intent,
  keywords: intent.keywords.map((k) => {
    const norm = normalize(k).trim();
    return { norm, words: norm.split(' ').length };
  }),
}));

/**
 * Find the best matching intent for a user message.
 * Scoring: phrase keywords score (2 × word count), single words score 1.
 * Single words also match simple Indonesian suffixes (harganya, biayanya, -kah, -nya).
 */
export function matchIntent(message) {
  const text = normalize(message);
  const tokens = text.trim().split(' ');
  let best = null;
  let bestScore = 0;

  for (const { intent, keywords } of compiled) {
    let score = 0;
    for (const { norm, words } of keywords) {
      if (words > 1) {
        if (text.includes(` ${norm} `)) score += 2 * words;
      } else if (
        tokens.some(
          (t) => t === norm || (norm.length >= 4 && /^(nya|kah|lah|an)$/.test(t.slice(norm.length)) && t.startsWith(norm))
        )
      ) {
        score += 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = intent;
    }
  }

  return best;
}
