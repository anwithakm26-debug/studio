"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RouteSuggestionForm } from "@/components/route-suggestion-form";
import { FavoritesList } from "@/components/favorites-list";
import type { FavoriteRoute } from "@/lib/types";
import { Star, Route } from "lucide-react";
import { useLocalStorage } from "@/hooks/use-local-storage";

export function RouteFinder() {
  const [favorites, setFavorites] = useLocalStorage<FavoriteRoute[]>("favoriteRoutes", []);

  const addFavorite = (favorite: FavoriteRoute) => {
    setFavorites((prev) => {
      if (prev.find(f => f.id === favorite.id)) return prev;
      return [...prev, favorite];
    });
  };

  const removeFavorite = (id: string) => {
    setFavorites((prev) => prev.filter((f) => f.id !== id));
  };
  
  const toggleFavoriteNotification = (id: string) => {
    setFavorites((prev) => 
      prev.map((f) => 
        f.id === id ? { ...f, notifications: !f.notifications } : f
      )
    );
  };

  return (
    <Tabs defaultValue="suggestion" className="w-full">
      <TabsList className="grid w-full grid-cols-2">
        <TabsTrigger value="suggestion">
          <Route className="mr-2 h-4 w-4" />
          AI Route Finder
        </TabsTrigger>
        <TabsTrigger value="favorites">
          <Star className="mr-2 h-4 w-4" />
          Favorites
        </TabsTrigger>
      </TabsList>
      <TabsContent value="suggestion">
        <RouteSuggestionForm addFavorite={addFavorite} />
      </TabsContent>
      <TabsContent value="favorites">
        <FavoritesList 
          favorites={favorites} 
          removeFavorite={removeFavorite}
          toggleFavoriteNotification={toggleFavoriteNotification}
        />
      </TabsContent>
    </Tabs>
  );
}
