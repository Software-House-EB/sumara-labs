import React from 'react';
import { Check, ShieldCheck } from 'lucide-react';
import ArrowLink from './ArrowLink';
import italicize from './italicize';
import { useLanguage } from '../../context/LanguageContext';

/**
 * Pricing card shared by the home and services pages.
 *
 * Props:
 *   featured     blue border for the package we want to sell
 *   cornerIcon   illustration from PackageIcons for the top-right corner
 *   alignRows    reserve header height so prices line up across a row of cards
 *   compact      tighter spacing, for a shorter card
 *   title, description, currency, price, unit
 *   ctaTo, ctaLabel, note
 *   features, featuresLabel
 */
export default function PricingCard({
  featured = false,
  cornerIcon: CornerIcon,
  alignRows = false,
  compact = false,
  title,
  description,
  currency = 'Rp',
  price,
  unit,
  ctaTo,
  ctaLabel,
  note,
  features,
  featuresLabel,
  className = '',
}) {
  const { lang } = useLanguage();
  return (
    <div
      className={`relative rounded-xl bg-white text-[#0f0f11] transition-shadow duration-300 ${
        featured
          ? 'border-2 border-[#1649FF] shadow-[0_24px_55px_-28px_rgba(22,73,255,0.45)] hover:shadow-[0_28px_65px_-25px_rgba(22,73,255,0.6)]'
          : 'border border-zinc-200 shadow-sm hover:shadow-[0_24px_55px_-25px_rgba(15,23,42,0.22)]'
      } ${className}`}
    >
      {/* Corner illustration, sitting on the card edge */}
      {CornerIcon && (
        <CornerIcon className="absolute -top-8 right-3 sm:right-5 z-10 h-16 sm:h-[72px] w-auto rotate-6 drop-shadow-[0_8px_12px_rgba(249,115,22,0.35)]" />
      )}

      <div className={`relative h-full flex flex-col ${compact ? 'p-5 sm:p-6' : 'p-6 sm:p-7'}`}>
        <div>
          <div className={alignRows ? 'md:min-h-[150px]' : ''}>
            <h3 className={`text-xl sm:text-2xl font-semibold tracking-tight leading-snug ${CornerIcon ? 'pr-12' : ''}`}>{italicize(title, lang)}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[#55555c]">
              {italicize(description, lang)}
            </p>
          </div>

          <div className={`flex flex-wrap items-end gap-x-2 ${compact ? 'mt-4' : 'mt-6'}`}>
            {currency && <span className="self-start mt-1 text-sm font-semibold text-zinc-400">{currency}</span>}
            <span className="text-4xl xl:text-[44px] font-bold tracking-tight leading-none">{italicize(price, lang)}</span>
            <span className="text-sm mb-1 text-zinc-500">{italicize(unit, lang)}</span>
          </div>

          <div className={compact ? 'mt-4' : 'mt-6'}>
            <ArrowLink
              to={ctaTo}
              variant={featured ? 'primary' : 'secondary'}
              size="lg"
              arrow
              block
              className={`!h-auto py-3 !whitespace-normal text-center !leading-snug ${compact ? 'min-h-[48px]' : 'min-h-[56px]'}`}
            >
              {ctaLabel}
            </ArrowLink>
          </div>

          {note && (
            <p className="mt-3 text-center text-xs leading-relaxed text-zinc-500">
              <ShieldCheck className="inline-block w-4 h-4 mr-1.5 align-text-bottom text-emerald-500" />
              {italicize(note, lang)}
            </p>
          )}
        </div>

        <div className={`border-t border-zinc-100 ${compact ? 'mt-4 pt-4' : 'mt-7 pt-6'}`}>
          {featuresLabel && (
            <p className={`${compact ? 'mb-3' : 'mb-4'} text-[11px] font-semibold uppercase tracking-widest text-zinc-400`}>
              {italicize(featuresLabel, lang)}
            </p>
          )}
          <ul className={`grid grid-cols-1 ${compact ? 'gap-2' : 'gap-3'}`}>
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 text-sm text-[#55555c]"
              >
                <span
                  className={`mt-0.5 w-5 h-5 shrink-0 rounded-full flex items-center justify-center ${
                    featured ? 'bg-[#1649FF] text-white' : 'bg-[#eef2ff] text-[#1649FF]'
                  }`}
                >
                  <Check className="w-3 h-3" strokeWidth={3} />
                </span>
                <span>{italicize(feature, lang)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
