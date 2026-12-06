import React from 'react';
import StatusPage from '../components/ui/StatusPage';
import { useLanguage } from '../context/LanguageContext';

export default function NotFoundPage() {
  const { t } = useLanguage();
  const nf = t.notFound;

  return (
    <StatusPage
      code="404"
      title={nf.title}
      desc={nf.desc}
      primary={{ label: nf.cta, link: { to: '/' } }}
      secondary={{ label: nf.secondaryCta, link: { to: '/contact' } }}
    />
  );
}
