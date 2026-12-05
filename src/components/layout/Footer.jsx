import React from 'react';
import { Link } from 'react-router-dom';
import whiteLogo from '../../assets/images/white-logo.png';
import { useLanguage } from '../../context/LanguageContext';
import ArrowLink from '../ui/ArrowLink';
import { serviceLines, serviceLinePath } from '../../data/serviceLines';
import italicize from '../ui/italicize';
import { socials } from '../../data/company';

export default function Footer() {
  const year = new Date().getFullYear();
  const { t, lang } = useLanguage();

  return (
    <footer className="bg-[#0c0d10] text-white relative z-10 pt-14 sm:pt-20 lg:pt-24 pb-12 overflow-hidden" id="footer">
      <div className="section-container">
        {/* Top Split Section: "Have an idea? We can help." & CTA */}
        <div className="pb-16 sm:pb-20 border-b border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start justify-between">
          <div className="lg:col-span-8 space-y-6">
            <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-medium tracking-tight text-white leading-[1.05]">
              {t.footer.headingLine1} <br />
              <span className="text-zinc-400">{t.footer.headingLine2}</span>
            </h2>

            <div className="pt-2 flex flex-wrap items-center gap-x-8 gap-y-3">
              <ArrowLink to="/contact" size="lg" onDark>{t.footer.startProject}</ArrowLink>
              <ArrowLink href="mailto:sumaralabs@gmail.com" variant="neutral" size="lg" onDark>sumaralabs@gmail.com</ArrowLink>
            </div>
          </div>
        </div>

        {/* 3-Column Navigation Sitemap */}
        <div className="py-16 sm:py-20 border-b border-white/10 grid grid-cols-2 md:grid-cols-3 gap-10 lg:gap-12 text-sm">
          {/* Col 1: Service lines */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400">{t.footer.companyLinks.services}</h4>
            <ul className="space-y-2.5 text-zinc-400">
              {serviceLines[lang].lines.map((line) => (
                <li key={line.id}><Link to={serviceLinePath(line.id)} className="hover:text-white transition-colors">{italicize(line.title, lang)}</Link></li>
              ))}
            </ul>
          </div>

          {/* Col 2: Industries */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400">{t.footer.colIndustries}</h4>
            <ul className="space-y-2.5 text-zinc-400">
              {t.footer.industryLinks.map((label) => (
                <li key={label}><Link to="/portfolio" className="hover:text-white transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Col 3: Company & Locations */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400">{t.footer.colCompany}</h4>
            <ul className="space-y-2.5 text-zinc-400">
              <li><Link to="/" className="hover:text-white transition-colors">{t.nav.home}</Link></li>
              <li><Link to="/service" className="hover:text-white transition-colors">{t.footer.companyLinks.services}</Link></li>
              <li><Link to="/portfolio" className="hover:text-white transition-colors">{t.footer.companyLinks.works}</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">{t.footer.companyLinks.contact}</Link></li>
            </ul>
            <div className="pt-3 text-xs text-zinc-400 space-y-1">
              <p className="text-white font-medium">{lang === 'en' ? 'Prague' : 'Praha'} • Tangerang</p>
              <p>+420 603 410 127</p>
            </div>
          </div>
        </div>

        {/* Socials & Copyright Row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-zinc-400">
          <div className="flex items-center gap-6">
            <img src={whiteLogo} alt="Sumara Labs" className="h-6 sm:h-10 w-auto object-contain opacity-90" />
            <p>© {year} Sumara Labs Limited. {t.footer.rights}</p>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-zinc-400 font-medium">
            {socials.map(({ id, label, href }) => (
              <a key={id} href={href} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">{label}</a>
            ))}
                      </div>
        </div>
      </div>
    </footer>
  );
}
