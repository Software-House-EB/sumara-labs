import React from 'react';
import { Lock } from 'lucide-react';
import AppGrid from './AppGrid';
import { saasApps, serviceLines } from '../../data/serviceLines';
import { useLanguage } from '../../context/LanguageContext';

// One tile per ready made business app
export default function SaasGrid() {
  const { lang } = useLanguage();
  const { status, readyStatus, priceUnit, moreNote } = serviceLines[lang].saas;

  const items = saasApps.map(({ name, ready, price, demo, ...app }) => ({
    ...app,
    key: name.en,
    label: name[lang],
    price: price && `Rp ${price}`,
    priceUnit,
    note: ready ? readyStatus : status,
    noteClass: ready ? 'text-emerald-600' : 'text-zinc-400',
    to: demo || `/contact?package=${encodeURIComponent(name[lang])}`,
  }));

  // Closing placeholder tile, not clickable
  items.push({ key: 'more', icon: Lock, ink: '#71717A', accent: '#E4E4E7', note: moreNote, placeholder: true });

  return <AppGrid items={items} />;
}
