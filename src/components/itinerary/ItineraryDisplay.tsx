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
    const lines = itineraryText.split('\n');
    let currentSection: ItinerarySection | null = null;
    let fallbackContent: string[] = [];
    let contentBuffer: string[] = [];

    const flushContentBuffer = () => {
        if (contentBuffer.length > 0) {
            if (currentSection) {
                currentSection.content.push(contentBuffer.join('\n'));
            } else {
                fallbackContent.push(contentBuffer.join('\n'));
            }
            contentBuffer = [];
        }
    };

    for (const line of lines) {
        const trimmedLine = line.trim();
        const match = trimmedLine.match(/^\s*\**(.+?)\**:\s*$/);
        const headerText = match ? match[1].trim() : null;
        
        let foundKeyword: string | null = null;
        if (headerText) {
            const lowerHeaderText = headerText.toLowerCase();
            foundKeyword = Object.keys(sectionKeywords).find(keyword => lowerHeaderText.includes(keyword)) || null;
        }

        if (headerText && foundKeyword) {
            flushContentBuffer();
            if (currentSection) {
                sections.push(currentSection);
            }
            currentSection = {
                title: headerText.replace(/(^\w|\s\w)/g, m => m.toUpperCase()),
                icon: sectionKeywords[foundKeyword],
                content: [],
            };
        } else {
            if(trimmedLine.length > 0) contentBuffer.push(line);
        }
    }

    flushContentBuffer();
    if (currentSection) {
        sections.push(currentSection);
    }
    
    if (fallbackContent.length > 0 && !sections.find(s => s.title.toLowerCase().includes('overview'))) {
        sections.unshift({
            title: 'Trip Overview',
            icon: Icons.Briefcase,
            content: fallbackContent,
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
            const rawHtml = await marked.parse(section.content.join('\n'));
            allHtml[section.title] = rawHtml;
        }
        setHtmlContent(allHtml);
    }
    generateHtml();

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
                            <ul className="space-y-3 list-disc pl-5 text-muted-foreground">
                                {section.content.map((item, index) => (
                                    <li key={index} className="prose prose-sm max-w-none prose-p:my-0 prose-ul:my-0">{item}</li>
                                ))}
                            </ul>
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
