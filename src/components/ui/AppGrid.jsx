import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/LanguageContext';
import italicize from './italicize';

const tileClass = 'group flex w-full flex-col items-center text-center';

// App launcher style grid with white icons on blue tiles. Each item: key, icon, label, note,
// price, priceUnit, noteClass, and either `to` (link) or `onClick` (button).
// `placeholder: true` renders a dashed, non clickable tile.
export default function AppGrid({ items }) {
  const { lang } = useLanguage();
  return (
    <ul className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-3 gap-y-8 rounded-xl bg-[#f3f4f6] px-4 py-10 sm:px-8 sm:py-12">
      {items.map(({ key, icon: Icon, label, price, priceUnit, note, noteClass = 'text-zinc-400', placeholder, to, onClick }) => {
        const content = (
          <>
            <span className={`flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-md ${placeholder ? 'border-2 border-dashed border-zinc-300' : 'bg-gradient-to-br from-[#3d6bff] to-[#0f37d9] shadow-[0_10px_22px_-10px_rgba(22,73,255,0.55)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_18px_32px_-12px_rgba(22,73,255,0.7)]'}`}>
              <Icon className={`h-8 w-8 sm:h-9 sm:w-9 ${placeholder ? 'text-zinc-400' : 'text-white'}`} strokeWidth={1.75} />
            </span>
            {label && <span className="mt-4 whitespace-pre-line text-sm sm:text-base font-semibold leading-snug text-[#111827]">{italicize(label, lang)}</span>}
            {price && (
              <span className="mt-1 text-sm font-bold text-[#111827]">
                {price}
                <span className="text-xs font-medium text-zinc-500">{italicize(priceUnit, lang)}</span>
              </span>
            )}
            <span className={`${label ? 'mt-1' : 'mt-4'} text-xs font-medium ${noteClass}`}>{italicize(note, lang)}</span>
          </>
        );
        return (
          <li key={key}>
            {placeholder ? (
              <div className={tileClass}>{content}</div>
            ) : to ? (
              <Link to={to} className={tileClass}>{content}</Link>
            ) : (
              <button type="button" onClick={onClick} aria-haspopup="dialog" className={tileClass}>{content}</button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
