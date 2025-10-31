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

The output must be a **single valid HTML document or fragment**, not Markdown.  
Do NOT use Markdown headers or plain text — use proper HTML structure and semantic tags.

Please structure the response into the following sections, using <section> and <h2> tags with these exact names:
- Trip Overview
- Transportation
- Accommodation
- Day 1
- Day 2
- Day 3 (Optional)
- Other Recommendations
- Budget Breakdown

Formatting rules:
1. Each section should be wrapped inside a <section> element with a <h2> header.
2. Use <p> for descriptions, <ul>/<ol> for lists, and <table> for structured data like costs and schedules.
3. For **Transportation**, show options (air, rail, bus, taxi) with estimated costs per person and approximate durations.
4. For **Accommodation**, list 2–3 hotels/camps/homestays with short descriptions, ratings, and price ranges.
5. For **Day 1 / Day 2 / Day 3 (Optional)**, include time-based itineraries (e.g., "9:00 AM – Visit XYZ Temple") and dining recommendations.
6. For **Other Recommendations**, list local foods, shopping areas, wellness options, and cultural tips.
7. For **Budget Breakdown**, include a <table> showing line items (transportation, stay, food, activities, etc.), estimated costs in local currency, and total budget.
8. Ensure all text is written in the user’s preferred language.
9. At the end of the HTML, include a <script type="application/ld+json"> block with:
   - destination
   - trip_length_days
   - estimated_total_cost_local
   - estimated_total_cost_usd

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
