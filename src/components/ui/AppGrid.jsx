import React from 'react';
import { Link } from 'react-router-dom';

const tileClass = 'group flex w-full flex-col items-center text-center';

// App launcher style grid. Each item: key, icon, ink, accent, label, note,
// price, priceUnit, noteClass, and either `to` (link) or `onClick` (button).
// `placeholder: true` renders a dashed, non clickable tile.
export default function AppGrid({ items }) {
  return (
    <ul className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-x-3 gap-y-8 rounded-xl bg-[#f3f4f6] px-4 py-10 sm:px-8 sm:py-12">
      {items.map(({ key, icon: Icon, ink, accent, label, price, priceUnit, note, noteClass = 'text-zinc-400', placeholder, to, onClick }) => {
        const content = (
          <>
            <span className={`relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-md ${placeholder ? 'border-2 border-dashed border-zinc-300' : 'bg-white shadow-[0_8px_20px_-8px_rgba(15,23,42,0.18)] transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_16px_30px_-10px_rgba(15,23,42,0.28)]'}`}>
              <span className="absolute h-8 w-8 sm:h-9 sm:w-9 translate-x-2 translate-y-2 rounded-full" style={{ backgroundColor: accent }} />
              <Icon className="relative h-10 w-10 sm:h-12 sm:w-12 -translate-x-0.5 -translate-y-0.5" strokeWidth={2.25} style={{ color: ink }} />
            </span>
            <span className="mt-4 text-sm sm:text-base font-semibold leading-snug text-[#111827]">{label}</span>
            {price && (
              <span className="mt-1 text-sm font-bold text-[#111827]">
                {price}
                <span className="text-xs font-medium text-zinc-500">{priceUnit}</span>
              </span>
            )}
            <span className={`mt-1 text-xs font-medium ${noteClass}`}>{note}</span>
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
