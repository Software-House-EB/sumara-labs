import React from 'react';
import { Link } from 'react-router-dom';
import whiteLogo from '../../assets/images/white-logo.png';
import { useLanguage } from '../../context/LanguageContext';
import ArrowLink from '../ui/ArrowLink';
import { serviceLines, serviceLinePath } from '../../data/serviceLines';
import italicize from '../ui/italicize';
import { socials, phones } from '../../data/company';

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
              {italicize(t.footer.headingLine1, lang)} <br />
              <span className="text-zinc-400">{italicize(t.footer.headingLine2, lang)}</span>
            </h2>

            <div className="pt-2 flex flex-wrap items-center gap-x-8 gap-y-3">
              <ArrowLink to="/contact" size="lg" onDark>{italicize(t.footer.startProject, lang)}</ArrowLink>
              <ArrowLink href="mailto:sumaralabs@gmail.com" variant="neutral" size="lg" onDark>sumaralabs@gmail.com</ArrowLink>
            </div>
          </div>
        </div>

        {/* Navigation sitemap */}
        <div className="py-16 sm:py-20 border-b border-white/10 grid grid-cols-2 md:grid-cols-3 gap-10 lg:gap-12 text-sm">
          {/* Col 1: Service lines */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400">{italicize(t.footer.companyLinks.services, lang)}</h4>
            <ul className="space-y-2.5 text-zinc-400">
              {serviceLines[lang].lines.map((line) => (
                <li key={line.id}><Link to={serviceLinePath(line.id)} className="hover:text-white transition-colors">{italicize(line.title, lang)}</Link></li>
              ))}
            </ul>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400">{italicize(t.footer.colCompany, lang)}</h4>
            <ul className="space-y-2.5 text-zinc-400">
              <li><Link to="/" className="hover:text-white transition-colors">{italicize(t.nav.home, lang)}</Link></li>
              <li><Link to="/service" className="hover:text-white transition-colors">{italicize(t.footer.companyLinks.services, lang)}</Link></li>
              <li><Link to="/portfolio" className="hover:text-white transition-colors">{italicize(t.footer.companyLinks.works, lang)}</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">{italicize(t.footer.companyLinks.contact, lang)}</Link></li>
            </ul>
          </div>

          {/* Col 3: Address & phone numbers */}
          <div className="col-span-2 md:col-span-1 md:justify-self-end space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-zinc-400">{lang === 'en' ? 'Contact' : 'Kontak'}</h4>
            <div className="space-y-2.5 text-zinc-400">
              <p className="text-white font-medium">Alam Sutera • Tangerang</p>
              {phones.map(({ display, whatsapp }) => (
                <a key={whatsapp} href={whatsapp} target="_blank" rel="noopener noreferrer" className="block w-fit hover:text-white transition-colors">{display}</a>
              ))}
            </div>
          </div>
        </div>

        {/* Socials & Copyright Row */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-zinc-400">
          <div className="flex items-center gap-6">
            <img src={whiteLogo} alt="Sumara Labs" className="h-6 sm:h-10 w-auto object-contain opacity-90" />
            <p>© {year} Sumara Labs Limited. {italicize(t.footer.rights, lang)}</p>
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
