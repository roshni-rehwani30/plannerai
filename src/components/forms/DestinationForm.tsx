"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Icons } from "@/components/icons";
import type { Preferences } from "@/lib/types";

const formSchema = z.object({
  tripType: z.string().min(1, "Please select a trip type."),
  budget: z.string().min(1, "Please select a budget."),
  desiredDistance: z.string().min(1, "Please select a distance."),
});

type FormValues = Omit<Preferences, "userLocation">;

interface DestinationFormProps {
  onPlanTrip: (data: FormValues) => void;
  isLoading: boolean;
}

export function DestinationForm({ onPlanTrip, isLoading }: DestinationFormProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      tripType: "",
      budget: "",
      desiredDistance: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    onPlanTrip(values);
  }

  return (
    <Card className="bg-background/80 backdrop-blur-sm border-white/20 text-foreground">
      <CardContent className="p-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <FormField
              control={form.control}
              name="tripType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Trip Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="e.g. Adventure" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="adventure">Adventure</SelectItem>
                      <SelectItem value="relaxation">Relaxation</SelectItem>
                      <SelectItem value="honeymoon">Honeymoon</SelectItem>
                      <SelectItem value="cultural">Cultural</SelectItem>
                      <SelectItem value="party">Party</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="budget"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Budget</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="e.g. Medium" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="desiredDistance"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-white">Distance</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="e.g. within 300km" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="within 100km">within 100km</SelectItem>
                      <SelectItem value="within 200km">within 200km</SelectItem>
                      <SelectItem value="within 300km">within 300km</SelectItem>
                      <SelectItem value="within 500km">within 500km</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-10">
              {isLoading ? (
                <Icons.Loader className="animate-spin" />
              ) : (
                <span className="flex items-center gap-2">
                  <Icons.Globe className="w-5 h-5" /> Plan My Trip
                </span>
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
