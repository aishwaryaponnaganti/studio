
'use client';

import { useActionState, useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Landmark, Loader2, Mic, Play, Square, Languages, Wand2, FileText, PiggyBank, Shield, GitCompareArrows, CalendarClock, TrendingUp, Users, LocateFixed } from 'lucide-react';
import { generateBusinessPlan } from '@/ai/flows/generate-business-plan';
import { generateBusinessPrompt } from '@/ai/flows/generate-business-prompt';
import { textToSpeech } from '@/ai/flows/text-to-speech-flow';
import { speechToText } from '@/ai/flows/speech-to-text-flow';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useTranslations } from '@/hooks/use-translations';
import { CareerAdvisor } from './career-advisor';
import { BusinessBrandingGenerator } from './business-branding-generator';
import { Switch } from '../ui/switch';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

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

const fundingSchemes = [
  { name: 'Mudra Yojana', descriptionKey: 'mudraYojana.description', interestKey: 'mudraYojana.interest', eligibilityKey: 'mudraYojana.eligibility' },
  { name: 'Stand-Up India', descriptionKey: 'standUpIndia.description', interestKey: 'standUpIndia.interest', eligibilityKey: 'standUpIndia.eligibility' },
  { name: 'PMEGP', descriptionKey: 'pmegp.description', interestKey: 'pmegp.interest', eligibilityKey: 'pmegp.eligibility' },
];

const indianBanks = [
  { name: 'State Bank of India', descriptionKey: 'sbi.description', website: 'https://www.sbi.co.in' },
  { name: 'Punjab National Bank', descriptionKey: 'pnb.description', website: 'https://www.pnbindia.in' },
  { name: 'Bank of Baroda', descriptionKey: 'bob.description', website: 'https://www.bankofbaroda.in' },
  { name: 'HDFC Bank', descriptionKey: 'hdfc.description', website: 'https://www.hdfcbank.com' },
  { name: 'ICICI Bank', descriptionKey: 'icici.description', website: 'https://www.icicibank.com' },
];

const registrationHelp = [
  { name: 'GST Registration', descriptionKey: 'gst.description', benefitsKey: 'gst.benefits' },
  { name: 'MSME Registration', descriptionKey: 'msme.description', benefitsKey: 'msme.benefits' },
  { name: 'FSSAI License', descriptionKey: 'fssai.description', benefitsKey: 'fssai.benefits' },
  { name: 'Trademark Basics', descriptionKey: 'trademark.description', benefitsKey: 'trademark.benefits' },
];

const financialTools = [
  { name: 'sipCalculator', icon: TrendingUp },
  { name: 'autoSaving', icon: PiggyBank },
  { name: 'insurance', icon: Shield },
  { name: 'loanComparison', icon: GitCompareArrows },
  { name: 'emiPlanner', icon: CalendarClock },
];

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
          {t('business.generatePlanButton')}
          <ArrowRight className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}

export function BusinessTab() {
  const { t } = useTranslations();
  const [state, formAction, isPending] = useActionState(generateBusinessPlanAction, null);
  const [ideaText, setIdeaText] = useState('');
  const [language, setLanguage] = useState('en-IN');
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [isSynthesizing, setIsSynthesizing] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const audioPlayerRef = useRef<HTMLAudioElement | null>(null);
  const { toast } = useToast();
  
  const [monitoring, setMonitoring] = useState(false);
  const [shareSchedule, setShareSchedule] = useState(false);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);


  useEffect(() => {
    // @ts-ignore
    if (state?.businessPlan && !state?.error) {
      // Don't clear the text area so the user can see the prompt they used
    }
  }, [state]);

  async function generateBusinessPlanAction(
    _prevState: any,
    formData: FormData,
  ): Promise<{ businessPlan: string } | { error: string } | null> {
    const businessIdea = formData.get('businessIdea') as string;
    if (!businessIdea || businessIdea.trim().length < 20) {
      return { error: t('business.errors.ideaTooShortForPlan') };
    }
    try {
      const result = await generateBusinessPlan({ businessIdea });
      return result;
    } catch (e) {
      return { error: t('business.errors.planGenerationFailed') };
    }
  }

  const handleGeneratePrompt = async () => {
    if (!ideaText || ideaText.trim().length < 10) {
       toast({ variant: 'destructive', title: t('business.errors.ideaTooShortForPrompt.title'), description: t('business.errors.ideaTooShortForPrompt.description') });
       return;
    }
    setIsGenerating(true);
    try {
      const { efficientPrompt } = await generateBusinessPrompt({ businessIdea: ideaText });
      setIdeaText(efficientPrompt);
    } catch (error) {
      toast({ variant: 'destructive', title: t('business.errors.promptGenerationFailed.title'), description: t('business.errors.promptGenerationFailed.description') });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleRecord = async () => {
    if (isRecording) {
      mediaRecorderRef.current?.stop();
      setIsRecording(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const options = { mimeType: 'audio/webm' };
      const mediaRecorder = new MediaRecorder(stream, options);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = event => {
        audioChunksRef.current.push(event.data);
      };

      mediaRecorder.onstop = async () => {
        setIsTranscribing(true);
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          try {
            const { transcription } = await speechToText({
              audioDataUri: base64Audio,
              language: language,
            });
            setIdeaText(transcription);
          } catch (error) {
            console.error('Transcription Error:', error);
            toast({ variant: 'destructive', title: t('business.errors.transcriptionFailed.title'), description: t('business.errors.transcriptionFailed.description') });
          } finally {
            setIsTranscribing(false);
          }
        };
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error('Microphone Error:', err);
      toast({ variant: 'destructive', title: t('business.errors.microphoneError.title'), description: t('business.errors.microphoneError.description') });
    }
  };
  
    const handleMonitoringChange = (checked: boolean) => {
    setMonitoring(checked);
    if (checked) {
      setLocationError(null);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
          toast({
            title: t('employment.monitoring.enabled.title'),
            description: t('employment.monitoring.enabled.description'),
          });
        },
        (error) => {
          console.error('Geolocation Error:', error);
          let description = t('employment.monitoring.error.unknown');
          if (error.code === error.PERMISSION_DENIED) {
            description = t('employment.monitoring.error.permissionDenied');
          } else if (error.code === error.POSITION_UNAVAILABLE) {
            description = t('employment.monitoring.error.unavailable');
          }
          setLocationError(description);
          toast({
            variant: 'destructive',
            title: t('employment.monitoring.error.title'),
            description,
          });
          setMonitoring(false);
          setLocation(null);
        }
      );
    } else {
      setLocation(null);
      setLocationError(null);
      toast({
        title: t('employment.monitoring.disabled.title'),
        description: t('employment.monitoring.disabled.description'),
      });
    }
  };

  const handlePlayAnalysis = async () => {
    // @ts-ignore
    const planText = state?.businessPlan;
    if (!planText || isSynthesizing) return;

    setIsSynthesizing(true);
    try {
      const { audioDataUri } = await textToSpeech({ text: planText, language });
      if (audioPlayerRef.current) {
        audioPlayerRef.current.src = audioDataUri;
        audioPlayerRef.current.play();
      }
    } catch (error) {
      toast({ variant: 'destructive', title: t('business.errors.playbackFailed.title'), description: t('business.errors.playbackFailed.description') });
    } finally {
      setIsSynthesizing(false);
    }
  };

  const isProcessing = isPending || isRecording || isTranscribing || isSynthesizing || isGenerating;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-8">
        <CareerAdvisor />
        <BusinessBrandingGenerator />
        <Card>
          <form action={formAction}>
            <CardHeader>
              <CardTitle>{t('business.generator.title')}</CardTitle>
              <CardDescription>{t('business.generator.description')}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-2">
                   <div className="flex items-center gap-2">
                    <Languages className="text-muted-foreground" />
                    <Select onValueChange={setLanguage} defaultValue={language} disabled={isProcessing}>
                      <SelectTrigger className="w-full sm:w-[120px]">
                        <SelectValue placeholder={t('common.language')} />
                      </SelectTrigger>
                      <SelectContent>
                        {languages.map(lang => (
                          <SelectItem key={lang.code} value={lang.code}>{lang.name}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button type="button" variant="outline" onClick={handleRecord} disabled={isProcessing} className="w-full sm:w-auto">
                    {isRecording ? <Square className="mr-2 text-red-500" /> : <Mic className="mr-2" />}
                    {isRecording ? t('business.recorder.stop') : isTranscribing ? t('business.recorder.transcribing') : t('business.recorder.recordIdea')}
                  </Button>
                   <Button type="button" variant="outline" onClick={handleGeneratePrompt} disabled={isProcessing} className="w-full sm:w-auto">
                    {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2"/>}
                    {isGenerating ? t('common.generating') : t('business.generatePromptButton')}
                  </Button>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="business-idea">{t('business.ideaLabel')}</Label>
                  <Textarea
                    id="business-idea"
                    name="businessIdea"
                    placeholder={t('business.ideaPlaceholder')}
                    rows={8}
                    required
                    minLength={20}
                    value={ideaText}
                    onChange={(e) => setIdeaText(e.target.value)}
                    disabled={isProcessing}
                  />
                  <p className="text-xs text-muted-foreground">{t('business.ideaHelpText')}</p>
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
        {state?.businessPlan && (
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>{t('business.generatedPlan.title')}</CardTitle>
              <Button onClick={handlePlayAnalysis} disabled={isSynthesizing || isRecording} size="icon" variant="outline">
                {isSynthesizing ? <Loader2 className="animate-spin" /> : <Play />}
                <span className="sr-only">{t('business.generatedPlan.playAlt')}</span>
              </Button>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm dark:prose-invert max-w-none text-foreground space-y-4 whitespace-pre-wrap font-body">
                {/* @ts-ignore */}
                {state.businessPlan}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      <div className="space-y-6">
        <Card className="sticky top-20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Users className="text-primary"/> {t('employment.familySafety.title')}</CardTitle>
            <CardDescription>{t('employment.familySafety.description')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4 p-4 border rounded-lg bg-background">
              <div className='flex-grow'>
                <Label htmlFor="safety-monitoring-business" className="font-medium flex items-center gap-2">
                  <LocateFixed className='h-4 w-4'/>
                  {monitoring ? t('employment.monitoring.monitoringActive') : t('employment.monitoring.enableMonitoring')}
                </Label>
                 <p className="text-xs text-muted-foreground mt-1">{t('employment.familySafety.liveLocation')}</p>
              </div>
              <Switch id="safety-monitoring-business" checked={monitoring} onCheckedChange={handleMonitoringChange} />
            </div>
             <div className="flex items-center space-x-4 p-4 border rounded-lg bg-background">
              <div className='flex-grow'>
                <Label htmlFor="share-schedule-business" className="font-medium flex items-center gap-2">
                  <CalendarClock className='h-4 w-4'/>
                  {t('employment.familySafety.shareSchedule.label')}
                </Label>
                <p className="text-xs text-muted-foreground mt-1">{t('employment.familySafety.shareSchedule.description')}</p>
              </div>
              <Switch id="share-schedule-business" checked={shareSchedule} onCheckedChange={setShareSchedule} />
            </div>

            {monitoring && location && (
               <Alert>
                <LocateFixed className="h-4 w-4" />
                <AlertTitle>{t('employment.monitoring.status.title')}</AlertTitle>
                <AlertDescription>
                  {t('employment.monitoring.status.description', { lat: location.latitude.toFixed(4), long: location.longitude.toFixed(4) })}
                </AlertDescription>
              </Alert>
            )}
             {locationError && (
              <Alert variant="destructive">
                <LocateFixed className="h-4 w-4" />
                <AlertTitle>{t('employment.monitoring.error.title')}</AlertTitle>
                <AlertDescription>{locationError}</AlertDescription>
              </Alert>
            )}
            <Button variant="destructive" className="w-full">
              {t('employment.monitoring.sendAlertButton')}
            </Button>
          </CardContent>
        </Card>

        <h2 className="text-2xl font-bold font-headline mt-8">{t('business.funding.title')}</h2>
        {fundingSchemes.map(scheme => (
          <Card key={scheme.name}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Landmark className="text-primary"/>{t(`business.funding.schemes.${scheme.name.toLowerCase().replace(/ /g, '')}.name`)}</CardTitle>
              <CardDescription>{t(`business.funding.schemes.${scheme.descriptionKey}`)}</CardDescription>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <p><strong>{t('business.funding.interestRate')}:</strong> {t(`business.funding.schemes.${scheme.interestKey}`)}</p>
              <p><strong>{t('business.funding.eligibility')}:</strong> {t(`business.funding.schemes.${scheme.eligibilityKey}`)}</p>
            </CardContent>
            <CardFooter>
              <Button variant="secondary" className="w-full">{t('common.learnMore')}</Button>
            </CardFooter>
          </Card>
        ))}

        <h2 className="text-2xl font-bold font-headline mt-8">{t('business.financialTools.title')}</h2>
        {financialTools.map(tool => (
          <Card key={tool.name}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <tool.icon className="text-primary h-5 w-5" />
                {t(`business.financialTools.tools.${tool.name}.title`)}
              </CardTitle>
              <CardDescription>{t(`business.financialTools.tools.${tool.name}.description`)}</CardDescription>
            </CardHeader>
            <CardFooter>
                <Button variant="secondary" className="w-full">{t('business.financialTools.button')}</Button>
            </CardFooter>
          </Card>
        ))}
        
        <h2 className="text-2xl font-bold font-headline mt-8">{t('business.registration.title')}</h2>
        {registrationHelp.map(item => (
          <Card key={item.name}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-xl">
                <FileText className="text-primary h-5 w-5"/>
                {t(`business.registration.items.${item.name.toLowerCase().replace(/ /g, '').replace(/,/g, '')}.name`)}
              </CardTitle>
              <CardDescription>{t(`business.registration.items.${item.descriptionKey}`)}</CardDescription>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
               <p><strong>{t('business.registration.benefits')}:</strong> {t(`business.registration.items.${item.benefitsKey}`)}</p>
            </CardContent>
            <CardFooter>
                <Button variant="secondary" className="w-full">{t('common.learnMore')}</Button>
            </CardFooter>
          </Card>
        ))}

        <h2 className="text-2xl font-bold font-headline mt-8">{t('business.banks.title')}</h2>
         {indianBanks.map(bank => (
          <Card key={bank.name}>
            <CardHeader className='pb-4'>
              <CardTitle className="flex items-center gap-2 text-xl"><Landmark className="text-primary h-5 w-5"/>{bank.name}</CardTitle>
              <CardDescription>{t(`business.banks.list.${bank.descriptionKey}`)}</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="outline" className="w-full" asChild>
                <Link href={bank.website} target="_blank" rel="noopener noreferrer">
                  {t('business.banks.visitWebsite')}
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      <audio ref={audioPlayerRef} className="hidden" />
    </div>
  );
}

    