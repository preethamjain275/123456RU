'use server';
/**
 * @fileOverview This file defines a Genkit flow for estimating wait times in a queue.
 *
 * - estimateWaitTime - A function that calculates the estimated wait time for a given token.
 * - EstimateWaitTimeInput - The input type for the estimateWaitTime function.
 * - EstimateWaitTimeOutput - The return type for the estimateWaitTime function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

// Input schema for the estimateWaitTime flow
const EstimateWaitTimeInputSchema = z.object({
  centerId: z.string().describe('The ID of the service center.'),
  serviceType: z.string().describe('The type of service being requested.'),
  queuePosition: z.number().int().positive().describe('The current position of the user in the queue (1-based index).'),
  // This value is expected to be fetched by a backend service and provided to the Genkit flow.
  averageServiceTimePerPersonMinutes: z.number().positive().describe('The historical average service time per person for this service type at this center, in minutes.'),
});
export type EstimateWaitTimeInput = z.infer<typeof EstimateWaitTimeInputSchema>;

// Output schema for the estimateWaitTime flow
const EstimateWaitTimeOutputSchema = z.object({
  estimatedWaitTimeMinutes: z.number().int().min(0).describe('The estimated wait time for the user in minutes.'),
  reasoning: z.string().describe('A brief explanation of how the estimated wait time was calculated.'),
});
export type EstimateWaitTimeOutput = z.infer<typeof EstimateWaitTimeOutputSchema>;

// Define the prompt for the AI model to calculate the estimated wait time
const estimateWaitTimePrompt = ai.definePrompt({
  name: 'estimateWaitTimePrompt',
  input: { schema: EstimateWaitTimeInputSchema },
  output: { schema: EstimateWaitTimeOutputSchema },
  prompt: `You are an intelligent queue management assistant. Your task is to estimate the wait time for a user based on their position in the queue and the average service time per person.

Current Queue Details:
- User's position in queue: {{{queuePosition}}}
- Average service time per person for this service: {{{averageServiceTimePerPersonMinutes}}} minutes

Calculate the estimated total wait time in minutes for the user. Assume that service is sequential and each person ahead of the user takes the average service time. Provide the estimated wait time and a brief reasoning for your calculation.
`,
});

// Define the Genkit flow for estimating wait times
const estimateWaitTimeFlow = ai.defineFlow(
  {
    name: 'estimateWaitTimeFlow',
    inputSchema: EstimateWaitTimeInputSchema,
    outputSchema: EstimateWaitTimeOutputSchema,
  },
  async (input) => {
    const { output } = await estimateWaitTimePrompt(input);
    if (!output) {
      throw new Error('Failed to get estimated wait time from the AI model.');
    }
    return output;
  }
);

/**
 * Estimates the wait time for a user in a queue based on their position and average service time.
 * @param input - The input containing center ID, service type, queue position, and average service time.
 * @returns The estimated wait time in minutes and the reasoning.
 */
export async function estimateWaitTime(input: EstimateWaitTimeInput): Promise<EstimateWaitTimeOutput> {
  return estimateWaitTimeFlow(input);
}
