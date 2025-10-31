import { config } from 'dotenv';
config();

import '@/ai/flows/itinerary-generation.ts';
import '@/ai/flows/destination-suggestion.ts';
import '@/ai/flows/travel-assistant.ts';