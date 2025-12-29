"use client";
import React from "react";
import Image from "next/image";
import { useI18n } from "@/context/i18n";
import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import placeholderImages from "@/lib/placeholder-images.json";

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
      
      <div className="absolute bottom-0 right-0 md:right-1/4 h-full w-1/2 md:w-1/3 opacity-80 animate-slide-in-right">
        <Image
          src={placeholderImages.hero.src}
          alt={placeholderImages.hero.alt}
          width={placeholderImages.hero.width}
          height={placeholderImages.hero.height}
          data-ai-hint={placeholderImages.hero.hint}
          className="object-contain object-bottom h-full w-auto"
        />
      </div>

      <div className="relative z-10 container mx-auto px-4 w-full text-center md:text-left">
        <div className="max-w-4xl mx-auto md:ml-0">
          <div className="animate-fade-in-up delay-200">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-2">
              {t('welcome_to')}{' '}
              <span className="text-primary">PutturBusFinder</span>
            </h1>
          </div>
          <div className="animate-fade-in-up delay-300">
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl">
              {t('smart_companion')}
            </p>
          </div>
          <div className="animate-fade-in-up delay-500">
            <Button size="lg" onClick={scrollToSchedule}>
              {t('plan_your_trip')} <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
