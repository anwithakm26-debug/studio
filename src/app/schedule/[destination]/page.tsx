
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

function SchedulePage() {
  const params = useParams();
  const { t } = useI18n();
  const destinationKey = params.destination as string;

  const routeInfo: BusRoute | undefined = busSchedule.find(
    (route) => route.destinationKey === destinationKey
  );

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        {routeInfo ? (
          <>
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl animate-fade-in-up">
                {t('bus_timings_for')}{' '}
                <span className="text-primary">{t(routeInfo.destinationKey)}</span>
              </h1>
              <p className="mt-4 text-lg text-gray-600 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
                {t('from')} <span className="font-semibold text-primary">{t('puttur')}</span>
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {routeInfo.times.map((time, index) => (
                <div key={index} className="animate-fade-in-up" style={{animationDelay: `${0.3 + index * 0.05}s`}}>
                    <Card className="p-4 text-center transform transition-transform duration-300 hover:-translate-y-1 hover:shadow-lg">
                        <div className="flex items-center justify-center gap-2">
                            <Clock className="w-5 h-5 text-gray-500" />
                            <p className="text-2xl font-bold font-mono text-gray-800">
                                {time.time}
                            </p>
                        </div>
                        {time.notes && (
                            <div className="flex items-center justify-center mt-2 text-xs text-amber-600 bg-amber-100 rounded-full px-2 py-0.5">
                                <Info className="w-3 h-3 mr-1" />
                                {time.notes}
                            </div>
                        )}
                    </Card>
                </div>
              ))}
            </div>

             <div className="text-center mt-12 animate-fade-in-up" style={{animationDelay: '1s'}}>
                <Button asChild>
                    <Link href="/destinations">
                        {t('choose_another_destination')}
                    </Link>
                </Button>
            </div>
          </>
        ) : (
          <div className="text-center py-20">
            <Bus className="mx-auto h-16 w-16 text-gray-400" />
            <h3 className="mt-2 text-2xl font-semibold text-gray-900">{t('route_not_found')}</h3>
            <p className="mt-1 text-gray-500">{t('could_not_find_route')}</p>
            <div className="mt-6">
              <Button asChild>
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
