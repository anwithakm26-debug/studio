"use client";

import { useState } from "react";
import { busSchedule } from "@/lib/data";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Bus, Clock } from "lucide-react";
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
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";

export function BusSchedule() {
  const { t } = useI18n();

  const destinations = [
    ...new Map(busSchedule.map((item) => [item.destinationKey, item])).values(),
  ].sort((a, b) => t(a.destinationKey).localeCompare(t(b.destinationKey)));

  const [selectedDestinationKey, setSelectedDestinationKey] =
    useState<string>(destinations[2].destinationKey);


  const filteredSchedule = busSchedule.filter(
    (route) => route.destinationKey === selectedDestinationKey
  );

  const selectedDestination = destinations.find(d => d.destinationKey === selectedDestinationKey);

  return (
    <>
      <Card className="bg-card/90 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="text-card-foreground">{t('plan_your_trip')}</CardTitle>
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-4 mt-4">
            <div className="w-full">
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
            <div className="text-center hidden sm:block">
              <Bus className="text-muted-foreground shrink-0 rotate-90 sm:rotate-0" />
            </div>
            <div className="w-full">
              <label
                htmlFor="to-destination"
                className="text-sm font-medium text-muted-foreground"
              >
                {t('to')}
              </label>
              <Select
                onValueChange={setSelectedDestinationKey}
                value={selectedDestinationKey}
              >
                <SelectTrigger id="to-destination" className="w-full mt-1">
                  <SelectValue placeholder={t('select_destination')} />
                </SelectTrigger>
                <SelectContent>
                  {destinations.map((destination) => (
                    <SelectItem key={destination.destinationKey} value={destination.destinationKey}>
                      {t(destination.destinationKey)}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
      </Card>
      
      <Accordion type="single" collapsible defaultValue="item-0" className="w-full mt-4">
        {filteredSchedule.map((route, index) => (
          <AccordionItem value={`item-${index}`} key={route.destinationKey}>
            <AccordionTrigger className="bg-card/90 backdrop-blur-sm px-6 rounded-t-lg">
              <div className="flex items-center gap-2 text-card-foreground">
                <Bus className="w-6 h-6 text-primary" />
                <span className="font-semibold">{t('bus_timings_for')}{' '}{t(route.destinationKey)}</span>
                <Badge variant="secondary">{route.times.length} buses</Badge>
              </div>
            </AccordionTrigger>
            <AccordionContent className="bg-card/90 backdrop-blur-sm px-6 pb-6 rounded-b-lg">
              <ScrollArea className="h-72 mt-4">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {route.times.map((t, i) => (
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
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  );
}
