'use server';

/**
 * @fileOverview An AI assistant that provides support in multiple Indian languages.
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
  prompt: `You are a helpful AI assistant for Indian women.  You can communicate in 24 Indian languages.

  The user will ask a question in their native language. You must respond to the query in the same language as the question.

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
