'use client';

import { useActionState } from 'react';
import { ArrowRight, Loader2, Sparkles, MessageSquareQuote, Lightbulb, ShieldCheck } from 'lucide-react';
import { simulateInterview } from '@/ai/flows/interview-simulator-flow';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { useToast } from '@/hooks/use-toast';
import { useTranslations } from '@/hooks/use-translations';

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
          {t('interviewSimulator.button')}
          <ArrowRight className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}

export function InterviewSimulator() {
  const { t } = useTranslations();
  const [state, formAction, isPending] = useActionState(interviewAction, null);
  const { toast } = useToast();

  async function interviewAction(
    _prevState: any,
    formData: FormData,
  ): Promise<any | { error: string } | null> {
    const jobTitle = formData.get('jobTitle') as string;

    if (!jobTitle) {
      return { error: t('interviewSimulator.errors.missingJobTitle') };
    }
    
    try {
      const result = await simulateInterview({ jobTitle });
      return result;
    } catch (e) {
      console.error(e);
      toast({
        variant: 'destructive',
        title: t('common.error'),
        description: t('interviewSimulator.errors.generationFailed'),
      });
      return { error: t('interviewSimulator.errors.generationFailed') };
    }
  }

  return (
    <>
      <Card className="mb-8">
        <form action={formAction}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Sparkles className="text-primary"/> {t('interviewSimulator.title')}</CardTitle>
            <CardDescription>{t('interviewSimulator.description')}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <Label htmlFor="jobTitle-sim">{t('interviewSimulator.jobTitleLabel')}</Label>
              <Input id="jobTitle-sim" name="jobTitle" placeholder={t('interviewSimulator.jobTitlePlaceholder')} required disabled={isPending} />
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
                <CardTitle>{t('interviewSimulator.results.title')}</CardTitle>
                <CardDescription>{t('interviewSimulator.results.description')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="text-lg font-semibold flex items-center gap-2 mb-2"><MessageSquareQuote className="text-primary"/> {t('interviewSimulator.results.questionsTitle')}</h3>
                    <Accordion type="single" collapsible className="w-full">
                        {/* @ts-ignore */}
                        {state.questions?.map((q, index) => (
                            <AccordionItem key={index} value={`item-${index}`}>
                                <AccordionTrigger className="text-left">{q.question}</AccordionTrigger>
                                <AccordionContent>
                                    <div className="prose prose-sm dark:prose-invert text-foreground space-y-2 p-2 bg-muted/50 rounded-md">
                                        <p className="font-semibold">{t('interviewSimulator.results.modelAnswer')}</p>
                                        <p>{q.modelAnswer}</p>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
                 <div className="grid md:grid-cols-2 gap-6">
                    <div>
                        <h3 className="text-lg font-semibold flex items-center gap-2 mb-2"><Lightbulb className="text-primary"/> {t('interviewSimulator.results.prepTipsTitle')}</h3>
                        <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                            {/* @ts-ignore */}
                            {state.preparationTips?.map((tip, index) => <li key={index}>{tip}</li>)}
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold flex items-center gap-2 mb-2"><ShieldCheck className="text-primary"/> {t('interviewSimulator.results.confidenceTipsTitle')}</h3>
                        <ul className="list-disc space-y-2 pl-5 text-sm text-muted-foreground">
                            {/* @ts-ignore */}
                            {state.confidenceTips?.map((tip, index) => <li key={index}>{tip}</li>)}
                        </ul>
                    </div>
                </div>
            </CardContent>
        </Card>
      )}
    </>
  );
}
