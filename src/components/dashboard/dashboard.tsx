
'use client';

import { Bot, Briefcase, Handshake, Lightbulb, LocateFixed, Shield, Settings, Sparkles, Users, ShieldAlert } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { EmploymentTab } from './employment-tab';
import { BusinessTab } from './business-tab';
import { FreelanceTab } from './freelance-tab';
import { MultilingualAssistant } from './multilingual-assistant';
import { SettingsTab } from './settings-tab';
import { useTranslations } from '@/hooks/use-translations';

type DashboardProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: string;
  onThemeChange: (isDark: boolean) => void;
  onLanguageChange: (lang: string) => void;
};

export function Dashboard({ activeTab, setActiveTab, theme, onThemeChange, onLanguageChange }: DashboardProps) {
  const { t } = useTranslations();

  return (
    <>
      <div className="container pt-12 pb-12 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-headline font-bold text-foreground">
            {t('dashboard.welcomeTitle')}
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('dashboard.welcomeSubtitle')}
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5 max-w-4xl mx-auto h-auto p-2">
            <TabsTrigger value="overview" className="py-2 sm:text-base">{t('tabs.overview')}</TabsTrigger>
            <TabsTrigger value="employment" className="py-2 sm:text-base">{t('tabs.employment')}</TabsTrigger>
            <TabsTrigger value="business" className="py-2 sm:text-base">{t('tabs.business')}</TabsTrigger>
            <TabsTrigger value="freelance" className="py-2 sm:text-base">{t('tabs.freelance')}</TabsTrigger>
            <TabsTrigger value="settings" className="py-2 sm:text-base">{t('tabs.settings')}</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              <Card 
                className="cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => setActiveTab('employment')}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Sparkles className="text-primary"/> {t('overview.careerPath.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{t('overview.careerPath.description')}</CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Briefcase className="text-primary"/> {t('overview.jobOpportunities.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{t('overview.jobOpportunities.description')}</CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Lightbulb className="text-primary"/> {t('overview.businessAndEntrepreneurship.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{t('overview.businessAndEntrepreneurship.description')}</CardDescription>
                </CardContent>
              </Card>
               <Card 
                className="cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => setActiveTab('freelance')}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Users className="text-primary"/> {t('overview.freelance.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{t('overview.freelance.description')}</CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><ShieldAlert className="text-primary"/> {t('overview.fraudProtection.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{t('overview.fraudProtection.description')}</CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Handshake className="text-primary"/> {t('overview.fundingAssistance.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{t('overview.fundingAssistance.description')}</CardDescription>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Bot className="text-primary"/> {t('overview.aiAssistant.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{t('overview.aiAssistant.description')}</CardDescription>
                </CardContent>
              </Card>
               <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><LocateFixed className="text-primary"/> {t('overview.safetyMonitoring.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{t('overview.safetyMonitoring.description')}</CardDescription>
                </CardContent>
              </Card>
              <Card 
                className="cursor-pointer hover:bg-muted/50 transition-colors"
                onClick={() => setActiveTab('settings')}
              >
                <CardHeader>
                  <CardTitle className="flex items-center gap-2"><Settings className="text-primary"/> {t('overview.appSettings.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{t('overview.appSettings.description')}</CardDescription>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="employment" className="mt-6">
            <EmploymentTab />
          </TabsContent>

          <TabsContent value="business" className="mt-6">
            <BusinessTab />
          </TabsContent>

          <TabsContent value="freelance" className="mt-6">
            <FreelanceTab />
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <SettingsTab 
              theme={theme} 
              onThemeChange={onThemeChange}
              onLanguageChange={onLanguageChange}
             />
          </TabsContent>
        </Tabs>
      </div>

      <MultilingualAssistant />
    </>
  );
}
