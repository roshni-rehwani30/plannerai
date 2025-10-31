"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Icons } from "@/components/icons";

interface WeatherWidgetProps {
  destination: string;
}

const mockWeatherData = {
  temp: 28,
  condition: "Sunny",
  wind: 12,
  humidity: 65,
};

export function WeatherWidget({ destination }: WeatherWidgetProps) {
  const [weather, setWeather] = useState(mockWeatherData);

  // In a real app, you would fetch weather data here.
  useEffect(() => {
    //
  }, [destination]);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Weather in {destination}</CardTitle>
        <CardDescription>Current conditions</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-center gap-4 text-center">
            <Icons.Sun className="w-16 h-16 text-yellow-500" />
            <div>
                <p className="text-5xl font-bold">{weather.temp}°C</p>
                <p className="text-muted-foreground">{weather.condition}</p>
            </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
                <Icons.Wind className="w-4 h-4 text-muted-foreground" />
                <span>Wind: {weather.wind} km/h</span>
            </div>
            <div className="flex items-center gap-2">
                <Icons.Droplets className="w-4 h-4 text-muted-foreground" />
                <span>Humidity: {weather.humidity}%</span>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
