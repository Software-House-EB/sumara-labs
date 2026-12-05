import React from 'react';
import { motion } from 'framer-motion';
import HeroChat from './HeroChat';
import { useLanguage } from '../../context/LanguageContext';
import { ArrowDown } from 'lucide-react';
import ArrowLink from '../ui/ArrowLink';
import italicize from '../ui/italicize';

export default function HeroSection() {
  const { t, lang } = useLanguage();
  return (
    <section
      style={{ minHeight: 'calc(100vh - 80px)' }}
      className="relative z-10 pt-28 sm:pt-32 lg:pt-36 pb-10 lg:pb-16 flex flex-col justify-center bg-white"
    >
      <div className="section-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-14 xl:gap-20 items-center">
          {/* Left: headline + CTAs */}
          <div className="space-y-6 sm:space-y-8">
            <h1 className="text-4xl sm:text-5xl md:text-[56px] lg:text-[40px] xl:text-[52px] 2xl:text-[60px] font-medium tracking-tight-2 lg:tracking-tight-3 text-[#0f0f11] leading-[1.05]">
              <span className="sm:block sm:whitespace-nowrap">{italicize(t.hero.titleLine1, lang)} </span>
              <span className="sm:block sm:whitespace-nowrap">{italicize(t.hero.titleLine2, lang)}</span>
            </h1>

            <p className="text-lg sm:text-xl lg:text-[20px] xl:text-[22px] text-[#55555c] max-w-[620px] leading-relaxed">
              {italicize(t.hero.subtitle, lang)}
            </p>

            <div className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-2">
              <ArrowLink to="/contact" size="lg">{t.hero.ctaPrimary}</ArrowLink>
              <ArrowLink href="#services" variant="secondary" size="lg" icon={ArrowDown}>{t.hero.ctaSecondary}</ArrowLink>
            </div>
          </div>

          {/* Right: chat assistant */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-[560px] lg:max-w-none mx-auto lg:mx-0"
          >
            <HeroChat />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
