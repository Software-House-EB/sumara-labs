import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Languages } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import logoIcon from '../../assets/images/logo-icon.png';

// Shared frame for every app demo: top bar with back link, app name, view tabs,
// language toggle and a "get this app" call to action.
// `views` = [{ id, label, icon }], shown as tabs when there is more than one.
// `splitDesktop`: the page shows all views side by side on large screens, so tabs are only shown below lg.
export default function DemoShell({ appName, price, views = [], view, onViewChange, ctaTo, splitDesktop = false, children }) {
  const { lang, toggleLang } = useLanguage();
  const copy = lang === 'id'
    ? { back: 'Kembali', demo: 'Demo interaktif', cta: 'Pakai aplikasi ini', note: 'Data contoh. Semua bisa dicoba, tidak ada yang tersimpan.',
        notice: 'Ini contoh fiturnya. Tampilan bisa disesuaikan dengan brand Anda.' }
    : { back: 'Back', demo: 'Interactive demo', cta: 'Get this app', note: 'Sample data. Try anything, nothing is saved.',
        notice: 'This shows the features. The look can be matched to your brand.' };

  return (
    <div className="min-h-screen bg-[#f3f4f6] text-[#111827] antialiased">
      <header className="sticky top-0 z-30 border-b border-zinc-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-3 px-4 sm:px-6">
          <Link to="/service?category=saas" className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-sm text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900">
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">{copy.back}</span>
          </Link>
          <div className="flex items-center gap-2.5 min-w-0">
            <img src={logoIcon} alt="" className="h-7 w-7 object-contain" />
            <div className="min-w-0 leading-tight">
              <div className="truncate text-sm font-semibold">{appName}</div>
              <div className="text-[11px] text-zinc-500">{copy.demo}{price && <> · {price}</>}</div>
            </div>
          </div>

          {views.length > 1 && !splitDesktop && (
            <nav className="mx-auto hidden md:flex rounded-lg bg-zinc-100 p-1">
              {views.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onViewChange(id)}
                  className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition ${view === id ? 'bg-white text-[#1649FF] shadow-sm' : 'text-zinc-500 hover:text-zinc-900'}`}
                >
                  {Icon && <Icon className="h-4 w-4" />}
                  {label}
                </button>
              ))}
            </nav>
          )}

          <div className="ml-auto flex items-center gap-2">
            <button type="button" onClick={toggleLang} className="flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-semibold text-zinc-500 hover:bg-zinc-100" aria-label="Language">
              <Languages className="h-4 w-4" />
              {lang.toUpperCase()}
            </button>
            <Link to={ctaTo} className="rounded-md bg-[#1649FF] px-3.5 py-2 text-sm font-semibold text-white shadow-[0_8px_20px_-10px_rgba(22,73,255,0.8)] hover:bg-[#0f37d9]">
              {copy.cta}
            </Link>
          </div>
        </div>

        {views.length > 1 && (
          <nav className={`flex border-t border-zinc-100 ${splitDesktop ? 'lg:hidden' : 'md:hidden'}`}>
            {views.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => onViewChange(id)}
                className={`flex flex-1 items-center justify-center gap-1.5 py-2.5 text-sm font-medium border-b-2 ${view === id ? 'border-[#1649FF] text-[#1649FF]' : 'border-transparent text-zinc-500'}`}
              >
                {Icon && <Icon className="h-4 w-4" />}
                {label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6 sm:py-8">
        <p className="mb-6 text-sm text-zinc-500">{copy.notice}</p>
        {children}
      </main>

      <p className="pb-8 text-center text-xs text-zinc-400">{copy.note}</p>
    </div>
  );
}
