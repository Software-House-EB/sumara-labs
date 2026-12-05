import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';
import { SaasCataloguePanel, OfferingsPanel } from '../../components/services/ServiceCategoryPanels';
import { SearchBar, SearchResults } from '../../components/services/ServiceSearch';
import { serviceLines } from '../../data/serviceLines';
import PricingCard from '../../components/ui/PricingCard';
import { FlameIcon } from '../../components/ui/PackageIcons';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../../components/ui/italicize';

export default function ServicePage() {
  const [openFaq, setOpenFaq] = useState(-1);
  const { t, lang } = useLanguage();
  const sp = t.servicesPage;
  const ib = t.aiSupport.instantBuild;
  const sl = serviceLines[lang];
  const [searchParams, setSearchParams] = useSearchParams();
  // Automation used to be its own category; keep old links working
  const param = searchParams.get('category');
  const requested = param === 'automation' ? 'ai' : param;
  const activeLine = sl.lines.find((line) => line.id === requested) || sl.lines[0];
  const category = activeLine.id;
  const tabsRef = useRef(null);
  const [query, setQuery] = useState('');
  const isSearching = query.trim() !== '';

  // Footer links change the category while the visitor is far below the tabs
  useEffect(() => {
    const el = tabsRef.current;
    if (!el || el.getBoundingClientRect().top >= 0) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -100 });
    else el.scrollIntoView();
  }, [category]);

  // Switching category (tabs, menu or footer) leaves the search
  useEffect(() => setQuery(''), [category]);

  const selectCategory = (id) => {
    setQuery('');
    setSearchParams(id === 'web' ? {} : { category: id }, { replace: true });
  };

  return (
    <div className="pt-32 sm:pt-40 md:pt-48 pb-24 sm:pb-32 bg-white text-[#0f0f11]">
      <div className="section-container">
        {/* Header */}
        <div className="max-w-[1000px] mb-12 sm:mb-16 space-y-4">
          <p className="text-sm sm:text-base text-[#8e8e93] font-semibold">
            {italicize(sp.eyebrow, lang)}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#0f0f11] leading-[1.12]">
            {italicize(sp.heading, lang)}
          </h1>
        </div>

        {/* Service category tabs */}
        <div ref={tabsRef} className="mb-10 sm:mb-12 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="tablist" aria-label={sl.tabsLabel} className="flex flex-wrap gap-2.5">
          {sl.lines.map(({ id, icon: Icon, title }) => {
            const isActive = !isSearching && category === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => selectCategory(id)}
                className={`inline-flex items-center gap-2 rounded-md border px-4 sm:px-5 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-[#1649FF] bg-[#1649FF] text-white'
                    : 'border-zinc-200 bg-white text-[#0f0f11] hover:border-[#1649FF] hover:text-[#1649FF]'
                }`}
              >
                <Icon className="w-4 h-4" />
                {italicize(title, lang)}
              </button>
            );
          })}
        </div>
        <SearchBar value={query} onChange={setQuery} className="w-full lg:w-[320px]" />
        </div>

        <div role="tabpanel" aria-label={activeLine.title} className="mb-24 sm:mb-32">
          {isSearching && <SearchResults query={query} />}
          {!isSearching && category === 'saas' && <SaasCataloguePanel content={sl.saas} />}
          {!isSearching && category === 'ai' && (
            <OfferingsPanel
              content={sl.ai}
              priceNote={sl.priceNote}
            />
          )}

          {/* Web packages: Company Profile first and highlighted */}
          {!isSearching && category === 'web' && (
        <div className="pt-4 grid grid-cols-1 md:grid-cols-3 gap-x-6 gap-y-10 items-stretch">
          <PricingCard
            featured
            alignRows
            className="xl:-translate-y-3"
            cornerIcon={FlameIcon}
            title={ib.title}
            description={ib.desc}
            price="1.500.000"
            unit={ib.unit}
            ctaTo="/contact?package=Company%20Profile"
            ctaLabel={ib.cta}
            note={ib.scopeNote}
            features={ib.deliverables}
            featuresLabel={ib.deliverablesLabel}
          />
          {sp.packages.map((pkg) => (
            <PricingCard
              key={pkg.id}
              alignRows
              title={pkg.title}
              description={pkg.description}
              currency={pkg.currency}
              price={pkg.price}
              unit={pkg.unit}
              ctaTo={`/contact?package=${encodeURIComponent(pkg.title)}`}
              ctaLabel={pkg.cta}
              features={pkg.features}
              featuresLabel={ib.deliverablesLabel}
            />
          ))}
        </div>
          )}
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-4xl font-medium tracking-tight text-[#0f0f11] text-center mb-10">
            {italicize(sp.faqHeading, lang)}
          </h2>
          <div className="divide-y divide-zinc-200">
            {sp.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx} className="py-6">
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full text-left flex items-center justify-between gap-4 font-medium text-lg text-[#0f0f11]"
                  >
                    <span>{italicize(faq.q, lang)}</span>
                    <span className="text-zinc-400">{isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}</span>
                  </button>
                  {isOpen && (
                    <p className="pt-3 text-sm sm:text-base text-[#55555c] leading-relaxed">
                      {italicize(faq.a, lang)}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
