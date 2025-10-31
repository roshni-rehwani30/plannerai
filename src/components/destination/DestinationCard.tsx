"use client";

import Image from "next/image";
import type { Destination } from "@/lib/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Icons } from "@/components/icons";

interface DestinationCardProps {
  destination: Destination;
  onSelect: () => void;
  imageSeed: string;
}

export function DestinationCard({ destination, onSelect, imageSeed }: DestinationCardProps) {
  const imageHints: { [key: string]: string } = {
    mountains: "mountains",
    beach: "beach",
    city: "city",
    forest: "forest",
    desert: "desert",
    historical: "historical site"
  }
  const hint = Object.keys(imageHints).find(key => destination.description.toLowerCase().includes(key)) || 'travel';
  
  return (
    <Card className="flex flex-col overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0">
        <div className="relative h-48 w-full">
          <Image
            src={`https://picsum.photos/seed/${imageSeed}/400/300`}
            alt={`Image of ${destination.name}`}
            fill
            className="object-cover"
            data-ai-hint={hint}
          />
        </div>
        <div className="p-4">
          <CardTitle className="font-headline text-xl">{destination.name}</CardTitle>
          <Badge variant="secondary" className="mt-1">{destination.distance}</Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-4 pt-0">
        <CardDescription>{destination.description}</CardDescription>
        <div className="mt-4">
            <h4 className="font-semibold text-sm mb-2">Top Attractions:</h4>
            <div className="flex flex-wrap gap-2">
                {destination.attractions.slice(0,3).map(attr => (
                    <Badge key={attr} variant="outline">{attr}</Badge>
                ))}
            </div>
        </div>
      </CardContent>
      <CardFooter className="p-4">
        <Button onClick={onSelect} className="w-full bg-primary hover:bg-primary/90">
          <Icons.Briefcase className="mr-2 h-4 w-4" />
          Plan this trip
        </Button>
      </CardFooter>
    </Card>
  );
}
