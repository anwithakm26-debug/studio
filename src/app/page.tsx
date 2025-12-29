"use client";

import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { I18nProvider } from "@/context/i18n";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import { BusSchedule } from "@/components/bus-schedule";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <I18nProvider>
      <FirebaseClientProvider>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Hero />
            <section id="schedule" className="py-16 sm:py-24">
              <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                  <BusSchedule />
                </div>
              </div>
            </section>
          </main>
        </div>
      </FirebaseClientProvider>
    </I18nProvider>
  );
}
