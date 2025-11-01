'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { ArrowRight, Landmark, Loader2 } from 'lucide-react';
import { summarizeBusinessIdea } from '@/ai/flows/summarize-business-idea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const fundingSchemes = [
  { name: 'Mudra Yojana', description: 'Collateral-free loans up to ₹10 lakh for non-corporate, non-farm small/micro enterprises.', interest: 'Varies by bank', eligibility: 'All non-farm businesses' },
  { name: 'Stand-Up India', description: 'Bank loans between ₹10 lakh and ₹1 Crore to at least one SC/ST and one woman borrower per bank branch.', interest: 'Base Rate + 3% + Tenor Premium', eligibility: 'SC/ST or Women Entrepreneurs' },
  { name: 'PMEGP', description: 'A credit-linked subsidy programme for setting up of new micro-enterprises in the non-farm sector.', interest: 'Varies', eligibility: 'Above 18 years, passed 8th standard' },
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          Analyze My Idea
          <ArrowRight className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}

export function BusinessTab() {
  const [state, formAction] = useActionState(summarizeBusinessIdeaAction, null);

  async function summarizeBusinessIdeaAction(
    _prevState: any,
    formData: FormData,
  ): Promise<{ summary: string } | { error: string } | null> {
    const businessIdea = formData.get('businessIdea') as string;
    if (!businessIdea || businessIdea.trim().length < 20) {
      return { error: 'Please provide a detailed business idea (at least 20 characters).' };
    }
    try {
      const result = await summarizeBusinessIdea({ businessIdea });
      return result;
    } catch (e) {
      return { error: 'Failed to analyze idea. Please try again.' };
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <form action={formAction}>
            <CardHeader>
              <CardTitle>AI Business Idea Analyzer</CardTitle>
              <CardDescription>Share your business idea, and our AI will provide constructive feedback, suggest improvements, and identify potential challenges.</CardDescription>
            </CardHeader>
            <CardContent>
              <Label htmlFor="business-idea" className="sr-only">Your Business Idea</Label>
              <Textarea
                id="business-idea"
                name="businessIdea"
                placeholder="Describe your business idea in detail here..."
                rows={8}
                required
                minLength={20}
              />
               {state?.error && (
                <p className="text-sm font-medium text-destructive mt-2">{state.error}</p>
              )}
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>

        {state?.summary && (
          <Card>
            <CardHeader>
              <CardTitle>AI Analysis Result</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-foreground space-y-4">
                {state.summary.split('\n').map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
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
      </div>
    </div>
  );
}
