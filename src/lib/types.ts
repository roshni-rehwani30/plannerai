import type { DestinationSuggestionOutput } from "@/ai/flows/destination-suggestion";

export type Preferences = {
  tripType: string;
  budget: string;
  desiredDistance: string;
  userLocation: string;
};

export type Destination = DestinationSuggestionOutput["destinations"][0];

export type Itinerary = string;

export type ItinerarySection = {
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  content: string[];
};

export type ItineraryGenerationRequest = {
    destination: string;
    tripType: string;
    budget: string;
    desiredDistance: string;
    userLocation: string;
    preferredLanguage: string;
}
