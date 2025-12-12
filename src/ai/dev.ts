'use server';

import { config } from 'dotenv';
config();

import '@/ai/flows/generate-business-plan.ts';
import '@/ai/flows/multilingual-assistant.ts';
import '@/ai/flows/generate-job-descriptions.ts';
import '@/ai/flows/text-to-speech-flow.ts';
import '@/ai/flows/speech-to-text-flow.ts';
import '@/ai/flows/generate-business-prompt.ts';
import '@/ai/flows/career-advisor-flow.ts';
import '@/ai/flows/generate-branding-flow.ts';
import '@/ai/flows/interview-simulator-flow.ts';
