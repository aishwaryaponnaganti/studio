'use client';

import { useActionState, useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, Landmark, Loader2, Mic, Play, Square, Languages, Wand2 } from 'lucide-react';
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
  { name: 'Mudra Yojana', description: 'Collateral-free loans up to ₹10 lakh for non-corporate, non-farm small/micro enterprises.', interest: 'Varies by bank', eligibility: 'All non-farm businesses' },
  { name: 'Stand-Up India', description: 'Bank loans between ₹10 lakh and ₹1 Crore to at least one SC/ST and one woman borrower per bank branch.', interest: 'Base Rate + 3% + Tenor Premium', eligibility: 'SC/ST or Women Entrepreneurs' },
  { name: 'PMEGP', description: 'A credit-linked subsidy programme for setting up of new micro-enterprises in the non-farm sector.', interest: 'Varies', eligibility: 'Above 18 years, passed 8th standard' },
];

const indianBanks = [
  { name: 'State Bank of India', description: 'India\'s largest public sector bank.', website: 'https://www.sbi.co.in' },
  { name: 'Punjab National Bank', description: 'One of the oldest banks in India.', website: 'https://www.pnbindia.in' },
  { name: 'Bank of Baroda', description: 'A major Indian multinational, public sector banking company.', website: 'https://www.bankofbaroda.in' },
  { name: 'Canara Bank', description: 'A leading public sector bank with a large network.', website: 'https://www.canarabank.com' },
  { name: 'Union Bank of India', description: 'One of the leading public sector banks of the country.', website: 'https://www.unionbankofindia.co.in' },
  { name: 'Bank of India', description: 'A prominent commercial bank under the Ministry of Finance.', website: 'https://www.bankofindia.co.in' },
  { name: 'Indian Bank', description: 'A major public sector bank headquartered in Chennai.', website: 'https://www.indianbank.in' },
  { name: 'HDFC Bank', description: 'India\'s largest private sector bank by assets.', website: 'https://www.hdfcbank.com' },
  { name: 'ICICI Bank', description: 'A multinational banking and financial services company.', website: 'https://www.icicibank.com' },
  { name: 'Axis Bank', description: 'One of the largest private sector banks in India.', website: 'https://www.axisbank.com' },
  { name: 'Kotak Mahindra Bank', description: 'A leading Indian private sector bank.', website: 'https://www.kotak.com' },
  { name: 'IndusInd Bank', description: 'Specializes in retail banking services.', website: 'https://www.indusind.com' },
  { name: 'Yes Bank', description: 'A high-end private sector bank.', website: 'https://www.yesbank.in' },
  { name: 'Federal Bank', description: 'A major Indian commercial bank in the private sector.', website: 'https://www.federalbank.co.in' },
  { name: 'Bandhan Bank', description: 'Focuses on microfinance and retail banking.', website: 'https://www.bandhanbank.com' },
  { name: 'RBL Bank', description: 'A fast-growing private sector bank.', website: 'https://www.rblbank.com' },
  { name: 'South Indian Bank', description: 'A major private sector bank headquartered in Kerala.', website: 'https://www.southindianbank.com' },
];

function SubmitButton({ pending }: { pending: boolean }) {
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          Generate Business Plan
          <ArrowRight className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}

export function BusinessTab() {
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
      return { error: 'Please provide a detailed business idea (at least 20 characters).' };
    }
    try {
      const result = await generateBusinessPlan({ businessIdea });
      return result;
    } catch (e) {
      return { error: 'Failed to generate business plan. Please try again.' };
    }
  }

  const handleGeneratePrompt = async () => {
    if (!ideaText || ideaText.trim().length < 10) {
       toast({ variant: 'destructive', title: 'Idea Too Short', description: 'Please enter a brief business idea first (at least 10 characters).' });
       return;
    }
    setIsGenerating(true);
    try {
      const { efficientPrompt } = await generateBusinessPrompt({ businessIdea: ideaText });
      setIdeaText(efficientPrompt);
    } catch (error) {
      toast({ variant: 'destructive', title: 'Prompt Generation Failed', description: 'Could not generate a better prompt. Please try again.' });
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
      // Specify the MIME type for wider compatibility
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
            toast({ variant: 'destructive', title: 'Transcription Failed', description: 'Could not transcribe audio. Please try again.' });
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
      toast({ variant: 'destructive', title: 'Microphone Error', description: 'Could not access microphone. Please check permissions.' });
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
      toast({ variant: 'destructive', title: 'Playback Failed', description: 'Could not generate audio for the business plan. Please try again.' });
    } finally {
      setIsSynthesizing(false);
    }
  };

  const isProcessing = isPending || isRecording || isTranscribing || isSynthesizing || isGenerating;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <form action={formAction}>
            <CardHeader>
              <CardTitle>AI Business Plan Generator</CardTitle>
              <CardDescription>Enter a simple idea, refine it with AI into a detailed prompt, and then generate a full business plan.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row gap-2">
                   <div className="flex items-center gap-2">
                    <Languages className="text-muted-foreground" />
                    <Select onValueChange={setLanguage} defaultValue={language} disabled={isProcessing}>
                      <SelectTrigger className="w-full sm:w-[120px]">
                        <SelectValue placeholder="Language" />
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
                    {isRecording ? 'Stop' : isTranscribing ? 'Transcribing...' : 'Record Idea'}
                  </Button>
                   <Button type="button" variant="outline" onClick={handleGeneratePrompt} disabled={isProcessing} className="w-full sm:w-auto">
                    {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2"/>}
                    {isGenerating ? 'Generating...' : 'Generate Prompt'}
                  </Button>
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="business-idea">Your Business Idea</Label>
                  <Textarea
                    id="business-idea"
                    name="businessIdea"
                    placeholder="e.g., 'An app for selling handmade crafts by rural women' or use the voice recorder."
                    rows={8}
                    required
                    minLength={20}
                    value={ideaText}
                    onChange={(e) => setIdeaText(e.target.value)}
                    disabled={isProcessing}
                  />
                  <p className="text-xs text-muted-foreground">Start with a simple idea, then click "Generate Prompt" to let AI expand it for a better analysis.</p>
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
              <CardTitle>AI-Generated Business Plan</CardTitle>
              <Button onClick={handlePlayAnalysis} disabled={isSynthesizing || isRecording} size="icon" variant="outline">
                {isSynthesizing ? <Loader2 className="animate-spin" /> : <Play />}
                <span className="sr-only">Play Business Plan</span>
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
        <h2 className="text-2xl font-bold font-headline">Funding Assistance</h2>
        {fundingSchemes.map(scheme => (
          <Card key={scheme.name}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Landmark className="text-primary"/>{scheme.name}</CardTitle>
              <CardDescription>{scheme.description}</CardDescription>
            </CardHeader>
            <CardContent className="text-sm space-y-2">
              <p><strong>Interest Rate:</strong> {scheme.interest}</p>
              <p><strong>Eligibility:</strong> {scheme.eligibility}</p>
            </CardContent>
            <CardFooter>
              <Button variant="secondary" className="w-full">Learn More</Button>
            </CardFooter>
          </Card>
        ))}

        <h2 className="text-2xl font-bold font-headline mt-8">Explore Banks</h2>
         {indianBanks.map(bank => (
          <Card key={bank.name}>
            <CardHeader className='pb-4'>
              <CardTitle className="flex items-center gap-2 text-xl"><Landmark className="text-primary h-5 w-5"/>{bank.name}</CardTitle>
              <CardDescription>{bank.description}</CardDescription>
            </CardHeader>
            <CardFooter>
              <Button variant="outline" className="w-full" asChild>
                <Link href={bank.website} target="_blank" rel="noopener noreferrer">
                  Visit Website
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
