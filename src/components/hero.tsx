"use client";
import React from "react";
import { BusSchedule } from "@/components/bus-schedule";
import { useI18n } from "@/context/i18n";
import { Bus, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const { t } = useI18n();

  const scrollToSchedule = () => {
    const scheduleElement = document.getElementById("schedule");
    if (scheduleElement) {
      scheduleElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/30" />
      <div className="absolute bottom-20 left-0 w-full h-24">
        <Bus className="w-24 h-24 text-primary/80 animate-drive-bus" />
      </div>
      <div className="relative z-10 container mx-auto px-4 w-full text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-2">
            {t('welcome_to')}{' '}
            <span className="text-primary">PutturBusFinder</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            {t('smart_companion')}
          </p>
          <Button size="lg" onClick={scrollToSchedule}>
            {t('plan_your_trip')} <ArrowDown className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
}
