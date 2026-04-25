'use server';
/**
 * @fileOverview A Smart Visit Planner AI agent.
 *
 * - smartVisitPlanner - A function that handles the smart visit planning process.
 * - SmartVisitPlannerInput - The input type for the smartVisitPlanner function.
 * - SmartVisitPlannerOutput - The return type for the smartVisitPlanner function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartVisitPlannerInputSchema = z.object({
  centerName: z.string().describe('The name of the service center.'),
  date: z.string().describe('The date for the visit, in YYYY-MM-DD format.'),
});
export type SmartVisitPlannerInput = z.infer<typeof SmartVisitPlannerInputSchema>;

const SmartVisitPlannerOutputSchema = z.object({
  bestTimeToVisit: z.string().describe('The recommended best time to visit the center.'),
  expectedCrowdLevel: z.string().describe('The expected crowd level for the chosen date and time (e.g., low, medium, high).'),
  documentsNeeded: z.array(z.string()).describe('A list of documents required for common services at this center.'),
});
export type SmartVisitPlannerOutput = z.infer<typeof SmartVisitPlannerOutputSchema>;

export async function smartVisitPlanner(input: SmartVisitPlannerInput): Promise<SmartVisitPlannerOutput> {
  return smartVisitPlannerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartVisitPlannerPrompt',
  input: {schema: SmartVisitPlannerInputSchema},
  output: {schema: SmartVisitPlannerOutputSchema},
  prompt: `You are an AI assistant for QueueSmart, designed to help citizens plan their visits to service centers in India.

Given the service center name and date, provide recommendations for the best time to visit, the expected crowd level, and a general list of documents typically needed for services at such a center.

Consider typical operating hours (e.g., 9 AM to 5 PM) and common crowd patterns for public service centers in India.

Service Center: {{{centerName}}}
Date: {{{date}}}`,
});

const smartVisitPlannerFlow = ai.defineFlow(
  {
    name: 'smartVisitPlannerFlow',
    inputSchema: SmartVisitPlannerInputSchema,
    outputSchema: SmartVisitPlannerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
