"use client";

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { DestinationForm } from "@/components/forms/DestinationForm";
import type { Preferences } from "@/lib/types";

interface HeroSectionProps {
  onPlanTrip: (data: Omit<Preferences, "userLocation">) => void;
  isLoading: boolean;
}

export function HeroSection({ onPlanTrip, isLoading }: HeroSectionProps) {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero");

  return (
    <section className="relative w-full min-h-[60vh] flex items-center justify-center text-center text-white py-12">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 container flex flex-col items-center gap-6">
        <h1 className="text-4xl md:text-6xl font-bold font-headline leading-tight">
          Design Your Perfect Weekend Getaway
        </h1>
        <p className="max-w-2xl text-lg md:text-xl text-primary-foreground/90">
          Tell us your travel style, and our AI will craft a personalized
          itinerary just for you. Adventure, relaxation, or culture—your dream
          trip awaits.
        </p>
        <div className="w-full max-w-4xl mt-4">
          <DestinationForm onPlanTrip={onPlanTrip} isLoading={isLoading} />
        </div>
      </div>
    </section>
  );
}
