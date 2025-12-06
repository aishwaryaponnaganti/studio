
'use client';
import { useState, useEffect, createContext } from 'react';
import { Dashboard } from "@/components/dashboard/dashboard";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useToast } from "@/hooks/use-toast";
import { useTranslations, TranslationsContext } from '@/hooks/use-translations';

type LanguageCode = 'en' | 'hi' | 'as' | 'bn' | 'gu' | 'kn' | 'ml' | 'mni' | 'or' | 'pa' | 'sat' | 'ta' | 'te';


// The TranslationsProvider is defined here to avoid JSX in .ts files.
const TranslationsProvider = ({
  children,
  language,
}: {
  children: React.ReactNode;
  language: string;
}) => {
  const lang = language as LanguageCode;
  const { t } = useTranslations(lang);

  return (
    <TranslationsContext.Provider value={{ language: lang, t }}>
      {children}
    </TranslationsContext.Provider>
  );
};


export default function Home() {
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
    // This part is temporarily commented out as t() is not available here directly
    // toast({
    //   title: 'Theme Updated',
    //   description: `Switched to ${newTheme} mode.`,
    // });
  };
  
  const handleLanguageChange = (langCode: string) => {
    setLanguage(langCode);
    localStorage.setItem('language', langCode);
    // const langName = langCode === 'en' ? 'English' : 'Hindi';
    //  toast({
    //   title: 'Language Updated',
    //   description: `Switched to ${langName}.`,
    // });
  };

  return (
    <TranslationsProvider language={language}>
      <div className="flex flex-col min-h-screen bg-background">
        <Header onSettingsClick={() => setActiveTab('settings')} />
        <main className="flex-1">
          <Dashboard 
            activeTab={activeTab} 
            setActiveTab={setActiveTab}
            theme={theme}
            onThemeChange={handleThemeChange}
            onLanguageChange={handleLanguageChange}
          />
        </main>
        <Footer />
      </div>
    </TranslationsProvider>
  );
}
