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
  prompt: `Summarize the following business idea, highlighting its key strengths, weaknesses, and potential improvements:\n\nBusiness Idea: {{{businessIdea}}}`,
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
