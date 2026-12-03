import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../ui/italicize';

export default function AISupportSection() {
  const { t, lang } = useLanguage();
  const pillars = t.aiSupport.pillars;

  return (
    <section className="py-14 sm:py-20 lg:py-24 bg-white relative">
      <div className="section-container">
        {/* Header Block */}
        <div className="mb-10 sm:mb-14 flex flex-col items-center text-center max-w-[900px] mx-auto gap-4">
          <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-medium tracking-tight text-[#0f0f11] leading-[1.12]">
            {t.aiSupport.heading}
          </h2>
          <p className="text-base sm:text-lg lg:text-[20px] text-[#55555c] leading-relaxed">
            {t.aiSupport.subtitle}
          </p>
        </div>

        {/* 3-Column Grid with Left Border Lines (Exact Shakuro Architecture) */}
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 lg:gap-12">
          {pillars.map((pillar, idx) => {
            return (
              <li key={idx} className="relative flex flex-col justify-between border-l border-zinc-200 pl-6 sm:pl-8">
                <div>
                  <h3 className="text-xl sm:text-2xl font-medium text-[#0f0f11] mb-3 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#55555c] leading-relaxed mb-8">
                    {pillar.descBefore ? (
                      <>
                        {pillar.descBefore}
                        <span className="text-[#1649FF] font-medium">{pillar.descHighlight}</span>
                        {pillar.descAfter}
                      </>
                    ) : (
                      italicize(pillar.desc, lang)
                    )}
                  </p>
                </div>
                <div>
                  <Link
                    to={pillar.to}
                    className="inline-flex items-center text-xs sm:text-sm font-semibold text-[#0f0f11] hover:text-primary transition-colors group"
                  >
                    <span>{pillar.linkText}</span>
                    <ArrowUpRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>

      </div>
    </section>
  );
}
