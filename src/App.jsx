import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from './router/index';
import { LanguageProvider } from './context/LanguageContext';

export default function App() {
  return (
    <LanguageProvider>
      <RouterProvider router={router} />
    </LanguageProvider>
  );
}

