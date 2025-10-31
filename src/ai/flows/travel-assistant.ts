// src/ai/flows/travel-assistant.ts
'use server';
/**
 * @fileOverview A personalized travel assistant AI agent.
 *
 * - modifyItinerary - A function that handles the itinerary modification process.
 * - ModifyItineraryInput - The input type for the modifyItinerary function.
 * - ModifyItineraryOutput - The return type for the modifyItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ModifyItineraryInputSchema = z.object({
  currentItinerary: z
    .string()
    .describe('The current itinerary that needs modification.'),
  userRequest: z
    .string()
    .describe(
      'The user request in natural language or voice input to modify the itinerary.'
    ),
});
export type ModifyItineraryInput = z.infer<typeof ModifyItineraryInputSchema>;

const ModifyItineraryOutputSchema = z.object({
  modifiedItinerary: z
    .string()
    .describe('The modified itinerary based on the user request.'),
});
export type ModifyItineraryOutput = z.infer<typeof ModifyItineraryOutputSchema>;

export async function modifyItinerary(
  input: ModifyItineraryInput
): Promise<ModifyItineraryOutput> {
  return modifyItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'modifyItineraryPrompt',
  input: {schema: ModifyItineraryInputSchema},
  output: {schema: ModifyItineraryOutputSchema},
  prompt: `You are a personalized travel assistant. A user provides you with their current itinerary and a request to modify the itinerary. Modify the itinerary based on the user request.

Current Itinerary: {{{currentItinerary}}}
User Request: {{{userRequest}}}

Modified Itinerary:`,
});

const modifyItineraryFlow = ai.defineFlow(
  {
    name: 'modifyItineraryFlow',
    inputSchema: ModifyItineraryInputSchema,
    outputSchema: ModifyItineraryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
