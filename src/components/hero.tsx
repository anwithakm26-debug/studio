"use client";
import Image from "next/image";
import { BusSchedule } from "@/components/bus-schedule";
import imageData from "@/lib/placeholder-images.json";
import { useI18n } from "@/context/i18n";

export function Hero() {
  const { hero } = imageData;
  const { t } = useI18n();
  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center">
      <Image
        src={hero.src}
        alt={hero.alt}
        fill
        className="object-cover object-center"
        data-ai-hint={hero.hint}
        priority
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 container mx-auto px-4 w-full">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-center text-white mb-2">
            {t('welcome_to')} <span className="text-primary">PutturBusFinder</span>
          </h1>
          <p className="text-center text-lg text-neutral-200 mb-8">
            {t('smart_companion')}
          </p>
          <BusSchedule />
        </div>
      </div>
    </section>
  );
}
