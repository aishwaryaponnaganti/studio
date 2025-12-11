'use server';

/**
 * @fileOverview An AI flow for providing personalized career advice and skill mapping.
 *
 * - suggestCareerPath - A function that analyzes user skills and interests to suggest a career path.
 * - CareerPathInput - The input type for the suggestCareerPath function.
 * - CareerPathOutput - The return type for the suggestCareerPath function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const CareerPathInputSchema = z.object({
  currentSkills: z
    .string()
    .describe('A comma-separated list of the user\'s current skills (e.g., "cooking, can read English, basic math").'),
  interests: z
    .string()
    .describe('A comma-separated list of the user\'s interests (e.g., "helping people, making clothes, computers").'),
});
export type CareerPathInput = z.infer<typeof CareerPathInputSchema>;

const CareerPathOutputSchema = z.object({
  jobSuggestions: z.array(z.object({
    title: z.string().describe('The title of the suggested job.'),
    reason: z.string().describe('A brief explanation of why this job is a good fit.'),
    isImmediate: z.boolean().describe('Whether this job is suitable immediately with current skills.'),
  })).describe('A list of up to 3 job suggestions.'),
  skillDevelopmentPlan: z.object({
    recommendedSkills: z.array(z.object({
      skill: z.string().describe('A skill to learn.'),
      reason: z.string().describe('Why this skill is valuable for the user\'s career path.'),
    })).describe('A list of skills the user should consider learning.'),
    roadmap: z.string().describe('A simple, encouraging 30-day plan to start learning one of the recommended skills.'),
  }).describe('A plan for skill development.'),
  futureCareers: z.array(z.object({
    title: z.string().describe('A potential future career title after upskilling.'),
    path: z.string().describe('A brief description of the path to achieve this future career.'),
  })).describe('A list of up to 2 long-term career aspirations.'),
});
export type CareerPathOutput = z.infer<typeof CareerPathOutputSchema>;

export async function suggestCareerPath(
  input: CareerPathInput
): Promise<CareerPathOutput> {
  return careerAdvisorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerAdvisorPrompt',
  input: { schema: CareerPathInputSchema },
  output: { schema: CareerPathOutputSchema },
  prompt: `You are an expert career counselor for Indian women, specializing in both formal and informal sectors. Your goal is to provide a personalized, encouraging, and actionable career roadmap.

Analyze the user's current skills and interests to generate a plan.

User's Current Skills: {{{currentSkills}}}
User's Interests: {{{interests}}}

Based on this, provide:
1.  **Job Suggestions:** Suggest 2-3 jobs. For each, specify if it's an immediate fit ('isImmediate: true') or requires some training ('isImmediate: false'). Explain why each job is a good match.
2.  **Skill Development Plan:** Recommend 2-3 new skills that would significantly improve their career prospects. Create a simple, encouraging 30-day "Getting Started" roadmap for one of those skills.
3.  **Future Careers:** Suggest 1-2 aspirational, long-term career goals they can achieve after upskilling.

Your tone should be simple, positive, and motivating. Make the user feel capable and hopeful. Focus on practical, achievable steps.`,
});

const careerAdvisorFlow = ai.defineFlow(
  {
    name: 'careerAdvisorFlow',
    inputSchema: CareerPathInputSchema,
    outputSchema: CareerPathOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
