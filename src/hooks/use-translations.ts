
'use client';

import { createContext, useContext } from 'react';
import { translations, TranslationKey } from '@/lib/translations';

type LanguageCode = 'en' | 'hi' | 'as' | 'bn' | 'gu' | 'kn' | 'ml' | 'mni' | 'or' | 'pa' | 'sat' | 'ta' | 'te';

type TranslationsContextType = {
  language: LanguageCode;
  t: (key: TranslationKey, replacements?: Record<string, string | number>) => string;
};

export const TranslationsContext = createContext<TranslationsContextType | undefined>(undefined);

export const useTranslations = (language?: LanguageCode) => {
  const context = useContext(TranslationsContext);
  
  const t = (key: TranslationKey, replacements?: Record<string, string | number>): string => {
    const lang = language || context?.language || 'en';
    
    // Ensure the language exists in translations, otherwise fallback to 'en'
    const langTranslations = translations[lang as keyof typeof translations] || translations.en;

    const keyParts = key.split('.');
    let translation: any = langTranslations;

    for (const part of keyParts) {
      if (translation && typeof translation === 'object' && part in translation) {
        translation = translation[part];
      } else {
        // Fallback to English if translation not found in the current language
        let fallback: any = translations.en;
        for (const fbPart of keyParts) {
          if (fallback && typeof fallback === 'object' && fbPart in fallback) {
            fallback = fallback[fbPart];
          } else {
            return key; // Return the key if no translation is found at all
          }
        }
        translation = fallback;
        break;
      }
    }

    let result = typeof translation === 'string' ? translation : key;

    if (replacements) {
        Object.keys(replacements).forEach(rKey => {
            result = result.replace(`{{${rKey}}}`, String(replacements[rKey]));
        });
    }

    return result;
  };
  
  if (context) {
    return context;
  }
  
  // This part is for when the hook is used outside of the provider, for example in the root component
  return {
    language: language || 'en',
    t,
  }
};

    