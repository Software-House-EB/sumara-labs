import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import ArrowLink from '../ui/ArrowLink';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../ui/italicize';

export default function ProcessSection() {
  const [openStep, setOpenStep] = useState(-1);
  const { t, lang } = useLanguage();

  return (
    <section id="process" className="py-10 lg:py-16 bg-white relative">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* ========================================================
              LEFT COLUMN: Standard Flow (No Sticky / Split Scroll)
              ======================================================== */}
          <div className="md:col-span-5 space-y-6">
            <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-medium tracking-tight text-[#0f0f11] leading-[1.12]">
              {italicize(t.process.heading, lang)}
            </h2>
            <p className="text-base sm:text-lg text-[#55555c] leading-relaxed">
              {italicize(t.process.subtitle, lang)}
            </p>

            <div className="pt-2">
              <ArrowLink to="/contact">{italicize(t.process.cta, lang)}</ArrowLink>
            </div>
          </div>

          {/* ========================================================
              RIGHT COLUMN: Aligned at top horizontally with Left
              ======================================================== */}
          <div className="md:col-span-7 divide-y divide-zinc-200">
            {t.process.points.map((step, idx) => {
              const isOpen = openStep === idx;
              return (
                <div
                  key={idx}
                  className={`${idx === 0 ? 'pb-6 sm:pb-8 pt-1 sm:pt-1.5' : 'py-6 sm:py-8'} transition-colors`}
                >
                  <button
                    onClick={() => setOpenStep(isOpen ? -1 : idx)}
                    className="w-full text-left flex items-start justify-between gap-4 group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span className={`text-sm font-mono font-medium transition-colors ${isOpen ? 'text-[#1649FF]' : 'text-zinc-400'
                        }`}>
                        {step.number}
                      </span>
                      <h3 className="text-xl sm:text-2xl font-medium text-[#0f0f11] group-hover:text-[#1649FF] transition-colors leading-tight">
                        {italicize(step.title, lang)}
                      </h3>
                    </div>

                    <div className="w-8 h-8 rounded-full border border-zinc-300 flex items-center justify-center text-zinc-500 group-hover:border-zinc-900 group-hover:text-zinc-900 shrink-0 transition-colors mt-0.5">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 pl-8 sm:pl-12 text-sm sm:text-base text-[#55555c] leading-relaxed">
                          {italicize(step.desc, lang)}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
