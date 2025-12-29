
"use client";

import { Header } from "@/components/header";
import { I18nProvider, useI18n } from "@/context/i18n";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import { busSchedule } from "@/lib/data";
import { Card, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

function DestinationsPage() {
  const { t } = useI18n();

  const destinations = [
    ...new Map(busSchedule.map((item) => [item.destinationKey, item])).values(),
  ].sort((a, b) => t(a.destinationKey).localeCompare(t(b.destinationKey)));

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl animate-fade-in-up">
                {t('select_destination')}
            </h1>
            <p className="mt-4 text-lg text-gray-600 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                {t('from')} <span className="font-semibold text-primary">{t('puttur')}</span>
            </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {destinations.map((destination, index) => (
            <div key={destination.destinationKey} className="animate-fade-in-up" style={{animationDelay: `${0.3 + index * 0.05}s`}}>
              <Link href={`/schedule/${destination.destinationKey}`} passHref>
                <Card className="p-6 h-full flex flex-col justify-between hover:shadow-xl hover:border-primary transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group">
                  <CardTitle className="text-xl font-semibold text-card-foreground">
                    {t(destination.destinationKey)}
                  </CardTitle>
                  <div className="flex items-center justify-end text-primary mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="text-sm font-medium">{t('view_times')}</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </Card>
              </Link>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}


export default function Page() {
    return (
        <I18nProvider>
            <FirebaseClientProvider>
                <DestinationsPage />
            </FirebaseClientProvider>
        </I18nProvider>
    )
}
