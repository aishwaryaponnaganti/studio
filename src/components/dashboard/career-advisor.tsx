
'use client';

import { useActionState, useState } from 'react';
import { ArrowRight, Loader2, Sparkles, Star, Zap, Briefcase } from 'lucide-react';
import { suggestCareerPath } from '@/ai/flows/career-advisor-flow';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useTranslations } from '@/hooks/use-translations';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';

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
          {t('careerAdvisor.button')}
          <Sparkles className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}

export function CareerAdvisor() {
  const { t } = useTranslations();
  const [state, formAction, isPending] = useActionState(careerAdvisorAction, null);
  const { toast } = useToast();

  async function careerAdvisorAction(
    _prevState: any,
    formData: FormData,
  ): Promise<any | { error: string } | null> {
    const currentSkills = formData.get('currentSkills') as string;
    const interests = formData.get('interests') as string;

    if (!currentSkills || !interests) {
      return { error: t('careerAdvisor.errors.missingFields') };
    }
    
    try {
      const result = await suggestCareerPath({ currentSkills, interests });
      return result;
    } catch (e) {
      console.error(e);
      toast({
        variant: 'destructive',
        title: t('common.error'),
        description: t('careerAdvisor.errors.generationFailed'),
      });
      return { error: t('careerAdvisor.errors.generationFailed') };
    }
  }

  return (
    <>
      <Card className="mb-8 border-primary/50 border-2">
        <form action={formAction}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Sparkles className="text-primary"/> {t('careerAdvisor.title')}</CardTitle>
            <CardDescription>{t('careerAdvisor.description')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="currentSkills">{t('careerAdvisor.skillsLabel')}</Label>
                <Input id="currentSkills" name="currentSkills" placeholder={t('careerAdvisor.skillsPlaceholder')} required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="interests">{t('careerAdvisor.interestsLabel')}</Label>
                <Input id="interests" name="interests" placeholder={t('careerAdvisor.interestsPlaceholder')} required />
              </div>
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
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold font-headline mb-4">{t('careerAdvisor.results.jobSuggestions.title')}</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {/* @ts-ignore */}
              {state.jobSuggestions?.map((job: any, index: number) => (
                 <Card key={index} className={job.isImmediate ? 'bg-primary/5' : 'bg-card'}>
                  <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                       <Briefcase className="h-5 w-5 text-primary"/>
                       {job.title}
                       {job.isImmediate && <Badge>{t('careerAdvisor.results.jobSuggestions.immediateFit')}</Badge>}
                    </CardTitle>
                    <CardDescription>{job.reason}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
          
          <div>
             <h3 className="text-xl font-bold font-headline mb-4">{t('careerAdvisor.results.skillPlan.title')}</h3>
             <Alert>
              <Zap className="h-4 w-4" />
              <AlertTitle>{t('careerAdvisor.results.skillPlan.nextStep')}</AlertTitle>
              <AlertDescription>
                <div className="prose prose-sm dark:prose-invert text-foreground space-y-2">
                  {/* @ts-ignore */}
                  <p>{state.skillDevelopmentPlan?.roadmap}</p>
                </div>
              </AlertDescription>
            </Alert>
            <div className="grid md:grid-cols-2 gap-4 mt-4">
               {/* @ts-ignore */}
               {state.skillDevelopmentPlan?.recommendedSkills.map((skill: any, index: number) => (
                <Card key={index}>
                  <CardHeader>
                     <CardTitle className="text-lg">{skill.skill}</CardTitle>
                    <CardDescription>{skill.reason}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

          <div>
             <h3 className="text-xl font-bold font-headline mb-4">{t('careerAdvisor.results.futureCareers.title')}</h3>
             <div className="space-y-4">
              {/* @ts-ignore */}
              {state.futureCareers?.map((career: any, index: number) => (
                <Card key={index}>
                   <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2"><Star className="text-amber-400 fill-amber-400"/> {career.title}</CardTitle>
                    <CardDescription>{career.path}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>

        </div>
      )}
    </>
  );
}

    
