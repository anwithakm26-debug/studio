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
import { Bus, Clock, ArrowRight } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";

export function BusSchedule() {
  const [selectedDestination, setSelectedDestination] = useState<string>("");

  const destinations = busSchedule.map((route) => route.destination);
  const selectedRoute = busSchedule.find(
    (route) => route.destination === selectedDestination
  );

  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>Find Your Bus</CardTitle>
        <CardDescription>
          Select your destination to see the bus schedule.
        </CardDescription>
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
          <div className="w-full sm:w-1/3">
            <label htmlFor="from-puttur" className="text-sm font-medium text-muted-foreground">From</label>
            <Input id="from-puttur" value="Puttur" disabled className="mt-1" />
          </div>
          <ArrowRight className="hidden sm:block text-muted-foreground shrink-0" />
          <div className="w-full sm:w-2/3">
            <label htmlFor="to-destination" className="text-sm font-medium text-muted-foreground">To</label>
            <Select onValueChange={setSelectedDestination} value={selectedDestination}>
              <SelectTrigger id="to-destination" className="w-full mt-1">
                <SelectValue placeholder="Select a destination" />
              </SelectTrigger>
              <SelectContent>
                {destinations.map((destination) => (
                  <SelectItem key={destination} value={destination}>
                    {destination}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {selectedRoute ? (
          <div className="space-y-6">
            <div className="border-b pb-4 last:border-b-0">
              <h3 className="text-lg font-semibold flex items-center gap-2 mb-3">
                <Bus className="w-5 h-5 text-primary" />
                Timings for {selectedRoute.destination}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {selectedRoute.times.map((t, i) => (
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
            </div>
          </div>
        ) : (
          <div className="text-center py-10">
            <p className="text-muted-foreground">
              Please select a destination to see the schedule.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
