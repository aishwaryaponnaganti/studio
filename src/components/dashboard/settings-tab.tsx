'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type SettingsTabProps = {
  theme: string;
  onThemeChange: (isDark: boolean) => void;
};

export function SettingsTab({ theme, onThemeChange }: SettingsTabProps) {
  const languages = [
    { name: 'English', code: 'en-IN' },
    { name: 'Hindi', code: 'hi-IN' },
    { name: 'Assamese', code: 'as-IN' },
    { name: 'Bengali', code: 'bn-IN' },
    { name: 'Bodo', code: 'brx-IN' },
    { name: 'Dogri', code: 'doi-IN' },
    { name: 'Gujarati', code: 'gu-IN' },
    { name: 'Kannada', code: 'kn-IN' },
    { name: 'Kashmiri', code: 'ks-IN' },
    { name: 'Konkani', code: 'kok-IN' },
    { name: 'Maithili', code: 'mai-IN' },
    { name: 'Malayalam', code: 'ml-IN' },
    { name: 'Manipuri', code: 'mni-IN' },
    { name: 'Marathi', code: 'mr-IN' },
    { name: 'Nepali', code: 'ne-IN' },
    { name: 'Odia', code: 'or-IN' },
    { name: 'Punjabi', code: 'pa-IN' },
    { name: 'Sanskrit', code: 'sa-IN' },
    { name: 'Santali', code: 'sat-IN' },
    { name: 'Sindhi', code: 'sd-IN' },
    { name: 'Tamil', code: 'ta-IN' },
    { name: 'Telugu', code: 'te-IN' },
    { name: 'Urdu', code: 'ur-IN' },
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>Application Settings</CardTitle>
          <CardDescription>Manage your language, notification, and theme preferences.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center justify-between space-x-4 p-4 border rounded-lg">
            <Label htmlFor="language-select" className="font-medium">
              Language
            </Label>
            <Select defaultValue="en-IN">
              <SelectTrigger id="language-select" className="w-[180px]">
                <SelectValue placeholder="Select language" />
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
                Push Notifications
              </Label>
              <p className="text-sm text-muted-foreground">Receive updates about new jobs and features.</p>
            </div>
            <Switch id="notifications-switch" />
          </div>
           <div className="flex items-center justify-between space-x-4 p-4 border rounded-lg">
            <div className="space-y-1">
              <Label htmlFor="theme-switch" className="font-medium">
                Dark Mode
              </Label>
              <p className="text-sm text-muted-foreground">Switch between light and dark themes.</p>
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
