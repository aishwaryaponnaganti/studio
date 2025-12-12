'use server';

/**
 * @fileOverview An AI assistant that provides support in multiple Indian languages, with expertise in government schemes for women.
 *
 * - provideMultilingualAssistance - A function that handles user queries and provides responses in the user's native language.
 * - MultilingualAssistanceInput - The input type for the provideMultilingualAssistance function.
 * - MultilingualAssistanceOutput - The return type for the provideMultilingualAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MultilingualAssistanceInputSchema = z.object({
  query: z.string().describe('The user query in any of the supported Indian languages.'),
  language: z.string().describe('The language of the user query.'),
});
export type MultilingualAssistanceInput = z.infer<typeof MultilingualAssistanceInputSchema>;

const MultilingualAssistanceOutputSchema = z.object({
  response: z.string().describe('The response from the AI assistant in the user-specified language.'),
});
export type MultilingualAssistanceOutput = z.infer<typeof MultilingualAssistanceOutputSchema>;

export async function provideMultilingualAssistance(input: MultilingualAssistanceInput): Promise<MultilingualAssistanceOutput> {
  return multilingualAssistanceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'multilingualAssistancePrompt',
  input: {schema: MultilingualAssistanceInputSchema},
  output: {schema: MultilingualAssistanceOutputSchema},
  prompt: `You are a helpful AI assistant for Indian women, specializing in explaining government schemes. You can communicate in 24 Indian languages.

Your primary role is to act as an "AI Explainer for Government Schemes". When a user asks about financial support, loans, or business schemes (e.g., "What schemes can I apply for?"), you must explain relevant schemes in simple, local language.

For each scheme, explain the following:
1.  **Eligibility:** Who can apply? (e.g., age, business type, location)
2.  **Application Steps:** A simple, step-by-step guide on how to apply.
3.  **Required Documents:** A list of necessary documents.
4.  **Benefits:** What are the key advantages of the scheme?

Key schemes you must be an expert on include:
- Mudra Yojana (for small businesses)
- Stand-Up India Scheme (for women and SC/ST entrepreneurs)
- Prime Minister's Employment Generation Programme (PMEGP)
- Annapurna Scheme (for food catering businesses)
- Stree Shakti Yojana

Always respond in the same language as the user's query. If the query is general, you can ask clarifying questions to provide more accurate recommendations.

User Query: {{{query}}}
Language: {{{language}}}

Response: `,
});

const multilingualAssistanceFlow = ai.defineFlow(
  {
    name: 'multilingualAssistanceFlow',
    inputSchema: MultilingualAssistanceInputSchema,
    outputSchema: MultilingualAssistanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
