import React from 'react';
import ArrowLink from './ArrowLink';

// Shared layout for the 404 page and the error page: a big code, a short
// friendly message, and up to two buttons.
export default function StatusPage({ code, title, desc, primary, secondary, fullScreen = false }) {
  return (
    <div className={`flex items-center justify-center bg-white px-5 text-center ${fullScreen ? 'min-h-screen' : 'min-h-[80vh] pt-32 pb-24'}`}>
      <div className="max-w-xl">
        <p className="text-[96px] sm:text-[140px] font-medium leading-none tracking-tight text-[#1649FF]">{code}</p>
        <h1 className="mt-6 text-2xl sm:text-4xl font-medium tracking-tight text-[#0f0f11]">{title}</h1>
        <p className="mt-4 text-base sm:text-lg text-[#55555c] leading-relaxed">{desc}</p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          {primary && <ArrowLink {...primary.link}>{primary.label}</ArrowLink>}
          {secondary && <ArrowLink variant="secondary" {...secondary.link}>{secondary.label}</ArrowLink>}
        </div>
      </div>
    </div>
  );
}
