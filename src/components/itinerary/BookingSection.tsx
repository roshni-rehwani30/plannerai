"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface BookingSectionProps {
  onBook: () => void;
}

export function BookingSection({ onBook }: BookingSectionProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Book Your Trip</CardTitle>
        <CardDescription>with our partner EaseMyTrip</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button 
          className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
          onClick={onBook}
        >
          Book Now & Get up to 10% Off
        </Button>
        <div className="text-center">
            <p className="text-sm text-muted-foreground">Past bookings will appear here and unlock future discounts!</p>
        </div>
      </CardContent>
    </Card>
  );
}
