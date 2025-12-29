"use client";

import { useState } from "react";
import { busSchedule } from "@/lib/data";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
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
import { ScrollArea } from "@/components/ui/scroll-area";
import { useI18n } from "@/context/i18n";

export function BusSchedule() {
  const [selectedDestination, setSelectedDestination] = useState<string>("");
  const { t } = useI18n();

  const destinations = [
    ...new Set(busSchedule.map((route) => route.destination)),
  ].sort();

  const filteredSchedule = busSchedule.filter(
    (route) => route.destination === selectedDestination
  );

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>{t('plan_your_trip')}</CardTitle>
          <div className="flex flex-col sm:flex-row items-center gap-4 mt-4">
            <div className="w-full sm:w-1/3">
              <label
                htmlFor="from-puttur"
                className="text-sm font-medium text-muted-foreground"
              >
                {t('from')}
              </label>
              <Input
                id="from-puttur"
                value={t('puttur')}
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
                {t('to')}
              </label>
              <Select
                onValueChange={setSelectedDestination}
                value={selectedDestination}
              >
                <SelectTrigger id="to-destination" className="w-full mt-1">
                  <SelectValue placeholder={t('select_destination')} />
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
      </Card>
      {selectedDestination && filteredSchedule.length > 0 && (
        <Card className="mt-4">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bus className="w-6 h-6 text-primary" />
              {t('bus_timings_for')} {selectedDestination}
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
