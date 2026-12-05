import React from 'react';

// English words used in Indonesian copy are set in italics. Add new ones here.
// Brand names (WhatsApp, Google Maps) and acronyms (AI, SEO, UI/UX) stay upright.
const ENGLISH = [
  'company profile', 'company page', 'landing page', 'custom app', 'web development', 'software house',
  'design system', 'tech stack', 'full stack', 'AI engineer', 'point of sale',
  'automation', 'backend', 'booking', 'bug', 'chat', 'chatbot', 'cloud', 'co-founder', 'custom', 'dashboard',
  'database', 'developer', 'drone', 'e-commerce', 'email', 'enterprise', 'fintech', 'flooring', 'form',
  'founder', 'frontend', 'home', 'invoice', 'login', 'microservices', 'mobile', 'online', 'portfolio',
  'prompt', 'remote', 'retainer', 'server', 'setup', 'showreel', 'software', 'spam', 'spreadsheet', 'sprint',
  'startup', 'template', 'update', 'vendor', 'waterproofing', 'webhook', 'website',
];

// Longest first, so "company profile" wins over shorter words. Words inside
// email addresses, domains and longer words are left alone.
const PATTERN = new RegExp(
  `(?<![\\w@./])(${[...ENGLISH].sort((a, b) => b.length - a.length).join('|')})(?![\\w@/]|\\.\\w)`,
  'gi',
);

// The wrapping span keeps the text together inside flex containers.
export default function italicize(text, lang) {
  if (lang !== 'id' || typeof text !== 'string') return text;
  const parts = text.split(PATTERN);
  if (parts.length === 1) return text;
  return <span>{parts.map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</span>;
}
