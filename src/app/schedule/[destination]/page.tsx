
"use client";

import { useParams } from "next/navigation";
import { Header } from "@/components/header";
import { I18nProvider, useI18n } from "@/context/i18n";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import { busSchedule, BusRoute } from "@/lib/data";
import { Card } from "@/components/ui/card";
import { Clock, Bus, Info } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DancingMan } from "@/components/icons/dancing-man";

function SchedulePage() {
  const params = useParams();
  const { t } = useI18n();
  const destinationKey = params.destination as string;

  const routeInfo: BusRoute | undefined = busSchedule.find(
    (route) => route.destinationKey === destinationKey
  );

  return (
    <div className="flex flex-col min-h-screen bg-background-gradient">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        {routeInfo ? (
          <>
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-4 animate-fade-in-up">
                <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl drop-shadow-lg">
                  {t('bus_timings_for')}{' '}
                  <span className="text-primary">{t(routeInfo.destinationKey)}</span>
                </h1>
                <DancingMan className="w-16 h-16 text-white animate-dance" />
              </div>
              <p className="mt-4 text-lg text-white/80 animate-fade-in-up drop-shadow-md" style={{animationDelay: '0.2s'}}>
                {t('from')} <span className="font-semibold text-primary">{t('puttur')}</span>
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {routeInfo.times.map((time, index) => (
                <div key={index} className="animate-fade-in-up" style={{animationDelay: `${0.3 + index * 0.05}s`}}>
                    <Card className="p-4 text-center transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg bg-black/30 border-white/20">
                        <div className="flex items-center justify-center gap-2">
                            <Clock className="w-5 h-5 text-white/70" />
                            <p className="text-2xl font-bold font-mono text-white">
                                {time.time}
                            </p>
                        </div>
                        {time.notes && (
                            <div className="flex items-center justify-center mt-2 text-xs text-amber-300 bg-amber-900/50 rounded-full px-2 py-0.5">
                                <Info className="w-3 h-3 mr-1" />
                                {time.notes}
                            </div>
                        )}
                    </Card>
                </div>
              ))}
            </div>

             <div className="text-center mt-12 animate-fade-in-up" style={{animationDelay: '1s'}}>
                <Button asChild className="bg-white text-primary hover:bg-white/90 shadow-2xl transform hover:scale-105 transition-transform">
                    <Link href="/destinations">
                        {t('choose_another_destination')}
                    </Link>
                </Button>
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <Bus className="mx-auto h-16 w-16 text-white/50" />
            <h3 className="mt-2 text-2xl font-semibold text-white drop-shadow-lg">{t('route_not_found')}</h3>
            <p className="mt-1 text-white/80 drop-shadow-md">{t('could_not_find_route')}</p>
            <div className="mt-6">
              <Button asChild className="bg-white text-primary hover:bg-white/90 shadow-2xl transform hover:scale-105 transition-transform">
                <Link href="/destinations">
                  {t('choose_another_destination')}
                </Link>
              </Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}


export default function Page() {
    return (
        <I18nProvider>
            <FirebaseClientProvider>
                <SchedulePage />
            </FirebaseClientProvider>
        </I18nProvider>
    )
}
