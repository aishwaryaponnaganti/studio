'use server';

/**
 * @fileOverview An AI flow for generating a complete business branding kit.
 *
 * - generateBranding - A function that creates a branding kit from a business idea.
 * - GenerateBrandingInput - The input type for the generateBranding function.
 * - GenerateBrandingOutput - The return type for the generateBranding function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateBrandingInputSchema = z.object({
  businessIdea: z.string().describe('A simple description of the business idea.'),
});
export type GenerateBrandingInput = z.infer<typeof GenerateBrandingInputSchema>;

const GenerateBrandingOutputSchema = z.object({
  name: z.string().describe('A creative and suitable name for the business.'),
  tagline: z.string().describe('A catchy and memorable tagline for the business.'),
  logoSvg: z
    .string()
    .describe(
      'An elegant and simple SVG string for a logo. The SVG should be minimalist, use stroke instead of fill where possible, and not contain any text. It must use `currentColor` for stroke or fill to adapt to theme colors. The SVG should be a single path or a few simple shapes.'
    ),
  colorTheme: z.object({
    primary: z.string().describe('A hex color code for the primary brand color (e.g., #FF6B6B).'),
    secondary: z.string().describe('A hex color code for the secondary brand color (e.g., #4ECDC4).'),
    accent: z.string().describe('A hex color code for the accent brand color (e.g., #F7FFF7).'),
  }),
});
export type GenerateBrandingOutput = z.infer<typeof GenerateBrandingOutputSchema>;

export async function generateBranding(input: GenerateBrandingInput): Promise<GenerateBrandingOutput> {
  return generateBrandingFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBrandingPrompt',
  input: { schema: GenerateBrandingInputSchema },
  output: { schema: GenerateBrandingOutputSchema },
  prompt: `You are a world-class branding expert for female entrepreneurs in India. Your task is to generate a complete branding kit from a simple business idea.

The branding should be modern, empowering, and culturally relevant.

Business Idea: "{{{businessIdea}}}"

Generate the following:
1.  **Business Name:** A creative, memorable, and suitable name.
2.  **Tagline:** A short, catchy tagline.
3.  **Logo SVG:** A simple, elegant, and abstract SVG logo. It must be a string. It must NOT contain any text. Use "currentColor" for stroke or fill colors so it adapts to the website's theme. For example: \`<svg viewBox="0 0 100 100"><path d="M10 10 L90 90" stroke="currentColor" stroke-width="2"/></svg>\`.
4.  **Color Theme:** A harmonious color palette with primary, secondary, and accent colors in hex format.`,
});

const generateBrandingFlow = ai.defineFlow(
  {
    name: 'generateBrandingFlow',
    inputSchema: GenerateBrandingInputSchema,
    outputSchema: GenerateBrandingOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
