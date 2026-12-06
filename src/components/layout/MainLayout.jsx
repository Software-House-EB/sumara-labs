import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useOutlet } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Lenis from 'lenis';
import Navbar from './Navbar';
import Footer from './Footer';
import PageTransition from '../ui/PageTransition';
import { useLanguage } from '../../context/LanguageContext';
import { MessageCircle } from 'lucide-react';
import ArrowLink from '../ui/ArrowLink';

export default function MainLayout() {
  const location = useLocation();
  const element = useOutlet();
  const lenisRef = useRef(null);
  const { t } = useLanguage();
  const [navVisible, setNavVisible] = useState(true);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    lenisRef.current = lenis;
    window.__lenis = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      window.__lenis = null;
    };
  }, []);

  const isContactPage = location.pathname === '/contact';

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0f0f11] antialiased selection:bg-[#0f0f11] selection:text-white">
      <Navbar onVisibleChange={setNavVisible} />
      <main className="flex-1 w-full" id="main-content">
        <AnimatePresence mode="wait" initial={true}>
          {element && (
            <PageTransition key={location.pathname}>
              {element}
            </PageTransition>
          )}
        </AnimatePresence>
      </main>
      <Footer />

      {/* Floating CTA Button (Bottom-Right, only while the navbar is hidden; never on Contact page) */}
      <AnimatePresence>
        {!isContactPage && !navVisible && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40"
          >
            <ArrowLink
              to="/contact"
              size="sm"
              icon={MessageCircle}
              className="shadow-[0_10px_28px_-10px_rgba(22,73,255,0.65)]"
            >
              {t.layout.letsTalk}
            </ArrowLink>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

