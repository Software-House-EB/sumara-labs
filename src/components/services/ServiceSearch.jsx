import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { saasApps, serviceLines } from '../../data/serviceLines';
import { readyPrompts } from '../../data/showcase';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../ui/italicize';

const text = {
  id: { placeholder: 'Cari layanan atau aplikasi...', clear: 'Hapus pencarian', found: 'hasil', empty: 'Tidak ada yang cocok. Ceritakan kebutuhan Anda kepada kami.', contact: 'Hubungi kami' },
  en: { placeholder: 'Search services or apps...', clear: 'Clear search', found: 'results', empty: 'Nothing matches. Tell us what you need.', contact: 'Contact us' },
};

export function SearchBar({ value, onChange, placeholder, className = '' }) {
  const { lang } = useLanguage();
  const s = text[lang];
  const label = placeholder || s.placeholder;

  return (
    <div className={`relative ${className}`}>
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
      <input
        type="text"
        role="searchbox"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Escape' && onChange('')}
        placeholder={label}
        aria-label={label}
        className="w-full rounded-md border border-zinc-200 bg-white py-2.5 pl-11 pr-11 text-sm text-[#0f0f11] placeholder:text-zinc-400 transition-colors focus:border-[#1649FF] focus:outline-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label={s.clear}
          className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-zinc-400 hover:bg-zinc-100 hover:text-[#0f0f11]"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

// Everything that can be searched, across all three categories
function buildIndex(t, lang) {
  const sl = serviceLines[lang];
  const ib = t.aiSupport.instantBuild;
  const sp = t.servicesPage;
  const [web, saas, ai] = sl.lines;

  const packages = [
    { title: ib.title, desc: ib.desc, extra: ib.deliverables, price: `Rp 1.500.000 ${ib.unit}` },
    ...sp.packages.map((p) => ({
      title: p.title,
      desc: p.description,
      extra: p.features,
      price: p.currency ? `${p.currency} ${p.price} ${p.unit}` : p.price,
    })),
  ].map((p) => ({ ...p, line: web }));

  const apps = saasApps.map((app) => ({
    title: app.name[lang],
    desc: app.ready ? sl.saas.readyStatus : sl.saas.status,
    extra: [app.name.id, app.name.en],
    price: app.price && `Rp ${app.price} ${sl.saas.priceUnit}`,
    line: saas,
  }));

  const offerings = [
    ...readyPrompts.map((p) => ({
      title: p.title[lang],
      desc: sl.ai.promptsHeading,
      extra: ['prompt', p.title.id, p.title.en],
      price: `Rp ${p.price} ${sl.ai.priceUnit}`,
      name: `Prompt: ${p.title[lang]}`,
    })),
    ...sl.ai.items.map((item) => ({ title: item.title, desc: item.desc, extra: item.features, price: item.price })),
  ].map((item) => ({ ...item, line: ai }));

  return [...packages, ...apps, ...offerings].map((item) => ({
    ...item,
    // Indonesian visitors may still type "otomasi"
    haystack: [item.title, item.desc, item.line.title, ...item.extra].join(' ').toLowerCase().replace(/automation/g, 'automation otomasi'),
  }));
}

export function SearchResults({ query }) {
  const { t, lang } = useLanguage();
  const s = text[lang];
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = buildIndex(t, lang).filter((item) => words.every((word) => item.haystack.includes(word)));

  if (results.length === 0) {
    return (
      <div className="rounded-xl bg-[#f3f4f6] px-6 py-14 text-center">
        <p className="text-[#55555c]">{italicize(s.empty, lang)}</p>
        <Link to="/contact" className="mt-4 inline-flex items-center text-sm font-semibold text-[#1649FF]">
          {italicize(s.contact, lang)}
          <ArrowUpRight className="ml-1 h-4 w-4" />
        </Link>
      </div>
    );
  }

  return (
    <>
      <p aria-live="polite" className="mb-5 text-sm text-zinc-500">
        {results.length} {lang === 'en' && results.length === 1 ? 'result' : s.found}
      </p>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {results.map(({ title, desc, price, line, name }) => {
          const Icon = line.icon;
          return (
            <li key={`${line.id}-${title}`}>
              <Link
                to={`/contact?package=${encodeURIComponent(name || title)}`}
                className="group flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-5 transition-colors hover:border-[#1649FF]"
              >
                <span className="flex items-center gap-2 text-xs font-medium text-zinc-500">
                  <Icon className="h-4 w-4 text-[#1649FF]" />
                  {italicize(line.title, lang)}
                </span>
                <span className="mt-3 flex items-start justify-between gap-3">
                  <span className="text-lg font-semibold leading-snug tracking-tight text-[#0f0f11]">{italicize(title, lang)}</span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-400 group-hover:text-[#1649FF]" />
                </span>
                <span className="mt-1 text-sm leading-relaxed text-[#55555c]">{italicize(desc, lang)}</span>
                {price && <span className="mt-auto pt-3 text-sm font-bold text-[#111827]">{italicize(price, lang)}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
