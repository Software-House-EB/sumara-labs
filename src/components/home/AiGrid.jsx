import React from 'react';
import { Plus } from 'lucide-react';
import AppGrid from '../ui/AppGrid';
import italicize from '../ui/italicize';
import { aiServices, promptCategory, readyPrompts, showcaseText } from '../../data/showcase';
import { serviceLines, serviceLinePath } from '../../data/serviceLines';
import { useLanguage } from '../../context/LanguageContext';

const contactPath = (name) => `/contact?package=${encodeURIComponent(name)}`;

export default function AiGrid() {
  const { lang } = useLanguage();
  const text = showcaseText[lang];
  const { moreLabel, moreNote, priceUnit } = serviceLines[lang].ai;
  const { label: promptLabel, ...prompt } = promptCategory;

  const items = [
    {
      ...prompt,
      key: 'prompts',
      label: promptLabel[lang].replace(' Sosial', '\nSosial'),
      price: readyPrompts[0] && `Rp ${readyPrompts[0].price}`,
      priceUnit,
      note: readyPrompts.length ? text.promptNote : text.promptSoon,
      noteClass: readyPrompts.length ? 'text-emerald-600' : 'text-zinc-400',
      to: serviceLinePath('ai'),
    },
    ...aiServices.map(({ id, label, ...service }) => ({
      ...service,
      key: id,
      label: italicize(label[lang], lang),
      note: text.serviceNote,
      noteClass: 'text-[#1649FF]',
      to: contactPath(label[lang]),
    })),
    // Closing placeholder tile, not clickable
    { key: 'more', icon: Plus, ink: '#71717A', accent: '#E4E4E7', label: moreLabel, note: moreNote, placeholder: true },
  ];

  return <AppGrid items={items} />;
}
