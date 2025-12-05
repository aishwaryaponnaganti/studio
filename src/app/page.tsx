'use client';
import { useState, useEffect } from 'react';
import { Dashboard } from "@/components/dashboard/dashboard";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview');
  const [theme, setTheme] = useState('light');
  const { toast } = useToast();

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') || 'light';
    setTheme(storedTheme);
    if (storedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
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
    toast({
      title: 'Theme Updated',
      description: `Switched to ${newTheme} mode.`,
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header onSettingsClick={() => setActiveTab('settings')} />
      <main className="flex-1">
        <Dashboard 
          activeTab={activeTab} 
          setActiveTab={setActiveTab}
          theme={theme}
          onThemeChange={handleThemeChange}
        />
      </main>
      <Footer />
    </div>
  );
}
