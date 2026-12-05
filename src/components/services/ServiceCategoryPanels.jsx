import React from 'react';
import { Check, Plus, ShieldCheck } from 'lucide-react';
import ArrowLink from '../ui/ArrowLink';
import SaasGrid from '../ui/SaasGrid';
import italicize from '../ui/italicize';
import { readyPrompts } from '../../data/showcase';
import { useLanguage } from '../../context/LanguageContext';

const contactPath = (name) => `/contact?package=${encodeURIComponent(name)}`;

function PanelHeader({ heading, subtitle }) {
  const { lang } = useLanguage();
  return (
    <div className="mb-8 sm:mb-10 max-w-[720px] space-y-3">
      <h2 className="text-2xl sm:text-4xl font-medium tracking-tight text-[#0f0f11] leading-tight">{italicize(heading, lang)}</h2>
      <p className="text-base text-[#55555c] leading-relaxed">{italicize(subtitle, lang)}</p>
    </div>
  );
}

export function SaasCataloguePanel({ content }) {
  return (
    <>
      <PanelHeader heading={content.heading} subtitle={content.subtitle} />
      <SaasGrid />
    </>
  );
}

function PromptCard({ prompt, buyLabel, priceUnit }) {
  const { lang } = useLanguage();
  const { icon: Icon, title, teaser, price, image, gradient, buyUrl } = prompt;
  const name = title[lang];
  const target = buyUrl ? { href: buyUrl, target: '_blank', rel: 'noopener noreferrer' } : { to: contactPath(`Prompt: ${name}`) };

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className={`relative flex h-24 items-center justify-center bg-gradient-to-br ${gradient}`}>
        {image ? (
          <img src={image} alt={name} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <Icon className="h-8 w-8 text-white" />
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h4 className="text-base font-semibold leading-snug tracking-tight text-[#0f0f11]">{italicize(name, lang)}</h4>
        <p lang="en" className="mt-1 mb-3 line-clamp-2 text-xs leading-relaxed text-[#55555c]">{teaser}</p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-zinc-100 pt-3">
          <p className="text-lg font-bold tracking-tight text-[#0f0f11]">
            Rp {price}
            <span className="ml-1 text-xs font-medium text-zinc-500">{italicize(priceUnit, lang)}</span>
          </p>
          <ArrowLink {...target} size="sm">{buyLabel}</ArrowLink>
        </div>
      </div>
    </div>
  );
}

// Wide, short card for a service that is quoted after a consultation
function ServiceCard({ item }) {
  const { lang } = useLanguage();
  const { icon: Icon, ink, accent, title, desc, price, cta, features } = item;

  return (
    <div className="flex flex-col gap-4 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:gap-8">
      <div className="flex items-start gap-3 lg:w-[300px] lg:shrink-0">
        <span className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-white shadow-[0_6px_16px_-6px_rgba(15,23,42,0.25)]">
          <span className="absolute h-5 w-5 translate-x-1.5 translate-y-1.5 rounded-full" style={{ backgroundColor: accent }} />
          <Icon className="relative h-6 w-6" strokeWidth={2.25} style={{ color: ink }} />
        </span>
        <div>
          <h3 className="text-base font-semibold leading-snug tracking-tight text-[#0f0f11]">{italicize(title, lang)}</h3>
          <p className="mt-1 text-xs leading-relaxed text-[#55555c]">{italicize(desc, lang)}</p>
        </div>
      </div>
      <ul className="grid flex-1 grid-cols-1 gap-1.5 sm:grid-cols-2">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-xs leading-relaxed text-[#55555c]">
            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1649FF]" strokeWidth={3} />
            <span>{italicize(feature, lang)}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between gap-4 border-t border-zinc-100 pt-4 lg:flex-col lg:items-end lg:gap-2 lg:border-0 lg:pt-0">
        <p className="text-xl font-bold tracking-tight text-[#0f0f11]">{italicize(price, lang)}</p>
        <ArrowLink to={contactPath(title)} variant="secondary" size="sm">{cta}</ArrowLink>
      </div>
    </div>
  );
}

export function OfferingsPanel({ content, priceNote }) {
  const { lang } = useLanguage();
  return (
    <>
      <PanelHeader heading={content.heading} subtitle={content.subtitle} />

      <h3 className="mb-4 text-lg font-semibold tracking-tight text-[#0f0f11]">{italicize(content.promptsHeading, lang)}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {readyPrompts.map((prompt) => (
          <PromptCard key={prompt.id} prompt={prompt} buyLabel={content.buyLabel} priceUnit={content.priceUnit} />
        ))}
        <div className="flex min-h-[140px] flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-300 p-5 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-100 text-zinc-500">
            <Plus className="h-5 w-5" />
          </span>
          <p className="mt-3 text-base font-semibold tracking-tight text-[#0f0f11]">{italicize(content.moreLabel, lang)}</p>
          <p className="mt-1 text-xs text-zinc-500">{content.moreNote}</p>
        </div>
      </div>

      <div className="mt-8 space-y-4">
        {content.items.map((item) => (
          <ServiceCard key={item.id} item={item} />
        ))}
      </div>
      <p className="mt-4 text-center text-xs text-zinc-500">
        <ShieldCheck className="inline-block w-4 h-4 mr-1.5 align-text-bottom text-emerald-500" />
        {italicize(priceNote, lang)}
      </p>
    </>
  );
}
