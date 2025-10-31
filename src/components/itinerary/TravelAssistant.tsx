"use client";

import { useState, useImperativeHandle, forwardRef } from "react";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Icons } from "@/components/icons";
import { getModifiedItinerary } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";
import { useSpeechRecognition } from "@/hooks/use-speech-recognition";
import { ScrollArea } from "@/components/ui/scroll-area";

interface TravelAssistantProps {
  currentItinerary: string;
  onItineraryChange: (newItinerary: string) => void;
}

export type TravelAssistantHandle = {
  startConversation: (message: string) => void;
};

type Message = {
  role: "user" | "assistant";
  content: string;
};

export const TravelAssistant = forwardRef<TravelAssistantHandle, TravelAssistantProps>(
  ({ currentItinerary, onItineraryChange }, ref) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();
    const { register, handleSubmit, reset, setValue } = useForm<{ request: string }>();

    const { isListening, transcript, startListening, stopListening, hasRecognitionSupport } = useSpeechRecognition();

    useImperativeHandle(ref, () => ({
      startConversation(message: string) {
        setValue("request", message);
        handleSubmit(onSubmit)();
      },
    }));

    const handleToggleListening = () => {
      if (isListening) {
        stopListening();
        setValue('request', transcript);
      } else {
        startListening();
      }
    }

    const onSubmit = async (data: { request: string }) => {
      if (!data.request.trim()) return;

      const userMessage: Message = { role: "user", content: data.request };
      setMessages((prev) => [...prev, userMessage]);
      setIsLoading(true);
      reset();

      const result = await getModifiedItinerary({
        currentItinerary,
        userRequest: data.request,
      });

      if (result.error) {
        toast({ title: "Error", description: result.error, variant: "destructive" });
        const assistantMessage: Message = { role: "assistant", content: "Sorry, I couldn't process that. Please try again." };
        setMessages((prev) => [...prev, assistantMessage]);
      } else if (result.modifiedItinerary) {
        onItineraryChange(result.modifiedItinerary);
        const assistantMessage: Message = { role: "assistant", content: "I've updated your itinerary. Take a look!" };
        setMessages((prev) => [...prev, assistantMessage]);
      }
      setIsLoading(false);
    };

    return (
      <Card className="flex flex-col h-full">
        <CardHeader>
          <div className="flex items-center gap-3">
            <Icons.Bot className="w-8 h-8 text-primary" />
            <div>
              <CardTitle className="font-headline">Trip Genie Assistant</CardTitle>
              <CardDescription>Need to make a change? Just ask.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="flex-grow flex flex-col gap-4">
          <ScrollArea className="flex-grow h-64 pr-4">
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div
                  key={index}
                  className={`flex gap-2 ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-xs rounded-lg px-4 py-2 ${
                      message.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    {message.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                    <div className="bg-muted rounded-lg px-4 py-2 flex items-center gap-2">
                      <Icons.Loader className="w-4 h-4 animate-spin"/>
                      <span>Thinking...</span>
                    </div>
                </div>
              )}
            </div>
          </ScrollArea>
          <form onSubmit={handleSubmit(onSubmit)} className="flex items-center gap-2">
            <div className="relative flex-grow">
              <Input
                {...register("request")}
                placeholder="e.g., 'Add a museum visit'"
                autoComplete="off"
                disabled={isLoading}
              />
              {hasRecognitionSupport && (
                  <Button 
                      type="button" 
                      size="icon" 
                      variant="ghost" 
                      onClick={handleToggleListening}
                      className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8"
                      disabled={isLoading}
                  >
                      {isListening ? <Icons.MicOff className="w-4 h-4 text-destructive" /> : <Icons.Mic className="w-4 h-4" />}
                  </Button>
              )}
            </div>
            <Button type="submit" size="icon" disabled={isLoading}>
              <Icons.Send className="w-4 h-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    );
  }
);

TravelAssistant.displayName = 'TravelAssistant';
