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

export const CONTACT = {
  email: 'sumaralabs@gmail.com',
  whatsapp: 'https://wa.me/420603410127',
  phoneDisplay: '+420 603 410 127',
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
      id: 'Berikut paket kami:\n\n• Company Profile — mulai Rp 1.500.000 / proyek (selesai < 1 hari) 🔥\n• Aplikasi Bisnis & Manajemen — mulai Rp 5.000.000 (4–8 minggu)\n• Custom App — harga sesuai kebutuhan\n\nLingkup & harga final disepakati sebelum mulai, tanpa biaya tersembunyi.',
      en: 'Here are our packages:\n\n• Company Profile — from Rp 1,500,000 / project (done in < 1 day) 🔥\n• Business Management App — from Rp 5,000,000 (~$3,500+, 4–8 weeks)\n• Custom App — priced to your needs\n\nFinal scope & price are agreed before kickoff, no hidden fees.',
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
      id: 'Company Profile: website profil perusahaan Anda tayang dalam kurang dari sehari, mulai Rp 1.500.000 / proyek.\n\nTermasuk: website yang nyaman di semua layar, tampilan khusus, integrasi formulir/basis data/API, tayang di domain Anda, dan 100% kepemilikan kode.',
      en: 'Company Profile: your company profile website live in under a day, from Rp 1,500,000 / project.\n\nIncludes: responsive website, custom UI/UX, form/database/API integration, deployment on your domain, and 100% code ownership.',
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
      id: 'Aplikasi Bisnis & Manajemen — mulai Rp 5.000.000 / proyek, 4–8 minggu.\n\nPengembangan menyeluruh (.NET / Node / Python + React / Next), login aman (SSO, MFA, RBAC), pembayaran online (Midtrans, Xendit, Stripe, PayPal), dasbor langsung, faktur/PDF otomatis, rilis otomatis + lingkungan uji coba, basis data andal, server cloud yang menyesuaikan kapasitas, dan 60 hari garansi prioritas.',
      en: 'Business Management App — from Rp 5,000,000 (~$3,500+) / project, 4–8 weeks.\n\nFull stack (.NET / Node / Python + React / Next), secure auth (SSO, MFA, RBAC), payment gateways (Midtrans, Xendit, Stripe, PayPal), realtime dashboards, automated invoices/PDF, CI/CD + staging, enterprise databases, auto-scaling cloud, and a 60-day priority warranty.',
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
      id: 'Bisa! Kami sering membuat website pemesanan, reservasi, dan toko online. Pilihan umumnya:\n\n• Sederhana (pesanan dikirim ke WhatsApp/email) — paket Company Profile mulai Rp 1.500.000\n• Lengkap (akun pelanggan, jadwal/stok, pembayaran online via Midtrans/Xendit, dasbor admin) — paket Aplikasi Bisnis & Manajemen mulai Rp 5.000.000\n\nButuh cepat? Versi awal bisa jadi < 1 hari lewat Company Profile.',
      en: 'Yes! We often build ordering, booking and online-store websites. Typical options:\n\n• Simple (orders sent to WhatsApp/email) — Company Profile from Rp 1,500,000\n• Full (customer accounts, schedules/stock, online payments via Midtrans/Xendit/Stripe, admin dashboard) — Business Management App from Rp 5,000,000\n\nNeed it fast? An MVP can ship in < 1 day with Company Profile.',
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
      id: 'Estimasi waktu pengerjaan:\n\n• Company Profile: < 1 hari\n• Aplikasi Bisnis & Manajemen: 4–8 minggu\n• Custom App: sesuai lingkup\n\nBiasanya tim bisa mulai dalam 3–5 hari kerja setelah diskusi teknis awal.',
      en: 'Typical timelines:\n\n• Company Profile: < 1 day\n• Business Management App: 4–8 weeks\n• Custom App: depends on scope\n\nWe can usually start within 3–5 working days after the initial technical call.',
    },
    actions: [{ label: { id: 'Mulai proyek', en: 'Start a project' }, to: '/contact' }],
  },
  {
    id: 'services',
    keywords: ['layanan', 'jasa', 'service', 'services', 'bisa bikin apa', 'bisa buat apa', 'bikin apa saja', 'what do you do', 'what can you build', 'offer', 'menawarkan', 'pengembangan', 'development', 'website', 'web'],
    answer: {
      id: 'Layanan utama kami:\n\n• Web development: company page instan, aplikasi bisnis & manajemen, custom app\n• Aplikasi bisnis siap pakai: web pemesanan, web iklan & promosi, kasir & invoice, undangan digital, inventori\n• Automation alur kerja\n• Prompt konten sosial media\n\nKami juga menangani:\n\n• Aplikasi mobile (iOS & Android)\n• Desain UI/UX & prototipe\n• Dukungan, pemeliharaan, audit kode & pengujian\n\nBahkan undangan digital sampai gim Roblox!',
      en: 'Our main services:\n\n• Web development: instant company pages, business management apps, custom apps\n• Ready to use business apps: ordering, ads & promo, point of sale, digital invitations, inventory\n• Workflow automation\n• Social media content prompts\n\nWe also handle:\n\n• Mobile apps (iOS & Android)\n• UI/UX design & prototypes\n• Support, maintenance, code audits & QA\n\nEven digital invitations and Roblox games!',
    },
    actions: [{ label: { id: 'Lihat layanan', en: 'View services' }, to: '/service' }],
  },
  {
    id: 'mobile',
    keywords: ['mobile', 'android', 'ios', 'iphone', 'aplikasi hp', 'aplikasi mobile', 'app store', 'play store', 'playstore', 'flutter', 'react native', 'mobile app'],
    answer: {
      id: 'Ya, kami mengembangkan aplikasi mobile untuk iOS dan Android, termasuk desain UI/UX, backend/API, hingga rilis ke App Store & Play Store. Harga tergantung fitur. Ceritakan ide Anda dan kami kirim estimasi.',
      en: 'Yes, we build mobile apps for iOS and Android, covering UI/UX design, backend/API, and release to the App Store & Play Store. Pricing depends on features. Tell us your idea and we’ll send an estimate.',
    },
    actions: [{ label: { id: 'Minta estimasi', en: 'Request an estimate' }, to: '/contact' }],
  },
  {
    id: 'ai',
    keywords: ['ai', 'artificial intelligence', 'kecerdasan buatan', 'chatbot', 'bot', 'llm', 'gpt', 'chatgpt', 'claude', 'ai agent', 'agent', 'agen', 'prompt', 'konten', 'content', 'machine learning', 'video ai', 'ai video'],
    answer: {
      id: 'AI adalah salah satu keahlian utama kami: integrasi LLM & chatbot, automation alur kerja, konten video AI, serta fitur yang memproses teks, gambar, suara, atau data. Kami juga memakai AI untuk mempercepat prototipe & QA, sementara arsitektur, keamanan, dan kualitas tetap ditangani manusia.',
      en: 'AI is one of our core strengths: LLM & chatbot integration, workflow automation, AI video content, and features that process text, images, voice, or data. We also use AI to speed up prototyping & QA, while architecture, security, and quality stay in human hands.',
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
      id: 'Kami merancang dan merawat automation alur kerja: automation WhatsApp & chat, sinkronisasi data, laporan & notifikasi, serta integrasi API. Lingkup dan harga disepakati sebelum mulai.',
      en: 'We design and maintain workflow automation: WhatsApp & chat automation, data sync, reports & alerts, and API integration. Scope and price are agreed before kickoff.',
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
    keywords: ['roblox', 'game', 'gim', 'undangan', 'undangan digital', 'wedding', 'pernikahan', 'invitation', 'ulang tahun', 'birthday'],
    answer: {
      id: 'Bisa! Selain aplikasi bisnis, kami juga membuat undangan digital, gim Roblox, dan pengalaman interaktif khusus lainnya. Hubungi kami dengan ide Anda.',
      en: 'Absolutely! Beyond business apps, we also build digital invitations, Roblox games, and other custom interactive experiences. Reach out with your idea.',
    },
    actions: contactActions,
  },
  {
    id: 'design',
    keywords: ['desain', 'design', 'ui', 'ux', 'ui/ux', 'figma', 'prototipe', 'prototype', 'mockup', 'branding', 'brand', 'logo', 'design system', 'sistem desain'],
    answer: {
      id: 'Kami menyediakan desain web & UI/UX, konsep desain, design system, prototipe interaktif, serta identitas & strategi merek. Semua desain dibuat kustom, bukan template.',
      en: 'We offer web & UI/UX design, design concepts, design systems, interactive prototypes, and brand identity & strategy. Every design is custom, never a template.',
    },
    actions: [{ label: { id: 'Lihat layanan', en: 'View services' }, to: '/service' }],
  },
  {
    id: 'tech',
    keywords: ['teknologi', 'tech stack', 'stack', 'framework', 'bahasa pemrograman', 'react', 'next', 'nextjs', 'next.js', 'vite', '.net', 'dotnet', 'c#', 'python', 'node', 'nodejs', 'microservices', 'cloud'],
    answer: {
      id: 'Tech stack kami: React, Next.js & Vite di frontend; .NET / C#, Node.js & Python di backend; database SQL/NoSQL; serta cloud, microservices, dan CI/CD untuk infrastruktur. Kami pilih stack sesuai kebutuhan proyek Anda.',
      en: 'Our stack: React, Next.js & Vite on the frontend; .NET / C#, Node.js & Python on the backend; SQL/NoSQL databases; plus cloud, microservices and CI/CD for infrastructure. We pick what fits your project.',
    },
  },
  {
    id: 'portfolio',
    keywords: ['portfolio', 'portofolio', 'karya', 'contoh', 'contoh proyek', 'hasil kerja', 'case study', 'studi kasus', 'proyek sebelumnya', 'previous work', 'examples', 'klien', 'client', 'clients'],
    answer: {
      id: 'Di halaman Portfolio ada proyek yang sudah kami kerjakan: website Sumara Labs, Web Pemesanan, dan Web Iklan & Promosi. Tim kami juga bisa berbagi referensi pengalaman sebelumnya saat sesi diskusi.',
      en: 'The Portfolio page shows projects we have built: the Sumara Labs website, the Ordering Website, and the Ads & Promo Website. Our team can also share references from past experience during a call.',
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
      id: 'Anda memiliki 100% kode sumber, kekayaan intelektual, desain arsitektur, dan konfigurasi infrastruktur sejak hari pertama. Tanpa ketergantungan vendor, dan setiap diskusi dilindungi NDA.',
      en: 'You own 100% of the source code, IP, architecture and infrastructure config from day one. No vendor lock-in, and every conversation is covered by an NDA.',
    },
  },
  {
    id: 'warranty',
    keywords: ['garansi', 'warranty', 'maintenance', 'pemeliharaan', 'perawatan', 'bug', 'error', 'support', 'dukungan', 'revisi', 'revision', 'setelah launching', 'after launch', 'sla', '24/7'],
    answer: {
      id: 'Setiap paket termasuk garansi gratis 30–60 hari pasca peluncuran: perbaikan bug, pemantauan performa, dan dokumentasi serah terima. Tim kami siaga 24/7, dan paket SLA lanjutan tersedia.',
      en: 'Every package includes a free 30–60 day post-launch warranty: bug fixes, performance monitoring and handover docs. Our team is available 24/7, and extended SLA plans are available.',
    },
    actions: [{ label: { id: 'Tanya soal SLA', en: 'Ask about SLA' }, to: '/contact' }],
  },
  {
    id: 'retainer',
    keywords: ['retainer', 'bulanan', 'monthly', 'sewa tim', 'sewa engineer', 'hire', 'dedicated team', 'tim khusus', 'outsource', 'outsourcing', 'developer', 'programmer', 'engineer'],
    answer: {
      id: 'Bisa. Selain paket lingkup tetap, kami menyediakan tim senior khusus (Full Stack + AI Engineer) dengan sistem retainer sprint bulanan, kanal komunikasi khusus, dan laporan harian.',
      en: 'Yes. Besides fixed-scope packages, we offer a dedicated senior team (Full Stack + AI Engineers) on a monthly sprint retainer, with a dedicated channel and daily reports.',
    },
    actions: [{ label: { id: 'Diskusikan tim', en: 'Discuss a team' }, to: '/contact' }],
  },
  {
    id: 'about',
    keywords: ['tentang', 'about', 'siapa', 'who are you', 'sumara', 'sutra', 'pendiri', 'founder', 'tim kalian', 'your team', 'perusahaan', 'company', 'pengalaman', 'experience'],
    answer: {
      id: 'Sumara Labs adalah studio rekayasa produk digital. Nama kami berakar dari kata Sanskerta "Sutra": kebenaran, kemurnian, dan kejelasan. Para pendiri membawa pengalaman dari perusahaan multinasional, dan kami fokus pada harga transparan, komunikasi jelas, serta hasil bisnis yang nyata.',
      en: 'Sumara Labs is a digital product engineering studio. Our name comes from the Sanskrit "Sutra": truth, purity and clarity. Our founders bring multinational-company experience, and we focus on transparent pricing, clear communication and real business outcomes.',
    },
    actions: [{ label: { id: 'Lihat portfolio', en: 'View portfolio' }, to: '/portfolio' }],
  },
  {
    id: 'location',
    keywords: ['lokasi', 'kantor', 'alamat', 'dimana', 'di mana', 'where', 'office', 'location', 'address', 'prague', 'praha', 'jakarta', 'tangerang', 'alam sutera', 'indonesia', 'ceko', 'czech'],
    answer: {
      id: 'Kami punya dua pusat: Praha (Eropa Tengah) untuk koordinasi enterprise & mitra Eropa, dan Alam Sutera, Tangerang sebagai basis produksi Asia Tenggara. Kami melayani klien secara remote di seluruh dunia.',
      en: 'We have two hubs: Prague (Central Europe) for enterprise coordination & European partners, and Alam Sutera, Tangerang as our Southeast Asia production base. We work with clients remotely worldwide.',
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
  id: ['Berapa harga paketnya?', 'Bisa bikin aplikasi dalam sehari?', 'Layanan apa saja?', 'Cara menghubungi tim'],
  en: ['How much are your packages?', 'Can you build an app in a day?', 'What services do you offer?', 'How do I contact the team?'],
};

// Example questions that rotate in the input placeholder.
export const placeholders = {
  id: ['Bisa bikin website pemesanan?', 'Berapa harga company page?', 'Bisa bikin aplikasi Android?', 'Berapa lama pengerjaannya?'],
  en: ['Can you build a booking website?', 'How much is a company page?', 'Can you build an Android app?', 'How long does it take?'],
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
