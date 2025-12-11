'use server';

/**
 * @fileOverview A flow that generates personalized insights based on user's logged data.
 *
 * - generatePersonalizedInsights - A function that generates personalized insights.
 * - GeneratePersonalizedInsightsInput - The input type for the generatePersonalizedInsights function.
 * - GeneratePersonalizedInsightsOutput - The return type for the generatePersonalizedInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedInsightsInputSchema = z.object({
  medicationLogs: z.string().describe('Medication logs including date, time, and dosage.'),
  symptomLogs: z.string().describe('Symptom logs including severity levels and notes.'),
  dietLogs: z.string().describe('Diet logs including meals and water intake.'),
  exerciseLogs: z.string().describe('Exercise logs.'),
});
export type GeneratePersonalizedInsightsInput = z.infer<typeof GeneratePersonalizedInsightsInputSchema>;

const GeneratePersonalizedInsightsOutputSchema = z.object({
  insights: z.string().describe('Personalized insights based on the logged data.'),
});
export type GeneratePersonalizedInsightsOutput = z.infer<typeof GeneratePersonalizedInsightsOutputSchema>;

export async function generatePersonalizedInsights(input: GeneratePersonalizedInsightsInput): Promise<GeneratePersonalizedInsightsOutput> {
  return generatePersonalizedInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedInsightsPrompt',
  input: {schema: GeneratePersonalizedInsightsInputSchema},
  output: {schema: GeneratePersonalizedInsightsOutputSchema},
  prompt: `You are an AI health assistant providing personalized insights based on the user\'s logged data related to their GLP-1 medication.

  Analyze the following data and provide insightful and actionable advice to the user. Focus on identifying trends and correlations between medication, symptoms, diet, and exercise.

  Medication Logs: {{{medicationLogs}}}
  Symptom Logs: {{{symptomLogs}}}
  Diet Logs: {{{dietLogs}}}
  Exercise Logs: {{{exerciseLogs}}}
  `,
});

const generatePersonalizedInsightsFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedInsightsFlow',
    inputSchema: GeneratePersonalizedInsightsInputSchema,
    outputSchema: GeneratePersonalizedInsightsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
