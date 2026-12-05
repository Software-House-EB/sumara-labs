import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { serviceLines, serviceLinePath } from '../../data/serviceLines';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../ui/italicize';

export default function ServiceLinesSection() {
  const { lang } = useLanguage();
  const sl = serviceLines[lang];

  return (
    <section id="services" className="py-10 lg:py-16 bg-white">
      <div className="section-container">
        <div className="mb-10 sm:mb-14 flex flex-col items-center text-center max-w-[900px] mx-auto gap-4">
          <h2 className="text-3xl sm:text-5xl lg:text-[56px] font-medium tracking-tight text-[#0f0f11] leading-[1.12]">
            {italicize(sl.heading, lang)}
          </h2>
          <p className="text-base sm:text-lg lg:text-[20px] text-[#55555c] leading-relaxed">
            {italicize(sl.subtitle, lang)}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {sl.lines.map(({ id, title, desc, tags, linkText }) => (
            <Link
              key={id}
              to={serviceLinePath(id)}
              className="group flex flex-col rounded-xl border border-zinc-200 bg-white p-6 sm:p-7 transition-all duration-300 hover:border-[#1649FF] hover:shadow-[0_20px_45px_-25px_rgba(22,73,255,0.4)]"
            >
              <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#0f0f11] leading-snug">
                {italicize(title, lang)}
              </h3>
              <p className="mt-3 text-sm text-[#55555c] leading-relaxed">{italicize(desc, lang)}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li key={tag} className="rounded-md bg-zinc-100 px-3 py-1 text-xs text-zinc-700">
                    {italicize(tag, lang)}
                  </li>
                ))}
              </ul>
              <span className="mt-auto pt-7 inline-flex items-center text-sm font-semibold text-[#0f0f11] group-hover:text-[#1649FF] transition-colors">
                {italicize(linkText, lang)}
                <ArrowUpRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
