import { Clapperboard, Workflow } from 'lucide-react';

// Content for the preview boxes on the home page.
// SaaS apps come from `saasApps` in serviceLines.js.
//
// Preview images: put files in public/previews/ and set `image: '/previews/name.jpg'`.
// While `image` is empty a drawn placeholder is shown instead.
//
// IMPORTANT (paid prompts): only put the free opening lines in `teaser`.
// Everything in this file is downloadable by any visitor, so never paste the
// full prompt here.
// `price` is in Rupiah, paid once. These are EXAMPLE figures: set the real ones.
// `buyUrl` is the payment link for a prompt. While empty, the buy button opens
// the contact page with the prompt name filled in.

// The "social media prompts" tile on the home page
export const promptCategory = {
  icon: Clapperboard,
  ink: '#9D174D',
  accent: '#F9A8D4',
  label: { id: 'Prompt Konten Sosial Media', en: 'Social Media Content Prompts' },
};

// Ready made prompts sold on the AI & Automation services page.
// Empty for now, so only the "coming soon" tile is shown. Each entry:
// { id, icon, title: { id, en }, price, buyUrl, image, gradient, teaser }
export const readyPrompts = [];

// AI services shown next to the prompts
export const aiServices = [
  { id: 'automation', icon: Workflow, ink: '#0F766E', accent: '#5EEAD4', label: { id: 'Automation', en: 'Automation' } },
];

// Website previews shown one at a time in the slider
export const webWorks = [
  { id: 'web-1', image: '/previews/pentens.jpg', title: 'Pentens Indonesia', url: 'https://pentens.co.id/' },
];

export const showcaseText = {
  id: {
    saasHeading: 'Aplikasi Bisnis Siap Pakai',
    saasLink: 'Lihat semua aplikasi',
    promptHeading: 'AI & Automation',
    promptLink: 'Lihat AI & Automation',
    promptNote: 'Lihat prompt',
    promptSoon: 'Segera hadir',
    serviceNote: 'Konsultasi',
    webHeading: 'Web Development',
    webLink: 'Lihat paket & harga',
    webStatus: 'Segera hadir',
    webTitle: 'Proyek berikutnya',
  },
  en: {
    saasHeading: 'Ready to Use Business Apps',
    saasLink: 'See all apps',
    promptHeading: 'AI & Automation',
    promptLink: 'Explore AI & Automation',
    promptNote: 'View prompts',
    promptSoon: 'Coming soon',
    serviceNote: 'Consult',
    webHeading: 'Web Development',
    webLink: 'View packages & pricing',
    webStatus: 'Coming soon',
    webTitle: 'Next project',
  },
};
