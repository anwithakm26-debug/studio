"use client";

import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { I18nProvider } from "@/context/i18n";
import { FirebaseClientProvider } from "@/firebase/client-provider";

export default function Home() {
  return (
    <I18nProvider>
      <FirebaseClientProvider>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Hero />
          </main>
        </div>
      </FirebaseClientProvider>
    </I18nProvider>
  );
}
