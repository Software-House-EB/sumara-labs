import React from 'react';
import HeroSection from '../../components/home/HeroSection';
import ShowreelSection from '../../components/home/ShowreelSection';
import ServiceLinesSection from '../../components/home/ServiceLinesSection';
import ShowcaseSection from '../../components/home/ShowcaseSection';
import ProcessSection from '../../components/home/ProcessSection';
import FoundersSection from '../../components/home/FoundersSection';
import LocationSection from '../../components/home/LocationSection';

// SocialProofBar (testimonials and client logos) is hidden until we have our own
// material. Import and place it again then.

export default function HomePage() {
  return (
    <div className="bg-white text-[#0f0f11]">
      <HeroSection />

      <ShowreelSection />

      {/* Service lines: Web, ready made apps, AI & Automation */}
      <ServiceLinesSection />

      {/* Previews of each service line */}
      <ShowcaseSection />

      {/* Why choose us */}
      <ProcessSection />

      <FoundersSection />

      {/* Office location */}
      <LocationSection />
    </div>
  );
}
