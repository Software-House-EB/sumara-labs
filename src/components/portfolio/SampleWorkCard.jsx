import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../ui/italicize';

const bar = 'rounded-full';

// Drawn stand-ins for screenshots
function Mock({ layout, theme }) {
  const fill = `bg-gradient-to-br ${theme}`;

  if (layout === 'dashboard') {
    return (
      <div className="flex h-full">
        <div className={`w-1/5 space-y-2 p-2 ${fill}`}>
          {[0, 1, 2, 3].map((i) => <div key={i} className={`h-1.5 bg-white/60 ${bar}`} />)}
        </div>
        <div className="flex flex-1 flex-col gap-2 p-3">
          <div className="grid grid-cols-3 gap-2">
            {[0, 1, 2].map((i) => (
              <div key={i} className="space-y-1.5 rounded-md border border-zinc-100 p-2">
                <div className={`h-1 w-1/2 bg-zinc-200 ${bar}`} />
                <div className={`h-2.5 w-3/4 bg-zinc-700 ${bar}`} />
              </div>
            ))}
          </div>
          <div className="flex flex-1 items-end gap-1.5 rounded-md border border-zinc-100 p-2">
            {['h-1/3', 'h-1/2', 'h-2/5', 'h-3/4', 'h-3/5', 'h-full', 'h-4/5'].map((h) => (
              <div key={h} className={`flex-1 rounded-sm ${h} ${fill}`} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (layout === 'shop') {
    return (
      <div className="flex h-full flex-col gap-2 p-3">
        <div className={`h-1/3 rounded-md ${fill}`} />
        <div className="grid flex-1 grid-cols-4 gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col gap-1">
              <div className={`flex-1 rounded-md opacity-30 ${fill}`} />
              <div className={`h-1.5 w-4/5 bg-zinc-300 ${bar}`} />
              <div className={`h-1.5 w-1/2 bg-zinc-700 ${bar}`} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (layout === 'invite') {
    return (
      <div className={`flex h-full flex-col items-center justify-center gap-2 ${fill}`}>
        <div className="h-10 w-10 rounded-full border-2 border-white/80" />
        <div className={`h-3 w-2/5 bg-white ${bar}`} />
        <div className={`h-1.5 w-1/4 bg-white/70 ${bar}`} />
        <div className="mt-2 h-5 w-20 rounded-md bg-white/90" />
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className={`flex flex-[3] flex-col justify-center gap-2 px-5 ${fill}`}>
        <div className={`h-3 w-3/5 bg-white ${bar}`} />
        <div className={`h-3 w-2/5 bg-white ${bar}`} />
        <div className={`h-1.5 w-1/2 bg-white/60 ${bar}`} />
        <div className="mt-1 h-5 w-20 rounded-md bg-white/90" />
      </div>
      <div className="grid flex-[2] grid-cols-3 gap-2 p-3">
        {[0, 1, 2].map((i) => <div key={i} className="rounded-md bg-zinc-100" />)}
      </div>
    </div>
  );
}

export default function SampleWorkCard({ work, ctaLabel, visitLabel }) {
  const { lang } = useLanguage();
  const title = work.title[lang];
  const Card = work.url ? 'a' : Link;
  const category = typeof work.category === 'string' ? work.category : work.category[lang];

  return (
    <Card
      {...(work.url
        ? { href: work.url, target: '_blank', rel: 'noopener noreferrer' }
        : { to: `/contact?package=${encodeURIComponent(title)}` })}
      className="group flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all duration-300 hover:border-[#1649FF] hover:shadow-[0_20px_45px_-25px_rgba(22,73,255,0.4)]"
    >
      <div className="relative bg-[#f3f4f6] px-5 pt-5">
        <div className="aspect-[16/10] overflow-hidden rounded-t-lg bg-white shadow-sm">
          {work.image ? (
            <img src={work.image} alt={title} loading="lazy" className="h-full w-full object-cover object-top" />
          ) : (
            <Mock layout={work.layout} theme={work.theme} />
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-zinc-400">{italicize(category, lang)}</p>
        <h2 className="mt-1 text-xl font-semibold tracking-tight text-[#0f0f11]">{italicize(title, lang)}</h2>
        <p className="mt-2 text-sm leading-relaxed text-[#55555c]">{italicize(work.desc[lang], lang)}</p>
        <span className="mt-auto inline-flex items-center pt-5 text-sm font-semibold text-[#0f0f11] group-hover:text-[#1649FF]">
          {italicize(work.url ? visitLabel : ctaLabel, lang)}
          <ArrowUpRight className="ml-1 h-4 w-4" />
        </span>
      </div>
    </Card>
  );
}
