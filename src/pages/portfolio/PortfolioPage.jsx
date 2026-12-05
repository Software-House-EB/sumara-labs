import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ArrowLink from '../../components/ui/ArrowLink';
import { SearchBar } from '../../components/services/ServiceSearch';
import SampleWorkCard from '../../components/portfolio/SampleWorkCard';
import { projects, sampleWorks } from '../../data/sampleWorks';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../../components/ui/italicize';

export default function PortfolioPage() {
  const { t, lang } = useLanguage();
  const pp = t.portfolioPage;
  // Samples are only shown until the first real project is added
  const hasProjects = projects.length > 0;
  const works = hasProjects ? projects : sampleWorks;

  const [query, setQuery] = useState('');
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = works.filter((work) => {
    const category = typeof work.category === 'string' ? work.category : work.category[lang];
    const haystack = `${work.title[lang]} ${work.desc[lang]} ${category}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });

  return (
    <div className="pt-32 sm:pt-40 md:pt-44 pb-20 sm:pb-28 bg-white text-[#0f0f11]">
      <div className="section-container">
        {/* Header */}
        <div className="max-w-[1100px] mb-10 sm:mb-14">
          <p className="text-sm sm:text-base text-[#8e8e93] font-semibold mb-5 sm:mb-6">
            {italicize(pp.eyebrow, lang)}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-[#0f0f11] leading-[1.12]">
            {italicize(hasProjects ? pp.projectsHeading : pp.heading, lang)}
          </h1>
        </div>

        <SearchBar value={query} onChange={setQuery} placeholder={pp.searchPlaceholder} className="mb-8 w-full lg:ml-auto lg:w-[320px]" />

        {results.length === 0 && (
          <p aria-live="polite" className="mb-12 sm:mb-16 rounded-xl bg-[#f3f4f6] px-6 py-14 text-center text-[#55555c]">
            {italicize(pp.searchEmpty, lang)}
          </p>
        )}

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6 mb-12 sm:mb-16">
          {results.map((work) => (
            <SampleWorkCard key={work.id} work={work} ctaLabel={pp.sampleCta} visitLabel={pp.visitCta} />
          ))}
        </div>

        {/* CTA Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 mb-20 sm:mb-28">
          <ArrowLink to="/contact">{italicize(pp.ctaPrimary, lang)}</ArrowLink>
          <ArrowLink to="/service" variant="secondary" icon={ArrowUpRight}>{italicize(pp.ctaSecondary, lang)}</ArrowLink>
        </div>

        {/* Bottom Banner */}
        <div className="p-10 sm:p-16 rounded-[14px] bg-[#0c0d10] text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h3 className="text-2xl sm:text-4xl font-medium tracking-tight text-white">
              {italicize(pp.bannerTitle, lang)}
            </h3>
            <p className="text-sm sm:text-base text-zinc-400">
              {italicize(pp.bannerSubtitle, lang)}
            </p>
          </div>
          <ArrowLink to="/contact" size="lg" onDark className="shrink-0">{italicize(pp.bannerCta, lang)}</ArrowLink>
        </div>
      </div>
    </div>
  );
}
