"use client";

import { useEffect, useState } from "react";
import type { ItinerarySection } from "@/lib/types";
import { Icons } from "@/components/icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

interface ItineraryDisplayProps {
  itinerary: string;
}

const sectionKeywords: Record<string, React.ComponentType<{className?: string}>> = {
  "overview": Icons.Briefcase,
  "transportation": Icons.Plane,
  "accommodation": Icons.BedDouble,
  "activities": Icons.MountainSnow,
  "attractions": Icons.MountainSnow,
  "dining": Icons.Utensils,
  "food": Icons.Utensils,
  "shopping": Icons.ShoppingBag,
  "wellness": Icons.HeartPulse,
  "cost": Icons.CircleDollarSign,
  "budget": Icons.Wallet,
  "language": Icons.Languages,
  "itinerary": Icons.Briefcase,
  "day 1": Icons.PersonStanding,
  "day 2": Icons.PersonStanding,
  "day 3": Icons.PersonStanding,
};

const parseItinerary = (itineraryText: string): ItinerarySection[] => {
    const sections: ItinerarySection[] = [];
    const lines = itineraryText.split('\n').filter(line => line.trim() !== '');
    let currentSection: ItinerarySection | null = null;
    let otherContent = [];

    for (const line of lines) {
        const trimmedLine = line.trim();
        const lowerLine = trimmedLine.toLowerCase();
        
        const match = lowerLine.match(/^\**(.+?)\**:\s*$/);
        const headerText = match ? match[1].trim() : null;
        
        let foundKeyword = null;
        if (headerText) {
            foundKeyword = Object.keys(sectionKeywords).find(keyword => headerText.includes(keyword));
        }

        if (headerText && foundKeyword) {
            if (currentSection) {
                sections.push(currentSection);
            }
            currentSection = {
                title: headerText.replace(/(^\w|\s\w)/g, m => m.toUpperCase()),
                icon: sectionKeywords[foundKeyword],
                content: [],
            };
        } else if (currentSection) {
            currentSection.content.push(trimmedLine.replace(/^- /, ''));
        } else {
            otherContent.push(trimmedLine);
        }
    }

    if (currentSection) {
        sections.push(currentSection);
    }
    
    // Create a "Trip Overview" if there's content that doesn't fit in other sections
    if (otherContent.length > 0 && !sections.find(s => s.title.toLowerCase().includes('overview'))) {
        sections.unshift({
            title: 'Trip Overview',
            icon: Icons.Briefcase,
            content: otherContent,
        });
    }

    return sections;
};

export function ItineraryDisplay({ itinerary }: ItineraryDisplayProps) {
  const [parsedItinerary, setParsedItinerary] = useState<ItinerarySection[]>([]);

  useEffect(() => {
    setParsedItinerary(parseItinerary(itinerary));
  }, [itinerary]);

  if (parsedItinerary.length === 0) {
    return (
      <Card>
        <CardContent className="p-6">
          <p>Your itinerary is being prepared...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Accordion type="multiple" defaultValue={parsedItinerary.map(s => s.title)} className="w-full space-y-4">
      {parsedItinerary.map((section) => {
        const Icon = section.icon;
        return (
          <AccordionItem key={section.title} value={section.title} className="border-b-0">
             <Card className="overflow-hidden">
                <AccordionTrigger className="p-6 hover:no-underline">
                    <div className="flex items-center gap-4">
                        <Icon className="h-6 w-6 text-primary" />
                        <h4 className="text-xl font-headline font-bold text-left">{section.title}</h4>
                    </div>
                </AccordionTrigger>
                <AccordionContent>
                    <div className="px-6 pb-6">
                        <ul className="space-y-2 list-disc pl-5 text-muted-foreground">
                        {section.content.map((item, index) => (
                            <li key={index} className="prose prose-sm max-w-none">{item}</li>
                        ))}
                        </ul>
                    </div>
                </AccordionContent>
            </Card>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
