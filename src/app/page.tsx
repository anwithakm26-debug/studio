"use client";

import { BusSchedule } from "@/components/bus-schedule";
import { Header } from "@/components/header";
import { I18nProvider } from "@/context/i18n";

export default function Home() {
  return (
    <I18nProvider>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <BusSchedule />
      </main>
    </I18nProvider>
  );
}
