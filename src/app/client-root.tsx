'use client';
import { useState, useEffect, createContext } from 'react';
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useToast } from "@/hooks/use-toast";
import { TranslationKey, translations } from '@/lib/translations';
import { TranslationsContext } from '@/hooks/use-translations';

type LanguageCode = keyof typeof translations;

const TranslationsProvider = ({
  children,
  language,
}: {
  children: React.ReactNode;
  language: string;
}) => {
  const lang = language as LanguageCode;

  const t = (key: TranslationKey, replacements?: Record<string, string | number>): string => {
    const langTranslations = translations[lang] || translations.en;
    const keyParts = key.split('.');
    let translation: any = langTranslations;

    for (const part of keyParts) {
      if (translation && typeof translation === 'object' && part in translation) {
        translation = translation[part];
      } else {
        let fallback: any = translations.en;
        for (const fbPart of keyParts) {
          if (fallback && typeof fallback === 'object' && fbPart in fallback) {
            fallback = fallback[fbPart];
          } else {
            return key;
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

  return (
    <TranslationsContext.Provider value={{ language: lang, t }}>
      {children}
    </TranslationsContext.Provider>
  );
};

export const AppStateContext = createContext<{
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: string;
  handleThemeChange: (isDark: boolean) => void;
  handleLanguageChange: (langCode: string) => void;
} | null>(null);

export function ClientRoot({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeTab, setActiveTab] = useState('overview');
  const [theme, setTheme] = useState('light');
  const [language, setLanguage] = useState('en');
  const { toast } = useToast();

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') || 'light';
    setTheme(storedTheme);
    if (storedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }

    const storedLang = localStorage.getItem('language') || 'en';
    setLanguage(storedLang);
  }, []);

  const handleThemeChange = (isDark: boolean) => {
    const newTheme = isDark ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const handleLanguageChange = (langCode: string) => {
    setLanguage(langCode);
    localStorage.setItem('language', langCode);
  };

  const contextValue = {
    activeTab,
    setActiveTab,
    theme,
    handleThemeChange,
    handleLanguageChange
  };

  return (
    <TranslationsProvider language={language}>
      <AppStateContext.Provider value={contextValue}>
        <div className="flex flex-col min-h-screen bg-background">
          <Header onSettingsClick={() => setActiveTab('settings')} />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </AppStateContext.Provider>
    </TranslationsProvider>
  );
}
