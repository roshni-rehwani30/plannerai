'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting weekend getaway destinations based on user preferences.
 *
 * - `suggestDestinations` - A function that takes user preferences as input and returns a list of suggested destinations.
 * - `DestinationSuggestionInput` - The input type for the `suggestDestinations` function.
 * - `DestinationSuggestionOutput` - The output type for the `suggestDestinations` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DestinationSuggestionInputSchema = z.object({
  tripType: z
    .string()
    .describe(
      'The type of trip the user is planning (e.g., adventure, honeymoon, relaxation).'
    ),
  budget: z
    .string()
    .describe('The user budget for the trip (e.g., low, medium, high).'),
  desiredDistance: z
    .string()
    .describe(
      'The desired distance from the user location (e.g., within 200 km, within 500 km).'
    ),
  userLocation: z
    .string()
    .describe(
      'The current location of the user, which will be used to find nearby destinations.'
    ),
});
export type DestinationSuggestionInput = z.infer<typeof DestinationSuggestionInputSchema>;

const DestinationSuggestionOutputSchema = z.object({
  destinations: z.array(
    z.object({
      name: z.string().describe('The name of the destination.'),
      description: z.string().describe('A brief description of the destination.'),
      distance: z.string().describe('The distance from the user location.'),
      attractions: z
        .array(z.string())
        .describe('A list of attractions at the destination.'),
      localFood: z.array(z.string()).describe('A list of local food recommendations.'),
      estimatedCost: z.string().describe('The total estimated cost of the trip.'),
      temperature: z.string().describe('The average temperature.'),
      transportType: z.string().describe('The most preferable transport type.'),
    })
  ).describe('A list of suggested destinations based on user preferences.'),
});
export type DestinationSuggestionOutput = z.infer<typeof DestinationSuggestionOutputSchema>;

export async function suggestDestinations(
  input: DestinationSuggestionInput
): Promise<DestinationSuggestionOutput> {
  return destinationSuggestionFlow(input);
}

const destinationSuggestionPrompt = ai.definePrompt({
  name: 'destinationSuggestionPrompt',
  input: {schema: DestinationSuggestionInputSchema},
  output: {schema: DestinationSuggestionOutputSchema},
  prompt: `Suggest at least 4 weekend getaway destinations based on the user's preferences:

Trip Type: {{{tripType}}}
Budget: {{{budget}}}
Desired Distance: {{{desiredDistance}}}
User Location: {{{userLocation}}}

Destinations should be within the specified distance from the user's location and suitable for the given trip type and budget. Include a brief description of each destination and a list of its key attractions. Also include local food recommendations, the total estimated cost of the trip, the average temperature, and the most preferable transport type.

Format the output as a JSON object with a 'destinations' array. Each destination object in the array should have 'name', 'description', 'distance', 'attractions', 'localFood', 'estimatedCost', 'temperature', and 'transportType' fields.
`,
});

const destinationSuggestionFlow = ai.defineFlow(
  {
    name: 'destinationSuggestionFlow',
    inputSchema: DestinationSuggestionInputSchema,
    outputSchema: DestinationSuggestionOutputSchema,
  },
  async input => {
    const {output} = await destinationSuggestionPrompt(input);
    return output!;
  }
);
