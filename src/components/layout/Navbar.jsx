import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import logoDark from '../../assets/images/main-logo.png';
import logoWhite from '../../assets/images/white-logo.png';
import ArrowLink from '../ui/ArrowLink';
import { serviceLines, serviceLinePath } from '../../data/serviceLines';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../ui/italicize';

function FlagID({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <clipPath id="flag-id-clip">
          <circle cx="12" cy="12" r="11" />
        </clipPath>
      </defs>
      <g clipPath="url(#flag-id-clip)">
        <rect x="0" y="0" width="24" height="12" fill="#CE1126" />
        <rect x="0" y="12" width="24" height="12" fill="#FFFFFF" />
      </g>
      <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" />
    </svg>
  );
}

function FlagEN({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <clipPath id="flag-en-clip">
          <circle cx="12" cy="12" r="11" />
        </clipPath>
      </defs>
      <g clipPath="url(#flag-en-clip)">
        <rect width="24" height="24" fill="#012169" />
        <path d="M0,0 L24,24 M24,0 L0,24" stroke="#FFFFFF" strokeWidth="4" />
        <path d="M0,0 L24,24 M24,0 L0,24" stroke="#C8102E" strokeWidth="2" />
        <path d="M12,0 V24 M0,12 H24" stroke="#FFFFFF" strokeWidth="6" />
        <path d="M12,0 V24 M0,12 H24" stroke="#C8102E" strokeWidth="3.5" />
      </g>
      <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="1" />
    </svg>
  );
}

export default function Navbar({ onVisibleChange }) {
  const [isVisible, setIsVisible] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const location = useLocation();
  const { lang, setLang, t } = useLanguage();

  // Let the layout know whether the navbar is currently on screen
  const navVisible = isVisible || menuOpen;
  useEffect(() => {
    if (onVisibleChange) onVisibleChange(navVisible);
  }, [navVisible, onVisibleChange]);

  const isContactPage = location.pathname === '/contact';
  const isDarkHeader = isContactPage && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Check if scrolled past top threshold
      setIsScrolled(currentScrollY > 20);

      // Top of page: always show
      if (currentScrollY < 60) {
        setIsVisible(true);
      } else {
        const diff = currentScrollY - lastScrollY.current;
        if (diff > 8) {
          // Scrolling down -> hide navbar
          setIsVisible(false);
        } else if (diff < -8) {
          // Scrolling up -> show navbar
          setIsVisible(true);
        }
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  // Lock body scroll when overlay menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.215,0.61,0.355,1)] ${
          !isVisible && !menuOpen ? '-translate-y-full pointer-events-none' : 'translate-y-0 pointer-events-auto'
        } ${
          isScrolled
            ? 'py-3.5 bg-white/55 backdrop-blur-xl backdrop-saturate-150 border-b border-white/60 shadow-[0_4px_30px_-10px_rgba(76,29,149,0.15)]'
            : 'py-5 sm:py-7 bg-transparent'
        }`}
      >
        <div className="section-container flex items-center justify-between">
          {/* Shakuro-Style Brand Logo */}
          <Link to="/" className="flex items-center gap-2 group py-1">
            <img
              src={isDarkHeader ? logoWhite : logoDark}
              alt="Sumara Labs"
              className="h-6 sm:h-7 md:h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2.5 sm:gap-3.5">
            {/* Language Toggle Switch (Left of Get in touch, with Flag Icons) */}
            <div
              role="group"
              aria-label={lang === 'en' ? 'Language' : 'Bahasa'}
              className={`lang-switch ${isDarkHeader ? 'lang-switch--dark' : ''}`}
            >
              <button
                type="button"
                onClick={() => setLang('id')}
                aria-pressed={lang === 'id'}
                aria-label="Bahasa Indonesia"
                className={`lang-switch__opt ${lang === 'id' ? 'is-active' : ''}`}
              >
                <FlagID className="w-3.5 h-3.5 rounded-full shrink-0" />
                <span>ID</span>
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                aria-label="English"
                className={`lang-switch__opt ${lang === 'en' ? 'is-active' : ''}`}
              >
                <FlagEN className="w-3.5 h-3.5 rounded-full shrink-0" />
                <span>EN</span>
              </button>
            </div>

            {/* "Get in touch" button */}
            <ArrowLink to="/contact" size="sm" onDark={isDarkHeader} className="hidden sm:inline-flex">
              {t.nav.getInTouch}
            </ArrowLink>

            {/* Menu toggle: neutral button, two lines morph into an X */}
            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? (lang === 'en' ? 'Close menu' : 'Tutup menu') : (lang === 'en' ? 'Open menu' : 'Buka menu')}
              aria-expanded={menuOpen}
              className={`ui-btn ui-btn--neutral ui-btn--sm menu-toggle ${isDarkHeader ? 'ui-btn--dark' : ''}`}
            >
              <span className="menu-toggle__bars" aria-hidden="true">
                <span />
                <span />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Shakuro Slide-Over Sidebar (Takes less than half the screen with smooth slide-in animation) */}
      <AnimatePresence>
        {menuOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Dimmed Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-[2px]"
            />

            {/* Slide-in White Sidebar */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              data-lenis-prevent="true"
              className="relative z-10 w-full sm:w-[440px] md:w-[480px] lg:w-[520px] max-w-[92vw] h-full max-h-screen bg-white text-[#0f0f11] shadow-[-20px_0_60px_rgba(0,0,0,0.15)] overflow-y-auto overflow-x-hidden overscroll-contain border-l border-zinc-200/80"
            >
              <div className="min-h-full flex flex-col justify-between p-6 sm:p-10 md:p-12 pb-16 sm:pb-24">
                {/* Top Close Button */}
                <div className="flex justify-end mb-4">
                  <button
                    onClick={() => setMenuOpen(false)}
                    className="w-10 h-10 -mr-2 rounded-full hover:bg-zinc-100 flex items-center justify-center text-zinc-900 transition-all hover:scale-110"
                    aria-label={lang === 'en' ? 'Close menu' : 'Tutup menu'}
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Main Content with Staggered Cascading Animation */}
                <motion.div
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { staggerChildren: 0.05, delayChildren: 0.08 },
                    },
                  }}
                  className="space-y-8 flex-1"
                >
                  {/* Menu Tag */}
                  <motion.p
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    className="text-xs font-mono text-zinc-400 uppercase tracking-wider"
                  >
                    {t.nav.menu}
                  </motion.p>

                  {/* Primary Large Links (Home, Works, Services) */}
                  <nav className="flex flex-col space-y-4">
                    {[
                      { label: t.nav.home, path: '/' },
                      { label: t.nav.works, path: '/portfolio' },
                      { label: t.nav.services, path: '/service' },
                    ].map((item) => (
                      <motion.div
                        key={item.path}
                        variants={{
                          hidden: { opacity: 0, x: 20 },
                          visible: { opacity: 1, x: 0 },
                        }}
                      >
                        <Link
                          to={item.path}
                          onClick={() => setMenuOpen(false)}
                          className="text-3xl sm:text-4xl font-medium tracking-tight text-[#0f0f11] hover:text-zinc-500 transition-colors inline-block"
                        >
                          {item.label}
                        </Link>
                        {item.path === '/service' && (
                          <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3.5">
                            {serviceLines[lang].lines.map(({ id, icon: Icon, title }) => (
                              <li key={id}>
                                <Link
                                  to={serviceLinePath(id)}
                                  onClick={() => setMenuOpen(false)}
                                  className="inline-flex items-center gap-2 text-sm text-[#55555c] hover:text-[#1649FF] transition-colors"
                                >
                                  <Icon className="w-4 h-4 shrink-0" />
                                  {italicize(title, lang)}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </motion.div>
                    ))}
                  </nav>

                  {/* "Get in touch" Pill Button */}
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    className="pt-2"
                  >
                    <ArrowLink to="/contact" size="lg" onClick={() => setMenuOpen(false)}>
                      {t.nav.getInTouch}
                    </ArrowLink>
                  </motion.div>
                </motion.div>

                {/* Bottom Direct Contacts (with ample padding so never cut off) */}
                <div className="pt-8 mt-10 border-t border-zinc-100 flex flex-col gap-2 text-xs text-zinc-500">
                  <a
                    href="mailto:sumaralabs@gmail.com"
                    className="font-medium text-zinc-900 hover:underline"
                  >
                    sumaralabs@gmail.com
                  </a>
                  <div className="flex items-center justify-between text-zinc-400 pt-1">
                    <span>{lang === 'en' ? 'Prague' : 'Praha'} • Tangerang</span>
                    <span>+420 603 410 127</span>
                  </div>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
