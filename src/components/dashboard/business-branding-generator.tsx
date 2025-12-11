'use client';

import { useActionState, useState } from 'react';
import { ArrowRight, Loader2, Sparkles, Wand2 } from 'lucide-react';
import { generateBranding } from '@/ai/flows/generate-branding-flow';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { useTranslations } from '@/hooks/use-translations';
import { cn } from '@/lib/utils';

function SubmitButton({ pending }: { pending: boolean }) {
  const { t } = useTranslations();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          {t('common.generating')}
        </>
      ) : (
        <>
          {t('business.branding.button')}
          <Wand2 className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}

export function BusinessBrandingGenerator() {
  const { t } = useTranslations();
  const [state, formAction, isPending] = useActionState(brandingAction, null);
  const { toast } = useToast();

  async function brandingAction(
    _prevState: any,
    formData: FormData,
  ): Promise<any | { error: string } | null> {
    const businessIdea = formData.get('businessIdea') as string;

    if (!businessIdea || businessIdea.trim().length < 10) {
      return { error: t('business.errors.ideaTooShortForBranding') };
    }
    
    try {
      const result = await generateBranding({ businessIdea });
      return result;
    } catch (e) {
      console.error(e);
      toast({
        variant: 'destructive',
        title: t('common.error'),
        description: t('business.errors.brandingGenerationFailed'),
      });
      return { error: t('business.errors.brandingGenerationFailed') };
    }
  }

  return (
    <>
      <Card className="mb-8">
        <form action={formAction}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Wand2 className="text-primary"/> {t('business.branding.title')}</CardTitle>
            <CardDescription>{t('business.branding.description')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="space-y-2">
              <Label htmlFor="business-idea-branding">{t('business.ideaLabel')}</Label>
              <Textarea
                id="business-idea-branding"
                name="businessIdea"
                placeholder={t('business.branding.placeholder')}
                rows={3}
                required
                minLength={10}
                disabled={isPending}
              />
            </div>
            {/* @ts-ignore */}
            {state?.error && <p className="text-sm font-medium text-destructive mt-2">{state.error}</p>}
          </CardContent>
          <CardFooter>
            <SubmitButton pending={isPending} />
          </CardFooter>
        </form>
      </Card>
      
      {/* @ts-ignore */}
      {state && !state.error && (
        <Card>
            <CardHeader>
                <CardTitle>{t('business.branding.results.title')}</CardTitle>
                <CardDescription>{t('business.branding.results.description')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className='flex flex-col sm:flex-row items-center gap-6'>
                    {/* @ts-ignore */}
                    {state.logoSvg && (
                        <div 
                            className="h-24 w-24 flex-shrink-0 rounded-lg border bg-card-foreground/5 p-4 flex items-center justify-center text-primary"
                            dangerouslySetInnerHTML={{ __html: state.logoSvg }}
                        />
                    )}
                    <div className='text-center sm:text-left'>
                        {/* @ts-ignore */}
                        <h3 className="text-2xl font-bold font-headline text-foreground">{state.name}</h3>
                        {/* @ts-ignore */}
                        <p className="text-lg text-muted-foreground italic">"{state.tagline}"</p>
                    </div>
                </div>

                <div>
                    <h4 className="font-semibold mb-2">{t('business.branding.results.colorTheme')}</h4>
                    {/* @ts-ignore */}
                    {state.colorTheme && (
                        <div className="flex gap-4">
                            {/* @ts-ignore */}
                            {Object.entries(state.colorTheme).map(([key, value]) => (
                                <div key={key} className='flex flex-col items-center gap-2'>
                                    <div 
                                        className="h-16 w-16 rounded-md border"
                                        style={{ backgroundColor: value as string }}
                                    />
                                    <div className='text-center'>
                                        <p className="text-sm font-medium capitalize">{key}</p>
                                        <p className="text-xs text-muted-foreground">{value as string}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

            </CardContent>
        </Card>
      )}
    </>
  );
}
