import { Star, Clock, MapPin, Bus, Route, Map as MapIcon } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import type { SuggestOptimalBusRouteOutput } from "@/ai/flows/suggest-optimal-bus-route";
import type { FavoriteRoute } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";

interface SuggestedRouteCardProps {
  origin: string;
  destination: string;
  route: SuggestOptimalBusRouteOutput;
  addFavorite: (favorite: FavoriteRoute) => void;
}

export function SuggestedRouteCard({ origin, destination, route, addFavorite }: SuggestedRouteCardProps) {
  const mapPlaceholder = PlaceHolderImages.find(p => p.id === 'map-placeholder');
  const { toast } = useToast();

  const handleAddToFavorites = () => {
    const newFavorite: FavoriteRoute = {
      id: `${origin}-${destination}-${route.busRouteSuggestion}`.replace(/\s+/g, '-'),
      origin,
      destination,
      notifications: false,
      routeDetails: route,
    };
    addFavorite(newFavorite);
    toast({
        title: "Added to Favorites",
        description: `Route from ${origin} to ${destination} saved.`,
    });
  };
  
  return (
    <Card className="overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Bus className="text-primary"/>
                    {route.busRouteSuggestion}
                </CardTitle>
                <CardDescription>
                    Optimal route from {origin} to {destination}
                </CardDescription>
            </div>
            <Button variant="ghost" size="icon" onClick={handleAddToFavorites} aria-label="Add to favorites">
                <Star className="h-5 w-5 hover:fill-amber-400 hover:text-amber-400 transition-colors" />
            </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <div>
                    <p className="font-semibold">Travel Time</p>
                    <p className="text-muted-foreground">{route.travelTime}</p>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <div>
                    <p className="font-semibold">Estimated Arrival</p>
                    <p className="text-muted-foreground">{route.estimatedArrivalTime}</p>
                </div>
            </div>
        </div>

        <div>
            <h4 className="font-semibold mb-3 flex items-center gap-2"><Route className="w-4 h-4 text-muted-foreground"/>Stops</h4>
            <div className="relative pl-4">
                <div className="absolute left-[20px] top-2 bottom-2 w-0.5 bg-border -translate-x-1/2"></div>
                <ul className="space-y-4">
                    {route.stops.map((stop, index) => (
                        <li key={index} className="flex items-center gap-3">
                            <div className="z-10 flex-shrink-0 bg-background p-1 rounded-full border-2 border-primary/50">
                                <div className="w-2 h-2 rounded-full bg-primary"></div>
                            </div>
                            <span>{stop}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>

        {mapPlaceholder && (
          <div>
            <h4 className="font-semibold mb-3 flex items-center gap-2"><MapIcon className="w-4 h-4 text-muted-foreground"/>Live Map</h4>
            <div className="aspect-video w-full relative overflow-hidden rounded-lg border">
                <Image
                    src={mapPlaceholder.imageUrl}
                    alt={mapPlaceholder.description}
                    fill
                    className="object-cover"
                    data-ai-hint={mapPlaceholder.imageHint}
                />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
