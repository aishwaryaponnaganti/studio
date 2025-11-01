'use server';

/**
 * @fileOverview Summarizes user-submitted business ideas, highlighting key strengths,
 * weaknesses, and potential improvements.
 *
 * - summarizeBusinessIdea - A function that summarizes a business idea.
 * - SummarizeBusinessIdeaInput - The input type for the summarizeBusinessIdea function.
 * - SummarizeBusinessIdeaOutput - The return type for the summarizeBusinessIdea function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeBusinessIdeaInputSchema = z.object({
  businessIdea: z
    .string()
    .describe('The business idea to summarize. This should be a detailed description.'),
});
export type SummarizeBusinessIdeaInput = z.infer<typeof SummarizeBusinessIdeaInputSchema>;

const SummarizeBusinessIdeaOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise AI-generated summary of the business idea, highlighting its key strengths, weaknesses, and potential improvements.'
    ),
});
export type SummarizeBusinessIdeaOutput = z.infer<typeof SummarizeBusinessIdeaOutputSchema>;

export async function summarizeBusinessIdea(input: SummarizeBusinessIdeaInput): Promise<SummarizeBusinessIdeaOutput> {
  return summarizeBusinessIdeaFlow(input);
}

const summarizeBusinessIdeaPrompt = ai.definePrompt({
  name: 'summarizeBusinessIdeaPrompt',
  input: {schema: SummarizeBusinessIdeaInputSchema},
  output: {schema: SummarizeBusinessIdeaOutputSchema},
  prompt: `You are a world-class business analyst and startup mentor. Your goal is to provide constructive, actionable feedback on a user's business idea.

Analyze the following business idea in detail. Structure your response into the following sections:

1.  **Overall Summary:** A brief, high-level overview of the idea.
2.  **Key Strengths:** Identify 2-3 major strengths or unique selling propositions. What makes this idea stand out?
3.  **Potential Challenges & Risks:** Identify 2-3 significant hurdles, market challenges, or risks the user should be aware of.
4.  **Actionable Suggestions for Improvement:** Provide 2-3 concrete, practical steps the user could take to refine their idea, mitigate risks, or improve their chances of success.

Your tone should be encouraging but realistic. Provide insights that a budding entrepreneur would find genuinely helpful.

Business Idea:
{{{businessIdea}}}`,
});

const summarizeBusinessIdeaFlow = ai.defineFlow(
  {
    name: 'summarizeBusinessIdeaFlow',
    inputSchema: SummarizeBusinessIdeaInputSchema,
    outputSchema: SummarizeBusinessIdeaOutputSchema,
  },
  async input => {
    const {output} = await summarizeBusinessIdeaPrompt(input);
    return output!;
  }
);
