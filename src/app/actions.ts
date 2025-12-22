'use server';

import { suggestOptimalBusRoute, type SuggestOptimalBusRouteInput } from '@/ai/flows/suggest-optimal-bus-route';

export async function getOptimalRoute(
  data: SuggestOptimalBusRouteInput
) {
  try {
    const result = await suggestOptimalBusRoute(data);
    if (!result) {
      return { error: 'Could not find a route. Please try different locations or times.' };
    }
    return { data: result };
  } catch (error) {
    console.error(error);
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}
