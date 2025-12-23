"use client";

import { useState } from "react";
import { busSchedule } from "@/lib/data";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Bus, Clock, ArrowRight, Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "./ui/button";

export function BusSchedule() {
  const [selectedDestination, setSelectedDestination] = useState<string>("");
  const [searchTerm, setSearchTerm] = useState("");

  const destinations = [
    ...new Set(busSchedule.map((route) => route.destination)),
  ].sort();

  const filteredSchedule = busSchedule.filter(
    (route) =>
      (!selectedDestination || route.destination === selectedDestination) &&
      (searchTerm === "" ||
        route.destination.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // The filtering is already done by the state update
  };

  return (
    <>
      <Card className="mt-6 bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Plan Your Trip</CardTitle>
          <form
            onSubmit={handleSearch}
            className="flex flex-col sm:flex-row items-center gap-4 mt-4"
          >
            <div className="w-full sm:w-1/3">
              <label
                htmlFor="from-puttur"
                className="text-sm font-medium text-muted-foreground"
              >
                From
              </label>
              <Input
                id="from-puttur"
                value="Puttur"
                disabled
                className="mt-1"
              />
            </div>
            <ArrowRight className="hidden sm:block text-muted-foreground shrink-0" />
            <div className="w-full sm:w-2/3">
              <label
                htmlFor="to-destination"
                className="text-sm font-medium text-muted-foreground"
              >
                To
              </label>
              <Select
                onValueChange={setSelectedDestination}
                value={selectedDestination}
              >
                <SelectTrigger id="to-destination" className="w-full mt-1">
                  <SelectValue placeholder="Select a destination" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Destinations</SelectItem>
                  {destinations.map((destination) => (
                    <SelectItem key={destination} value={destination}>
                      {destination}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </form>
        </CardHeader>
      </Card>
      {selectedDestination && filteredSchedule.length > 0 && (
        <Card className="mt-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bus className="w-6 h-6 text-primary" />
              Bus Timings for {selectedDestination}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-72">
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {filteredSchedule[0].times.map((t, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-sm p-2 rounded-md bg-secondary/50"
                  >
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <span className="font-mono">{t.time}</span>
                      {t.notes && (
                        <p className="text-xs text-muted-foreground -mt-1">
                          {t.notes}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      )}
    </>
  );
}
