import React from 'react';
import { Plus } from 'lucide-react';
import AppGrid from './AppGrid';
import { saasApps, serviceLines } from '../../data/serviceLines';
import { useLanguage } from '../../context/LanguageContext';

// One tile per ready made business app
export default function SaasGrid() {
  const { lang } = useLanguage();
  const { status, readyStatus, priceUnit, moreLabel, moreNote } = serviceLines[lang].saas;

  const items = saasApps.map(({ name, ready, price, ...app }) => ({
    ...app,
    key: name.en,
    label: name[lang],
    price: price && `Rp ${price}`,
    priceUnit,
    note: ready ? readyStatus : status,
    noteClass: ready ? 'text-emerald-600' : 'text-zinc-400',
    to: `/contact?package=${encodeURIComponent(name[lang])}`,
  }));

  // Closing placeholder tile, not clickable
  items.push({ key: 'more', icon: Plus, ink: '#71717A', accent: '#E4E4E7', label: moreLabel, note: moreNote, placeholder: true });

  return <AppGrid items={items} />;
}
