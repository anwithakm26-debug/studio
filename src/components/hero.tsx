"use client";
import React from "react";
import { useI18n } from "@/context/i18n";
import { ArrowDown, Bus } from "lucide-react";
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
      <div
        className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500"
        style={{
          backgroundSize: '200% 200%',
          animation: 'animated-gradient 15s ease infinite',
        }}
      />
      <div className="absolute inset-0 bg-black/30" />

      <div className="absolute bottom-20 w-full overflow-hidden">
        <div className="animate-drive-bus">
          <Bus className="w-24 h-24 text-white/50" />
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-4 w-full text-center">
        <div className="max-w-4xl mx-auto">
          <div className="animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-2 drop-shadow-lg">
              {t('welcome_to')}{' '}
              <span className="font-extrabold">PutturBusFinder</span>
            </h1>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto drop-shadow-md">
              {t('smart_companion')}
            </p>
          </div>
          <div className="animate-fade-in-up" style={{ animationDelay: '0.5s' }}>
            <Button size="lg" onClick={scrollToSchedule} className="bg-white text-primary hover:bg-white/90 shadow-2xl transform hover:scale-105 transition-transform">
              {t('plan_your_trip')} <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
