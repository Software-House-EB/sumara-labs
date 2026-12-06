import React, { useEffect } from 'react';
import { useRouteError } from 'react-router-dom';
import StatusPage from '../components/ui/StatusPage';
import { useLanguage } from '../context/LanguageContext';

// Shown when something on a page crashes. It replaces the whole layout, because
// the layout itself may be what failed, so the buttons are plain links.
export default function ErrorPage() {
  const error = useRouteError();
  const { t } = useLanguage();
  const ep = t.errorPage;

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <StatusPage
      fullScreen
      code=":("
      title={ep.title}
      desc={ep.desc}
      primary={{ label: ep.retry, link: { onClick: () => window.location.reload() } }}
      secondary={{ label: ep.home, link: { href: '/' } }}
    />
  );
}
