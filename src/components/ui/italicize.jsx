import React from 'react';

// "Automation" is a borrowed word in Indonesian copy, so it is set in italics.
// The wrapping span keeps the text together inside flex containers.
export default function italicize(text, lang) {
  if (lang !== 'id' || typeof text !== 'string') return text;
  const parts = text.split(/(automation)/i);
  if (parts.length === 1) return text;
  return <span>{parts.map((part, i) => (i % 2 ? <em key={i}>{part}</em> : part))}</span>;
}
