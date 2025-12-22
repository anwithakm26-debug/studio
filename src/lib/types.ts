import type { SuggestOptimalBusRouteOutput } from '@/ai/flows/suggest-optimal-bus-route';

export type FavoriteRoute = {
  id: string;
  origin: string;
  destination: string;
  notifications: boolean;
  routeDetails: SuggestOptimalBusRouteOutput;
};
