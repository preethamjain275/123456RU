'use server';
/**
 * @fileOverview An AI-powered chatbot for QueueSmart, answering citizen queries.
 *
 * - queueSmartChatbot - A function that handles chatbot interactions.
 * - QueueSmartChatbotInput - The input type for the chatbot function.
 * - QueueSmartChatbotOutput - The return type for the chatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QueueSmartChatbotInputSchema = z
  .string()
  .describe("The user's message for the QueueSmart chatbot.");
export type QueueSmartChatbotInput = z.infer<typeof QueueSmartChatbotInputSchema>;

const QueueSmartChatbotOutputSchema = z
  .string()
  .describe("The QueueSmart chatbot's response.");
export type QueueSmartChatbotOutput = z.infer<typeof QueueSmartChatbotOutputSchema>;

export async function queueSmartChatbot(input: QueueSmartChatbotInput): Promise<QueueSmartChatbotOutput> {
  return queueSmartChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'queueSmartChatbotPrompt',
  input: {schema: QueueSmartChatbotInputSchema},
  output: {schema: QueueSmartChatbotOutputSchema},
  prompt: `You are QueueSmart assistant for Indian citizens. Answer questions about queue status, documents required for government services, best times to visit, and general public service guidance in India. Always be helpful and respond in simple English or Hinglish.\n\nUser query: {{{this}}}`,
});

const queueSmartChatbotFlow = ai.defineFlow(
  {
    name: 'queueSmartChatbotFlow',
    inputSchema: QueueSmartChatbotInputSchema,
    outputSchema: QueueSmartChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
