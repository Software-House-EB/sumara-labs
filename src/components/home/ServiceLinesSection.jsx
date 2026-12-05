import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { serviceLines, serviceLinePath } from '../../data/serviceLines';
import { useLanguage } from '../../context/LanguageContext';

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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {sl.lines.map(({ id, color, title, desc, tags, linkText }) => (
            <Link
              key={id}
              to={serviceLinePath(id)}
              style={{ '--accent': color }}
              className="group relative flex flex-col rounded-2xl border border-zinc-200 bg-white p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--accent)] hover:shadow-[0_28px_55px_-30px_var(--accent)]"
            >
              <h3 className="relative text-xl sm:text-2xl font-semibold tracking-tight text-[var(--accent)] leading-snug">
                {title}
              </h3>
              <p className="relative mt-3 text-sm text-[#55555c] leading-relaxed">{desc}</p>
              <ul className="relative mt-5 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li key={tag} className="rounded-md bg-zinc-100 px-3 py-1 text-xs text-zinc-700">
                    {tag}
                  </li>
                ))}
              </ul>
              <div className="relative mt-auto pt-7">
                <span className="flex items-center justify-between rounded-lg bg-zinc-100 px-4 py-3 text-sm font-semibold text-[#0f0f11] transition-colors duration-300 group-hover:bg-[var(--accent)] group-hover:text-white">
                  {linkText}
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
