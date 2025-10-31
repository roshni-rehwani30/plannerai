"use client";

import type { Destination } from "@/lib/types";
import { DestinationCard } from "@/components/destination/DestinationCard";

interface SuggestionResultsProps {
  suggestions: Destination[];
  onSelectDestination: (destination: Destination) => void;
}

export function SuggestionResults({ suggestions, onSelectDestination }: SuggestionResultsProps) {
  if (suggestions.length === 0) {
    return (
      <div className="container text-center py-16">
        <h2 className="text-2xl font-bold font-headline">No Suggestions Found</h2>
        <p className="text-muted-foreground">
          Try adjusting your preferences and plan your trip again.
        </p>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold font-headline text-primary">Your Personalized Suggestions</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Here are a few weekend getaways curated by our AI, just for you.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {suggestions.map((dest, index) => (
          <DestinationCard
            key={dest.name}
            destination={dest}
            onSelect={() => onSelectDestination(dest)}
            imageSeed={`dest${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
