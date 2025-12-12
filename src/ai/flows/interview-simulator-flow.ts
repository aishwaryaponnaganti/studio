'use server';

/**
 * @fileOverview An AI flow for simulating a job interview.
 *
 * - simulateInterview - Generates a set of interview questions, answers, and tips.
 * - InterviewSimulatorInput - The input type for the simulateInterview function.
 * - InterviewSimulatorOutput - The return type for the simulateInterview function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const InterviewSimulatorInputSchema = z.object({
  jobTitle: z.string().describe('The job title the user wants to practice interviewing for.'),
});
export type InterviewSimulatorInput = z.infer<typeof InterviewSimulatorInputSchema>;

const InterviewSimulatorOutputSchema = z.object({
  questions: z.array(z.object({
    question: z.string().describe('A relevant interview question for the specified job title.'),
    modelAnswer: z.string().describe('A well-structured model answer for the question.'),
  })).describe('A list of 5-7 interview questions with model answers.'),
  preparationTips: z.array(z.string()).describe('A list of 3-4 actionable tips for interview preparation.'),
  confidenceTips: z.array(z.string()).describe('A list of 3-4 tips to boost confidence during the interview.'),
});
export type InterviewSimulatorOutput = z.infer<typeof InterviewSimulatorOutputSchema>;

export async function simulateInterview(
  input: InterviewSimulatorInput
): Promise<InterviewSimulatorOutput> {
  return interviewSimulatorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'interviewSimulatorPrompt',
  input: { schema: InterviewSimulatorInputSchema },
  output: { schema: InterviewSimulatorOutputSchema },
  prompt: `You are an expert HR manager and career coach for women in India. Your goal is to create a job interview practice session for a first-time female job seeker.

The user wants to practice for the following job: "{{{jobTitle}}}"

Generate a complete practice set that includes:
1.  **Questions:** 5-7 relevant interview questions for this role, ranging from basic HR questions to role-specific ones.
2.  **Model Answers:** For each question, provide a strong, well-structured model answer. The answers should be adaptable and reflect confidence and competence. Frame them as examples a user can learn from.
3.  **Preparation Tips:** 3-4 practical tips the user should do *before* the interview (e.g., research the company, prepare questions to ask).
4.  **Confidence Tips:** 3-4 encouraging tips to remember *during* the interview (e.g., maintain eye contact, speak clearly, it's okay to pause).

The tone should be encouraging, supportive, and empowering.`,
});

const interviewSimulatorFlow = ai.defineFlow(
  {
    name: 'interviewSimulatorFlow',
    inputSchema: InterviewSimulatorInputSchema,
    outputSchema: InterviewSimulatorOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
