'use client';
import { useState } from 'react';
import { Dashboard } from "@/components/dashboard/dashboard";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

export default function Home() {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header onSettingsClick={() => setActiveTab('settings')} />
      <main className="flex-1">
        <Dashboard key={activeTab} />
      </main>
      <Footer />
    </div>
  );
}
