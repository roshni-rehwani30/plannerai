"use client";

import { useState, useEffect } from "react";
import type { Preferences, Destination, Itinerary } from "@/lib/types";
import { getSuggestions, getItinerary } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/HeroSection";
import { SuggestionResults } from "@/components/SuggestionResults";
import { ItineraryView } from "@/components/ItineraryView";
import { Icons } from "@/components/icons";

type View = "form" | "suggestions" | "itinerary";

export default function ClientPage() {
  const [currentView, setCurrentView] = useState<View>("form");
  const [isLoading, setIsLoading] = useState(false);
  const [preferences, setPreferences] = useState<Preferences | null>(null);
  const [suggestions, setSuggestions] = useState<Destination[]>([]);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const { toast } = useToast();

  const handleSuggestion = async (data: Omit<Preferences, "userLocation">) => {
    setIsLoading(true);
    setCurrentView("suggestions");

    const getPosition = (): Promise<GeolocationPosition> => {
      return new Promise((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      });
    };

    try {
      const position = await getPosition();
      const userLocation = `${position.coords.latitude}, ${position.coords.longitude}`;
      const fullPreferences = { ...data, userLocation };
      setPreferences(fullPreferences);

      const result = await getSuggestions(fullPreferences);
      if (result.error) {
        toast({ title: "Error", description: result.error, variant: "destructive" });
        setCurrentView("form");
      } else {
        setSuggestions(result.suggestions || []);
      }
    } catch (error) {
      toast({
        title: "Location Error",
        description: "Could not get your location. Please enable location services.",
        variant: "destructive",
      });
      setCurrentView("form");
    } finally {
      setIsLoading(false);
    }
  };

  const handleItinerary = async (destination: Destination) => {
    if (!preferences) return;
    setIsLoading(true);
    setSelectedDestination(destination);
    setCurrentView("itinerary");

    try {
      const result = await getItinerary({
        ...preferences,
        destination: destination.name,
        preferredLanguage: "English",
      });
      if (result.error) {
        toast({ title: "Error", description: result.error, variant: "destructive" });
        setCurrentView("suggestions");
      } else {
        setItinerary(result.itinerary || null);
      }
    } catch (error) {
      toast({ title: "Error", description: "Something went wrong.", variant: "destructive" });
      setCurrentView("suggestions");
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleModifyItinerary = (newItinerary: string) => {
    setItinerary(newItinerary);
  };

  const handleBack = () => {
    if (currentView === "itinerary") {
      setCurrentView("suggestions");
      setItinerary(null);
      setSelectedDestination(null);
    } else if (currentView === "suggestions") {
      setCurrentView("form");
      setSuggestions([]);
      setPreferences(null);
    }
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        {currentView === "form" && <HeroSection onPlanTrip={handleSuggestion} isLoading={isLoading} />}
        
        {currentView !== "form" && (
            <div className="container py-6">
                <button 
                    onClick={handleBack}
                    className="flex items-center gap-2 text-sm font-semibold text-primary hover:underline mb-6"
                >
                    <Icons.ChevronLeft className="w-4 h-4" />
                    Back
                </button>
            </div>
        )}

        {isLoading && currentView !== 'form' && (
          <div className="flex flex-col items-center justify-center gap-4 text-center h-64">
            <Icons.Loader className="h-12 w-12 animate-spin text-primary" />
            <h2 className="text-2xl font-headline font-bold">
              {currentView === "suggestions" ? "Finding your next adventure..." : `Crafting your trip to ${selectedDestination?.name}...`}
            </h2>
            <p className="text-muted-foreground">Our AI is working its magic. Please wait a moment.</p>
          </div>
        )}
        
        {!isLoading && currentView === "suggestions" && (
          <SuggestionResults suggestions={suggestions} onSelectDestination={handleItinerary} />
        )}
        
        {!isLoading && currentView === "itinerary" && selectedDestination && itinerary && (
          <ItineraryView 
            destination={selectedDestination} 
            itinerary={itinerary} 
            onItineraryChange={handleModifyItinerary}
          />
        )}
      </main>
      <Footer />
    </div>
  );
}
