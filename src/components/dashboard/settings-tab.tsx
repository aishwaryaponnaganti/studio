
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useTranslations } from '@/hooks/use-translations';

type SettingsTabProps = {
  theme: string;
  onThemeChange: (isDark: boolean) => void;
  onLanguageChange: (lang: string) => void;
};

export function SettingsTab({ theme, onThemeChange, onLanguageChange }: SettingsTabProps) {
  const { t, language } = useTranslations();

  const languages = [
    { name: 'English', code: 'en' },
    { name: 'Hindi', code: 'hi' },
    { name: 'Assamese', code: 'as' },
    { name: 'Bengali', code: 'bn' },
    { name: 'Gujarati', code: 'gu' },
    { name: 'Kannada', code: 'kn' },
    { name: 'Malayalam', code: 'ml' },
    { name: 'Manipuri', code: 'mni' },
    { name: 'Odia', code: 'or' },
    { name: 'Punjabi', code: 'pa' },
    { name: 'Santali', code: 'sat' },
    { name: 'Tamil', code: 'ta' },
    { name: 'Telugu', code: 'te' },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>{t('settings.title')}</CardTitle>
          <CardDescription>{t('settings.description')}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between space-x-4 p-4 border rounded-lg">
            <Label htmlFor="language-select" className="font-medium">
              {t('settings.language.label')}
            </Label>
            <Select value={language} onValueChange={onLanguageChange}>
              <SelectTrigger id="language-select" className="w-[180px]">
                <SelectValue placeholder={t('settings.language.placeholder')} />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {lang.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-center justify-between space-x-4 p-4 border rounded-lg">
            <div className="space-y-1">
              <Label htmlFor="notifications-switch" className="font-medium">
                {t('settings.notifications.label')}
              </Label>
              <p className="text-sm text-muted-foreground">{t('settings.notifications.description')}</p>
            </div>
            <Switch id="notifications-switch" />
          </div>
           <div className="flex items-center justify-between space-x-4 p-4 border rounded-lg">
            <div className="space-y-1">
              <Label htmlFor="theme-switch" className="font-medium">
                {t('settings.darkMode.label')}
              </Label>
              <p className="text-sm text-muted-foreground">{t('settings.darkMode.description')}</p>
            </div>
            <Switch
              id="theme-switch"
              checked={theme === 'dark'}
              onCheckedChange={onThemeChange}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
