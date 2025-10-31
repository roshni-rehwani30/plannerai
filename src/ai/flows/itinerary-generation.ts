'use server';

/**
 * @fileOverview Itinerary Generation AI agent.
 *
 * - generateItinerary - A function that handles the itinerary generation process.
 * - ItineraryGenerationInput - The input type for the generateItinerary function.
 * - ItineraryGenerationOutput - The return type for the generateItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ItineraryGenerationInputSchema = z.object({
  destination: z.string().describe('The desired destination for the weekend trip.'),
  tripType: z.string().describe('The type of trip (e.g., adventure, relaxation, honeymoon).'),
  budget: z.string().describe('The budget for the trip (e.g., low, medium, high).'),
  distance: z.string().describe('The preferred distance from the user location (e.g., in 200 km, in 300 km).'),
  userLocation: z.string().describe('The current location of the user.'),
  preferredLanguage: z.string().describe('The preferred language for the itinerary.'),
});
export type ItineraryGenerationInput = z.infer<typeof ItineraryGenerationInputSchema>;

const ItineraryGenerationOutputSchema = z.object({
  itinerary: z.string().describe('A detailed weekend itinerary including transportation, accommodation, activities, dining, and estimated costs.'),
});
export type ItineraryGenerationOutput = z.infer<typeof ItineraryGenerationOutputSchema>;

export async function generateItinerary(input: ItineraryGenerationInput): Promise<ItineraryGenerationOutput> {
  return itineraryGenerationFlow(input);
}

const itineraryPrompt = ai.definePrompt({
  name: 'itineraryPrompt',
  input: {schema: ItineraryGenerationInputSchema},
  output: {schema: ItineraryGenerationOutputSchema},
  prompt: `You are an expert travel planner specializing in creating detailed weekend itineraries.

  Based on the user's preferences, trip type, budget, and desired distance from their location, generate a comprehensive weekend itinerary.
  The itinerary should include:
  - Transportation options (air, rail, bus, taxi) with estimated costs.
  - Accommodation suggestions (hotels, camps, homestays).
  - Activities and attractions with open and close timings and costs.
  - Local recommendations for shopping, food, and wellness.
  - A complete cost breakdown for the trip.
  - Information presented in the user's preferred language.

  User Preferences:
  - Destination: {{{destination}}}
  - Trip Type: {{{tripType}}}
  - Budget: {{{budget}}}
  - Distance from User Location: {{{distance}}}
  - User Location: {{{userLocation}}}
  - Preferred Language: {{{preferredLanguage}}}

  Itinerary:
  `,
});

const itineraryGenerationFlow = ai.defineFlow(
  {
    name: 'itineraryGenerationFlow',
    inputSchema: ItineraryGenerationInputSchema,
    outputSchema: ItineraryGenerationOutputSchema,
  },
  async input => {
    const {output} = await itineraryPrompt(input);
    return output!;
  }
);
