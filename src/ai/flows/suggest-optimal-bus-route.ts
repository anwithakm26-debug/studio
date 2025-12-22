'use server';

/**
 * @fileOverview An AI agent that suggests the optimal bus route based on the user's desired location and real-time traffic data.
 *
 * - suggestOptimalBusRoute - A function that handles the bus route suggestion process.
 * - SuggestOptimalBusRouteInput - The input type for the suggestOptimalBusRoute function.
 * - SuggestOptimalBusRouteOutput - The return type for the suggestOptimalBusRoute function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOptimalBusRouteInputSchema = z.object({
  origin: z.string().describe('The starting location for the bus route.'),
  destination: z.string().describe('The desired destination location.'),
  date: z.string().describe('The date for which the bus route is needed (YYYY-MM-DD).'),
  time: z.string().describe('The time at which the bus route is needed (HH:MM).'),
});
export type SuggestOptimalBusRouteInput = z.infer<
  typeof SuggestOptimalBusRouteInputSchema
>;

const SuggestOptimalBusRouteOutputSchema = z.object({
  busRouteSuggestion: z
    .string()
    .describe('The suggested optimal bus route with details.'),
  estimatedArrivalTime: z.string().describe('The estimated arrival time at the destination.'),
  travelTime: z.string().describe('The estimated travel time for the suggested route.'),
  stops: z.array(z.string()).describe('A list of bus stops along the suggested route.'),
});
export type SuggestOptimalBusRouteOutput = z.infer<
  typeof SuggestOptimalBusRouteOutputSchema
>;

export async function suggestOptimalBusRoute(
  input: SuggestOptimalBusRouteInput
): Promise<SuggestOptimalBusRouteOutput> {
  return suggestOptimalBusRouteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOptimalBusRoutePrompt',
  input: {schema: SuggestOptimalBusRouteInputSchema},
  output: {schema: SuggestOptimalBusRouteOutputSchema},
  prompt: `You are a bus route expert in Puttur, Karnataka, India.
  Based on the origin, destination, date, and time provided by the user, suggest the best bus route.
  Consider real-time traffic data to provide the most efficient route.

  Origin: {{{origin}}}
  Destination: {{{destination}}}
  Date: {{{date}}}
  Time: {{{time}}}

  Provide the bus route suggestion, estimated arrival time, travel time, and a list of bus stops along the route.
  Format the output in a clear and concise manner.
  The busRouteSuggestion should include bus number, operator and other relevant route information.
  The estimatedArrivalTime and travelTime should be easy to understand.
  The list of stops should be well-ordered.
  Make sure to account for the date and time to provide up-to-date and relevant information.
  `,
});

const suggestOptimalBusRouteFlow = ai.defineFlow(
  {
    name: 'suggestOptimalBusRouteFlow',
    inputSchema: SuggestOptimalBusRouteInputSchema,
    outputSchema: SuggestOptimalBusRouteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
