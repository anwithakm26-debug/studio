"use client";

import { Bell, BellOff, Star, Trash2, Route, Bus } from "lucide-react";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

import type { FavoriteRoute } from "@/lib/types";

interface FavoritesListProps {
  favorites: FavoriteRoute[];
  removeFavorite: (id: string) => void;
  toggleFavoriteNotification: (id: string) => void;
}

export function FavoritesList({
  favorites,
  removeFavorite,
  toggleFavoriteNotification,
}: FavoritesListProps) {
  if (favorites.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center text-center py-16 px-4 border-2 border-dashed rounded-lg mt-6">
        <Star className="w-12 h-12 text-muted-foreground mb-4" />
        <h3 className="text-xl font-semibold mb-2">No Favorites Yet</h3>
        <p className="text-muted-foreground max-w-sm">
          Find your best bus routes and add them to favorites for quick access here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4 mt-6">
      {favorites.map((fav) => (
        <Card key={fav.id} className="overflow-hidden">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <div>
              <CardTitle className="text-lg flex items-center gap-2">
                <Route className="w-5 h-5 text-primary" />
                {fav.origin} to {fav.destination}
              </CardTitle>
              <CardDescription className="flex items-center gap-2 mt-1">
                <Bus className="w-4 h-4" />
                {fav.routeDetails.busRouteSuggestion}
              </CardDescription>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => removeFavorite(fav.id)}
              aria-label="Remove from favorites"
            >
              <Trash2 className="w-5 h-5 text-destructive" />
            </Button>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible>
              <AccordionItem value="details">
                <AccordionTrigger>View Details</AccordionTrigger>
                <AccordionContent className="space-y-4 pt-2">
                  <div className="text-sm space-y-2">
                    <p><strong>Travel Time:</strong> {fav.routeDetails.travelTime}</p>
                    <p><strong>Est. Arrival:</strong> {fav.routeDetails.estimatedArrivalTime}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Stops:</h4>
                    <div className="flex flex-wrap gap-2">
                      {fav.routeDetails.stops.map((stop, i) => (
                        <Badge variant="secondary" key={i}>{stop}</Badge>
                      ))}
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            <div className="flex items-center justify-between mt-4 pt-4 border-t">
              <label htmlFor={`notif-${fav.id}`} className="flex items-center gap-2 text-sm font-medium">
                {fav.notifications ? <Bell className="w-4 h-4"/> : <BellOff className="w-4 h-4 text-muted-foreground" />}
                Real-time Notifications
              </label>
              <Switch
                id={`notif-${fav.id}`}
                checked={fav.notifications}
                onCheckedChange={() => toggleFavoriteNotification(fav.id)}
                aria-label="Toggle real-time notifications"
              />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
