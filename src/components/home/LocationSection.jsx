import React from 'react';
import { ArrowUpRight, Clock, Globe, MapPin, Phone } from 'lucide-react';
import ArrowLink from '../ui/ArrowLink';
import { office, officeText, phones } from '../../data/company';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../ui/italicize';

function Detail({ icon: Icon, label, children, className = '' }) {
  const { lang } = useLanguage();
  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#eef2ff] text-[#1649FF]">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <dt className="text-xs font-medium text-zinc-500">{italicize(label, lang)}</dt>
        <dd className="mt-0.5 text-sm leading-relaxed text-[#0f0f11]">{children}</dd>
      </div>
    </div>
  );
}

export default function LocationSection() {
  const { lang } = useLanguage();
  const text = officeText[lang];
  const query = encodeURIComponent(office.mapQuery);

  return (
    <section id="location" className="pt-10 pb-20 lg:pt-16 lg:pb-32 bg-white">
      <div className="section-container">
        <div className="grid grid-cols-1 overflow-hidden rounded-xl border border-zinc-200 shadow-sm lg:grid-cols-2">
          <div className="p-6 sm:p-10">
            <p className="text-sm font-semibold text-[#1649FF]">{italicize(text.eyebrow, lang)}</p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-medium tracking-tight text-[#0f0f11] leading-tight">{office.name}</h2>
            <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <Detail icon={MapPin} label={text.address} className="sm:col-span-2">
                {office.addressLines[lang].map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </Detail>
              <Detail icon={Clock} label={text.hours}>{office.hours[lang]}</Detail>
              <Detail icon={Phone} label={text.phone}>
                {phones.map(({ display, whatsapp }) => (
                  <a key={whatsapp} href={whatsapp} target="_blank" rel="noopener noreferrer" className="block hover:text-[#1649FF]">{display}</a>
                ))}
              </Detail>
              <Detail icon={Globe} label={text.website}>{office.website}</Detail>
            </dl>
            {office.mapQuery && (
              <ArrowLink href={`https://www.google.com/maps/search/?api=1&query=${query}`} target="_blank" rel="noopener noreferrer" icon={ArrowUpRight} className="mt-8">
                {italicize(text.open, lang)}
              </ArrowLink>
            )}
          </div>

          <div className="relative min-h-[280px] bg-[#f3f4f6] lg:min-h-[400px]">
            {office.mapQuery ? (
              <iframe title={text.map} src={`https://www.google.com/maps?q=${query}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-zinc-400">
                <MapPin className="h-12 w-12" strokeWidth={1.5} />
                <span className="text-sm">{italicize(text.map, lang)}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
