'use client';

import { Award, Book, GraduationCap, School, Sprout } from 'lucide-react';
import { useTranslations } from '@/hooks/use-translations';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const scholarshipCategories = [
  {
    nameKey: 'college',
    icon: School,
  },
  {
    nameKey: 'skill',
    icon: Award,
  },
  {
    nameKey: 'government',
    icon: Book,
  },
  {
    nameKey: 'ngo',
    icon: Sprout,
  },
];

export function ScholarshipFinder() {
  const { t } = useTranslations();

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GraduationCap className="text-primary" />
          {t('scholarships.title')}
        </CardTitle>
        <CardDescription>{t('scholarships.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {scholarshipCategories.map(({ nameKey, icon: Icon }) => (
            <Card key={nameKey} className="text-center">
              <CardContent className="p-6 flex flex-col items-center gap-4">
                <div className="bg-muted rounded-full p-3">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">{t(`scholarships.categories.${nameKey}.title`)}</h3>
                <p className="text-xs text-muted-foreground">{t(`scholarships.categories.${nameKey}.description`)}</p>
                 <Button variant="secondary" className="w-full mt-2">{t('scholarships.findButton')}</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
