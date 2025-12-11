'use client';

import { useContext } from 'react';
import { Dashboard } from "@/components/dashboard/dashboard";
import { AppStateContext } from './client-root';

export default function Home() {
  const context = useContext(AppStateContext);

  if (!context) {
    // This can happen on the initial server render before the client takes over.
    // You can return a loading state or null.
    return null;
  }
  
  const { activeTab, setActiveTab, theme, handleThemeChange, handleLanguageChange } = context;

  return (
      <Dashboard
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        theme={theme}
        onThemeChange={handleThemeChange}
        onLanguageChange={handleLanguageChange}
      />
  );
}
