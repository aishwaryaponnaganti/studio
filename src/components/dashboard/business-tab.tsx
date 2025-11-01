'use client';

import { useActionState } from 'react';
import Link from 'next/link';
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

const indianBanks = [
  // Public Sector Banks
  { name: 'State Bank of India', description: 'India\'s largest public sector bank.', website: 'https://www.sbi.co.in' },
  { name: 'Punjab National Bank', description: 'One of the oldest banks in India.', website: 'https://www.pnbindia.in' },
  { name: 'Bank of Baroda', description: 'A major Indian multinational, public sector banking company.', website: 'https://www.bankofbaroda.in' },
  { name: 'Canara Bank', description: 'A leading public sector bank with a large network.', website: 'https://www.canarabank.com' },
  { name: 'Union Bank of India', description: 'One of the leading public sector banks of the country.', website: 'https://www.unionbankofindia.co.in' },
  { name: 'Bank of India', description: 'A prominent commercial bank under the Ministry of Finance.', website: 'https://www.bankofindia.co.in' },
  { name: 'Indian Bank', description: 'A major public sector bank headquartered in Chennai.', website: 'https://www.indianbank.in' },

  // Private Sector Banks
  { name: 'HDFC Bank', description: 'India\'s largest private sector bank by assets.', website: 'https://www.hdfcbank.com' },
  { name: 'ICICI Bank', description: 'A multinational banking and financial services company.', website: 'https://www.icicibank.com' },
  { name: 'Axis Bank', description: 'One of the largest private sector banks in India.', website: 'https://www.axisbank.com' },
  { name: 'Kotak Mahindra Bank', description: 'A leading Indian private sector bank.', website: 'https://www.kotak.com' },
  { name: 'IndusInd Bank', description: 'Specializes in retail banking services.', website: 'https://www.indusind.com' },
  { name: 'Yes Bank', description: 'A high-end private sector bank.', website: 'https://www.yesbank.in' },
  { name: 'Federal Bank', description: 'A major Indian commercial bank in the private sector.', website: 'https://www.federalbank.co.in' },
  
  // Regional and Other Banks
  { name: 'Bandhan Bank', description: 'Focuses on microfinance and retail banking.', website: 'https://www.bandhanbank.com' },
  { name: 'RBL Bank', description: 'A fast-growing private sector bank.', website: 'https://www.rblbank.com' },
  { name: 'South Indian Bank', description: 'A major private sector bank headquartered in Kerala.', website: 'https://www.southindianbank.com' },
];


function SubmitButton() {
  // @ts-ignore
  const { pending } = useActionState();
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
               {/* @ts-ignore */}
               {state?.error && (
                // @ts-ignore
                <p className="text-sm font-medium text-destructive mt-2">{state.error}</p>
              )}
            </CardContent>
            <CardFooter>
              <SubmitButton />
            </CardFooter>
          </form>
        </Card>

        {/* @ts-ignore */}
        {state?.summary && (
          <Card>
            <CardHeader>
              <CardTitle>AI Analysis Result</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-foreground space-y-4">
                {/* @ts-ignore */}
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
    </div>
  );
}
