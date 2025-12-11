
'use client';

import { createContext, useContext } from 'react';
import { translations, TranslationKey } from '@/lib/translations';

type LanguageCode = keyof typeof translations;

type TranslationsContextType = {
  language: LanguageCode;
  t: (key: TranslationKey, replacements?: Record<string, string | number>) => string;
};

export const TranslationsContext = createContext<TranslationsContextType | undefined>(undefined);

export const useTranslations = () => {
  const context = useContext(TranslationsContext);
  
  if (!context) {
    throw new Error('useTranslations must be used within a TranslationsProvider');
  }
  
  return context;
};
