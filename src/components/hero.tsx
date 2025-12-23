"use client";
import Image from "next/image";
import { BusSchedule } from "@/components/bus-schedule";
import imageData from "@/lib/placeholder-images.json";

export function Hero() {
  const { hero } = imageData;
  return (
    <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center">
      <Image
        src={hero.src}
        alt={hero.alt}
        fill
        className="object-cover object-center"
        data-ai-hint={hero.hint}
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 container mx-auto px-4 w-full">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-center text-white mb-2 font-headline">
            Welcome to <span className="text-primary">PutturBusFinder</span>
          </h1>
          <p className="text-center text-lg text-neutral-200 mb-8">
            Your smart companion for navigating Puttur's bus network.
          </p>
          <BusSchedule />
        </div>
      </div>
    </section>
  );
}
