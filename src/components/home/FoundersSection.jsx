import React from 'react';
import { UserRound } from 'lucide-react';
import { founders, foundersText } from '../../data/company';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../ui/italicize';

export default function FoundersSection() {
  const { lang } = useLanguage();
  const text = foundersText[lang];

  return (
    <section id="founders" className="py-10 lg:py-16 bg-white">
      <div className="section-container">
        <h2 className="mb-10 sm:mb-12 text-center text-3xl sm:text-5xl font-medium tracking-tight text-[#0f0f11] leading-[1.12]">
          {italicize(text.heading, lang)}
        </h2>
        <ul className="mx-auto grid max-w-[640px] grid-cols-2 gap-4 sm:gap-8">
          {founders.map(({ id, photo, role }) => (
            <li key={id} className="text-center">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#f3f4f6]">
                {photo ? (
                  <img src={photo} alt={role} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-3 text-zinc-400">
                    <UserRound className="h-14 w-14" strokeWidth={1.5} />
                    <span className="text-sm">{italicize(text.photo, lang)}</span>
                  </div>
                )}
              </div>
              <p className="mt-4 text-sm text-zinc-500">{italicize(role, lang)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
