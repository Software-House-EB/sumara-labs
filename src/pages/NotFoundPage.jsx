import React from 'react';
import ArrowLink from '../components/ui/ArrowLink';
import { useLanguage } from '../context/LanguageContext';
import italicize from '../components/ui/italicize';

export default function NotFoundPage() {
  const { t, lang } = useLanguage();
  const nf = t.notFound;

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-32 text-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary-600/10 blur-[120px] pointer-events-none rounded-full" />

      <div className="relative z-10 max-w-lg mx-auto space-y-6">
        <span className="text-xs font-mono uppercase tracking-widest text-primary-400 font-bold">
          {italicize(nf.badge, lang)}
        </span>
        <h1 className="text-7xl sm:text-9xl font-black font-display text-white tracking-tighter">
          404
        </h1>
        <h2 className="text-2xl font-bold text-white font-display">
          {italicize(nf.title, lang)}
        </h2>
        <p className="text-sm text-zinc-400 leading-relaxed">
          {italicize(nf.desc, lang)}
        </p>

        <div className="pt-4 flex items-center justify-center gap-4">
          <ArrowLink to="/" onDark>{italicize(nf.cta, lang)}</ArrowLink>
        </div>
      </div>
    </div>
  );
}
