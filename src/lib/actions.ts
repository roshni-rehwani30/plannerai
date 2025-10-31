"use server";

import { suggestDestinations, DestinationSuggestionInput } from "@/ai/flows/destination-suggestion";
import { generateItinerary, ItineraryGenerationInput } from "@/ai/flows/itinerary-generation";
import { modifyItinerary, ModifyItineraryInput } from "@/ai/flows/travel-assistant";
import { z } from "zod";

const suggestionSchema = z.object({
  tripType: z.string(),
  budget: z.string(),
  desiredDistance: z.string(),
  userLocation: z.string(),
});

export async function getSuggestions(data: DestinationSuggestionInput) {
  const validatedData = suggestionSchema.safeParse(data);
  if (!validatedData.success) {
    return { error: "Invalid input" };
  }
  try {
    const result = await suggestDestinations(validatedData.data);
    return { suggestions: result.destinations };
  } catch (e) {
    console.error(e);
    return { error: "Failed to get suggestions. Please try again." };
  }
}

const itinerarySchema = z.object({
    destination: z.string(),
    tripType: z.string(),
    budget: z.string(),
    desiredDistance: z.string(),
    userLocation: z.string(),
    preferredLanguage: z.string(),
  });

export async function getItinerary(data: ItineraryGenerationInput) {
  const validatedData = itinerarySchema.safeParse(data);
  if (!validatedData.success) {
    return { error: "Invalid input" };
  }
  try {
    const result = await generateItinerary({
        ...validatedData.data,
        distance: validatedData.data.desiredDistance
    });
    return { itinerary: result.itinerary };
  } catch (e) {
    console.error(e);
    return { error: "Failed to generate itinerary. Please try again." };
  }
}

export async function getModifiedItinerary(data: ModifyItineraryInput) {
    try {
      const result = await modifyItinerary(data);
      return { modifiedItinerary: result.modifiedItinerary };
    } catch (e) {
      console.error(e);
      return { error: "Failed to modify itinerary. Please try again." };
    }
  }
