"use client";

import { useEffect, useState } from "react";
import type { ItinerarySection } from "@/lib/types";
import { Icons } from "@/components/icons";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { marked } from "marked";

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
  "budget breakdown": Icons.Wallet,
  "language": Icons.Languages,
  "itinerary": Icons.Briefcase,
  "day 1": Icons.PersonStanding,
  "day 2": Icons.PersonStanding,
  "day 3": Icons.PersonStanding,
  "other recommendations": Icons.ShoppingBag,
};

const parseItinerary = (itineraryText: string): ItinerarySection[] => {
    const sections: ItinerarySection[] = [];
    // Split by markdown headers (e.g., "**Section Name:**")
    const parts = itineraryText.split(/\s*\*\*(.*?):\*\*\s*/).filter(part => part.trim() !== '');

    if (parts.length < 2) {
        // Fallback for non-standard format
        return [{
            title: 'Trip Itinerary',
            icon: Icons.Briefcase,
            content: [itineraryText],
        }];
    }

    for (let i = 0; i < parts.length; i += 2) {
        const title = parts[i].trim();
        const content = parts[i + 1] ? parts[i + 1].trim() : '';
        
        const lowerTitle = title.toLowerCase();
        const foundKeyword = Object.keys(sectionKeywords).find(keyword => lowerTitle.includes(keyword)) || "briefcase";
        
        sections.push({
            title: title.replace(/(^\w|\s\w)/g, m => m.toUpperCase()),
            icon: sectionKeywords[foundKeyword] || Icons.Briefcase,
            content: [content],
        });
    }

    return sections;
};

export function ItineraryDisplay({ itinerary }: ItineraryDisplayProps) {
  const [parsedItinerary, setParsedItinerary] = useState<ItinerarySection[]>([]);
  const [htmlContent, setHtmlContent] = useState<{[key: string]: string}>({});

  useEffect(() => {
    const parsed = parseItinerary(itinerary);
    setParsedItinerary(parsed);
    
    const generateHtml = async () => {
        const allHtml: {[key: string]: string} = {};
        for (const section of parsed) {
            const rawHtml = await marked.parse(section.content.join('\n\n'));
            allHtml[section.title] = rawHtml;
        }
        setHtmlContent(allHtml);
    }
    if (parsed.length > 0) {
      generateHtml();
    }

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
        if (section.content.length === 0 || (section.content.length === 1 && section.content[0].trim() === '')) {
            return null;
        }
        const Icon = section.icon;
        const sectionHtml = htmlContent[section.title];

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
                        {sectionHtml ? (
                            <div 
                                className="prose prose-sm max-w-none text-muted-foreground prose-headings:text-foreground prose-strong:text-foreground"
                                dangerouslySetInnerHTML={{ __html: sectionHtml }} 
                            />
                        ) : (
                            <div className="flex items-center justify-center p-4">
                                <Icons.Loader className="w-6 h-6 animate-spin"/>
                            </div>
                        )}
                    </div>
                </AccordionContent>
            </Card>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
}
