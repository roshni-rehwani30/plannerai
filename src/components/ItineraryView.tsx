"use client";

import type { Destination, Itinerary } from "@/lib/types";
import { ItineraryDisplay } from "@/components/itinerary/ItineraryDisplay";
import { TravelAssistant } from "@/components/itinerary/TravelAssistant";
import { WeatherWidget } from "@/components/itinerary/WeatherWidget";
import { BookingSection } from "@/components/itinerary/BookingSection";
import Image from "next/image";
import { useRef } from "react";
import type { TravelAssistantHandle } from "@/components/itinerary/TravelAssistant";

interface ItineraryViewProps {
  destination: Destination;
  itinerary: Itinerary;
  onItineraryChange: (newItinerary: Itinerary) => void;
}

export function ItineraryView({ destination, itinerary, onItineraryChange }: ItineraryViewProps) {
  const travelAssistantRef = useRef<TravelAssistantHandle>(null);

  const imageHints: { [key: string]: string } = {
    mountains: "mountains",
    beach: "beach",
    city: "city",
    forest: "forest",
    desert: "desert",
    historical: "historical site",
    adventure: "adventure travel",
    relaxation: "relaxation spa",
    honeymoon: "honeymoon couple",
    cultural: "cultural festival",
    party: "party travel",
  }
  const hint = Object.keys(imageHints).find(key => destination.description.toLowerCase().includes(key)) || 'travel landscape';

  const handleBooking = () => {
    travelAssistantRef.current?.startConversation("Help me book this trip");
  };

  return (
    <div className="container py-8">
       <div className="relative h-64 md:h-96 w-full rounded-lg overflow-hidden mb-8 shadow-lg">
          <Image
            src={`https://picsum.photos/seed/${destination.name}/1200/400`}
            alt={`Image of ${destination.name}`}
            fill
            className="object-cover"
            data-ai-hint={hint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 p-8">
            <h2 className="text-4xl md:text-5xl font-bold font-headline text-white">{destination.name}</h2>
            <p className="text-lg text-white/90">{destination.description}</p>
          </div>
        </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <h3 className="text-3xl font-bold font-headline text-primary">Your Weekend Itinerary</h3>
          <ItineraryDisplay itinerary={itinerary} />
        </div>
        <div className="space-y-8">
          <WeatherWidget destination={destination.name} />
          <BookingSection onBook={handleBooking} />
          <TravelAssistant 
            ref={travelAssistantRef}
            currentItinerary={itinerary}
            onItineraryChange={onItineraryChange}
          />
        </div>
      </div>
    </div>
  );
}
