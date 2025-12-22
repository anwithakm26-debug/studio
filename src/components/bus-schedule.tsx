"use client";

import { useState, useMemo } from "react";
import { busSchedule, type BusRoute } from "@/lib/data";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bus, Search, Clock } from "lucide-react";

export function BusSchedule() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredSchedule = useMemo(() => {
    if (!searchTerm) {
      return busSchedule;
    }
    return busSchedule
      .map((route) => {
        const lowerCaseSearch = searchTerm.toLowerCase();
        // Check if destination matches
        if (route.destination.toLowerCase().includes(lowerCaseSearch)) {
          return route;
        }

        // Check if any time matches
        const matchingTimes = route.times.filter(t => t.time.includes(lowerCaseSearch));
        if (matchingTimes.length > 0) {
          return { ...route, times: matchingTimes };
        }
        
        return null;
      })
      .filter((route): route is BusRoute => route !== null);
  }, [searchTerm]);

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>Bus Timetable</CardTitle>
        <CardDescription>
          Find bus timings from Puttur Bus Stand.
        </CardDescription>
        <div className="relative mt-4">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search destination or time..."
            className="pl-8 w-full"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </CardHeader>
      <CardContent>
        {filteredSchedule.length > 0 ? (
          <div className="space-y-6">
            {filteredSchedule.map((route) => (
              <div key={route.destination} className="border-b pb-4 last:border-b-0">
                <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
                  <Bus className="w-5 h-5 text-primary" />
                  {route.destination}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {route.times.map((t, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm p-2 rounded-md bg-secondary/50">
                        <Clock className="w-4 h-4 text-muted-foreground" />
                        <div>
                            <span className="font-mono">{t.time}</span>
                            {t.notes && <p className="text-xs text-muted-foreground -mt-1">{t.notes}</p>}
                        </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-muted-foreground">No routes found for your search.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
