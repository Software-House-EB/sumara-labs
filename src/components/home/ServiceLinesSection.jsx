import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { serviceLines, serviceLinePath } from '../../data/serviceLines';
import { useLanguage } from '../../context/LanguageContext';

// The three service lines as a plain list: one row each, separated by hairlines
export default function ServiceLinesSection() {
  const { lang } = useLanguage();
  const sl = serviceLines[lang];

  return (
    <section id="services" className="py-10 lg:py-16 bg-white">
      <div className="section-container">
        <div className="mb-10 sm:mb-14 flex flex-col items-center text-center max-w-[900px] mx-auto gap-4">
          <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-medium tracking-tight text-[#0f0f11] leading-[1.12]">
            {sl.heading}
          </h2>
          <p className="text-base sm:text-lg lg:text-[20px] text-[#55555c] leading-relaxed">
            {sl.subtitle}
          </p>
        </div>

        <ul className="border-b border-zinc-200">
          {sl.lines.map(({ id, title, headline, priceLabel, price, priceUnit, linkText }, i) => (
            <li key={id} className="border-t border-zinc-200">
              <Link
                to={serviceLinePath(id)}
                aria-label={`${title}: ${linkText}`}
                className="group grid grid-cols-[auto_1fr_auto] items-start gap-x-5 py-7 sm:py-9 md:grid-cols-[56px_minmax(0,1.1fr)_minmax(0,1fr)_200px_auto] md:items-center md:gap-x-8"
              >
                <span className="pt-1.5 text-sm tabular-nums text-zinc-400 md:pt-0">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="min-w-0 md:contents">
                  <h3 className="text-2xl sm:text-3xl lg:text-[40px] font-medium tracking-tight leading-tight text-[#0f0f11] transition-colors duration-300 group-hover:text-[#1649FF]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm sm:text-base text-[#55555c] leading-relaxed md:mt-0">{headline}</p>
                  <p className="mt-3 text-sm text-zinc-500 md:mt-0">
                    {priceLabel}{' '}
                    <span className="font-medium text-[#0f0f11]">
                      {price}
                      {priceUnit}
                    </span>
                  </p>
                </div>

                <ArrowUpRight
                  className="mt-1 h-6 w-6 text-zinc-400 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#1649FF] md:mt-0"
                  strokeWidth={1.5}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
