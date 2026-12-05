import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ImageIcon } from 'lucide-react';
import AiGrid from './AiGrid';
import PricingCard from '../ui/PricingCard';
import SaasGrid from '../ui/SaasGrid';
import { FlameIcon } from '../ui/PackageIcons';
import { serviceLinePath } from '../../data/serviceLines';
import { showcaseText, webWorks } from '../../data/showcase';
import { useLanguage } from '../../context/LanguageContext';
import italicize from '../ui/italicize';

function BlockHeader({ heading, to, linkText }) {
  const { lang } = useLanguage();
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <h2 className="text-2xl sm:text-4xl font-medium tracking-tight text-[#0f0f11] leading-tight">{italicize(heading, lang)}</h2>
      <Link to={to} className="inline-flex items-center text-sm font-semibold text-[#0f0f11] hover:text-[#1649FF] transition-colors">
        {italicize(linkText, lang)}
        <ArrowUpRight className="w-4 h-4 ml-1" />
      </Link>
    </div>
  );
}

const SLIDE_MS = 4000;

// One website preview at a time. Advances by itself; visitors can also swipe
// or use the dots.
function WebSlider({ text }) {
  const [index, setIndex] = useState(0);
  const total = webWorks.length;
  const [paused, setPaused] = useState(false);
  const reduceMotion = useReducedMotion();

  // The timer restarts on every change, so a manual click gets the full delay too
  useEffect(() => {
    if (paused || reduceMotion || total < 2) return undefined;
    const id = setTimeout(() => setIndex((i) => (i + 1) % total), SLIDE_MS);
    return () => clearTimeout(id);
  }, [index, paused, reduceMotion, total]);

  return (
    <div
      className="relative min-h-[270px] sm:min-h-[380px] overflow-hidden rounded-xl bg-[#f3f4f6]"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <motion.div
        className="absolute inset-0 flex cursor-grab active:cursor-grabbing"
        animate={{ x: `-${index * 100}%` }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        dragSnapToOrigin
        onDragEnd={(_, info) => {
          if (info.offset.x < -60) setIndex((i) => Math.min(i + 1, total - 1));
          if (info.offset.x > 60) setIndex((i) => Math.max(i - 1, 0));
        }}
      >
        {webWorks.map((work, i) => (
          <div key={work.id} aria-hidden={i !== index} className="relative h-full w-full shrink-0 select-none">
            {work.image ? (
              <>
                {/* Screenshot in a small browser window, with room left for the link */}
                <div className="flex h-full items-center justify-center px-4 pt-4 pb-16 sm:px-10 sm:pt-8 sm:pb-20">
                  <div className="w-full overflow-hidden rounded-lg border border-zinc-300 bg-white shadow-[0_24px_50px_-24px_rgba(15,23,42,0.35)]">
                    <div className="flex gap-1.5 border-b border-zinc-200 bg-zinc-50 px-3 py-2">
                      {['bg-red-400', 'bg-amber-400', 'bg-green-400'].map((c) => (
                        <span key={c} className={`h-2 w-2 rounded-full ${c}`} />
                      ))}
                    </div>
                    <img src={work.image} alt={work.title || `${text.webTitle} ${i + 1}`} draggable={false} className="block h-auto w-full" />
                  </div>
                </div>
                {work.url && (
                  <a href={work.url} target="_blank" rel="noopener noreferrer" tabIndex={i === index ? 0 : -1} className="absolute bottom-4 right-4 inline-flex items-center rounded-lg bg-white px-4 py-2 text-sm font-semibold text-[#0f0f11] shadow-md hover:text-[#1649FF]">
                    {work.title}
                    <ArrowUpRight className="ml-1 h-4 w-4" />
                  </a>
                )}
              </>
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-3 text-zinc-400">
                <ImageIcon className="h-10 w-10" />
                <span className="text-sm">{italicize(text.webStatus, lang)}</span>
              </div>
            )}
          </div>
        ))}
      </motion.div>

      {total > 1 && (
        <div className="absolute inset-x-0 bottom-4 flex justify-center gap-2">
          {webWorks.map((work, i) => (
            <button
              key={work.id}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`${text.webTitle} ${i + 1}`}
              aria-current={i === index}
              className={`h-2 rounded-full transition-all ${i === index ? 'w-6 bg-[#1649FF]' : 'w-2 bg-zinc-300'}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ShowcaseSection() {
  const { t, lang } = useLanguage();
  const text = showcaseText[lang];
  const ib = t.aiSupport.instantBuild;

  return (
    <section id="selected-work" className="py-10 lg:py-16 bg-white">
      <div className="section-container space-y-20 sm:space-y-24">
        <div>
          <BlockHeader heading={text.webHeading} to={serviceLinePath('web')} linkText={text.webLink} />
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_420px] gap-8 lg:gap-6 items-stretch">
            <WebSlider text={text} />
            <PricingCard
              featured
              compact
              cornerIcon={FlameIcon}
              title={ib.title}
              description={ib.desc}
              price="1.500.000"
              unit={ib.unit}
              ctaTo="/contact?package=Company%20Profile"
              ctaLabel={ib.cta}
              note={ib.scopeNote}
              features={ib.deliverables}
              featuresLabel={ib.deliverablesLabel}
            />
          </div>
        </div>

        <div>
          <BlockHeader heading={text.saasHeading} to={serviceLinePath('saas')} linkText={text.saasLink} />
          <SaasGrid />
        </div>

        <div>
          <BlockHeader heading={italicize(text.promptHeading, lang)} to={serviceLinePath('ai')} linkText={italicize(text.promptLink, lang)} />
          <AiGrid />
        </div>
      </div>
    </section>
  );
}
