// The four service lines. Used by the home page, services page, navbar and footer.
// The order here is the order shown on the site.
//
// SaaS apps are listed in `saasApps`. `ready: true` marks an app as available,
// the others are shown as "coming soon".

import { Globe, LayoutGrid, Bot, ShoppingBag, Megaphone, Receipt, MailOpen, Package, Workflow } from 'lucide-react';

export const serviceLinePath = (id) => (id === 'web' ? '/service' : `/service?category=${id}`);

// `price` is the monthly price in Rupiah. These are EXAMPLE figures: set the real
// ones before publishing. Remove `price` to hide it for an app.
export const saasApps = [
  { icon: ShoppingBag, ink: '#714B67', accent: '#FBBF24', name: { id: 'Web Pemesanan', en: 'Ordering' }, price: '149.000', ready: true },
  { icon: Megaphone, ink: '#C2410C', accent: '#FDBA74', name: { id: 'Web Iklan', en: 'Ads & Promo' }, price: '99.000', ready: true },
  { icon: Receipt, ink: '#0369A1', accent: '#38BDF8', name: { id: 'Kasir & Invoice', en: 'Point of Sale' }, price: '129.000', ready: true },
  { icon: MailOpen, ink: '#BE185D', accent: '#F9A8D4', name: { id: 'Undangan Digital', en: 'Invitations' }, price: '99.000', ready: true },
  { icon: Package, ink: '#92400E', accent: '#FCD34D', name: { id: 'Inventori', en: 'Inventory' }, price: '149.000', ready: true },
];

export const serviceLines = {
  id: {
    heading: 'Layanan Kami',
    subtitle: 'Dari website sampai AI automation. Pilih yang Anda butuhkan, atau gabungkan semuanya.',
    tabsLabel: 'Kategori layanan',
    priceNote: 'Lingkup dan harga disepakati sebelum mulai.',
    lines: [
      {
        id: 'web',
        icon: Globe,
        color: '#1649FF',
        title: 'Web Development',
        desc: 'Website yang bikin usaha Anda terlihat profesional dan meyakinkan, dari company profile sampai aplikasi sesuai ide Anda.',
        tags: ['Company profile', 'Aplikasi bisnis', 'Custom app'],
        linkText: 'Info paket & harga',
      },
      {
        id: 'saas',
        icon: LayoutGrid,
        color: '#C2410C',
        title: 'Aplikasi Bisnis Siap Pakai',
        desc: 'Pesanan, kasir, sampai promosi jadi lebih rapi dengan aplikasi yang sudah siap dipakai.',
        tags: ['Pemesanan', 'Iklan', 'Kasir'],
        linkText: 'Cari aplikasi yang cocok',
      },
      {
        id: 'ai',
        icon: Bot,
        color: '#0F766E',
        title: 'AI & Automation',
        desc: 'Balas chat, rekap data, sampai ide konten sosial media, dibantu AI dan automation.',
        tags: ['Prompt', 'Automation'],
        linkText: 'Lihat apa yang bisa otomatis',
      },
    ],
    saas: {
      heading: 'Aplikasi Bisnis Siap Pakai',
      subtitle: 'Pilih aplikasi yang Anda butuhkan.',
      status: 'Segera',
      moreLabel: 'Lainnya',
      moreNote: 'Segera hadir',
      priceUnit: '/bln',
      readyStatus: 'Siap pakai',
    },
    ai: {
      heading: 'AI & Automation',
      subtitle: 'Prompt siap pakai yang bisa langsung dibeli, plus automation untuk bisnis Anda.',
      featuresLabel: 'Yang Anda dapatkan',
      promptsHeading: 'Prompt Konten Sosial Media',
      buyLabel: 'Beli',
      priceUnit: '/ prompt',
      moreLabel: 'Lainnya',
      moreNote: 'Segera hadir',
      items: [
        {
          id: 'automation',
          icon: Workflow, ink: '#0F766E', accent: '#5EEAD4',
          title: 'Automation',
          desc: 'Pekerjaan berulang dijalankan otomatis dengan automation alur kerja.',
          currency: '', price: 'Custom', unit: '',
          cta: 'Konsultasi sekarang',
          features: [
            'Automation WhatsApp & chat',
            'Sinkronisasi data ke spreadsheet atau database',
            'Laporan & notifikasi otomatis',
            'Setup automation & integrasi API',
          ],
        },
      ],
    },
  },

  en: {
    heading: 'Our services',
    subtitle: 'From websites to AI automation. Pick what you need, or combine them all.',
    tabsLabel: 'Service categories',
    priceNote: 'Scope and price are agreed before kickoff.',
    lines: [
      {
        id: 'web',
        icon: Globe,
        color: '#1649FF',
        title: 'Web Development',
        desc: 'A website that makes your business look professional and convincing, from a company profile to an app built around your idea.',
        tags: ['Company profile', 'Business apps', 'Custom app'],
        linkText: 'Packages & pricing info',
      },
      {
        id: 'saas',
        icon: LayoutGrid,
        color: '#C2410C',
        title: 'Ready to Use Business Apps',
        desc: 'Orders, checkout, and promotions get tidier with apps that are ready to use.',
        tags: ['Ordering', 'Ads', 'POS'],
        linkText: 'Find your app',
      },
      {
        id: 'ai',
        icon: Bot,
        color: '#0F766E',
        title: 'AI & Automation',
        desc: 'Chat replies, data recaps, and social media content ideas, helped by AI and automation.',
        tags: ['Prompts', 'Automation'],
        linkText: 'See what can be automated',
      },
    ],
    saas: {
      heading: 'Ready to Use Business Apps',
      subtitle: 'Pick the app you need.',
      status: 'Soon',
      moreLabel: 'More',
      moreNote: 'Coming soon',
      priceUnit: '/mo',
      readyStatus: 'Ready',
    },
    ai: {
      heading: 'AI & Automation',
      subtitle: 'Ready made prompts you can buy right away, plus automation for your business.',
      featuresLabel: 'What you get',
      promptsHeading: 'Social Media Content Prompts',
      buyLabel: 'Buy',
      priceUnit: '/ prompt',
      moreLabel: 'More',
      moreNote: 'Coming soon',
      items: [
        {
          id: 'automation',
          icon: Workflow, ink: '#0F766E', accent: '#5EEAD4',
          title: 'Automation',
          desc: 'Repetitive work runs on its own with automated workflows.',
          currency: '', price: 'Custom', unit: '',
          cta: 'Talk to us',
          features: [
            'WhatsApp & chat automation',
            'Data sync to spreadsheets or databases',
            'Automated reports & alerts',
            'Automation setup & API integration',
          ],
        },
      ],
    },
  },
};
