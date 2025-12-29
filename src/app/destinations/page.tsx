
"use client";

import { Header } from "@/components/header";
import { I18nProvider, useI18n } from "@/context/i18n";
import { FirebaseClientProvider } from "@/firebase/client-provider";
import { busSchedule } from "@/lib/data";
import { Card, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { ArrowRight, Bus, MapPin } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { cn } from "@/lib/utils";

function DestinationsPage() {
  const { t } = useI18n();
  const router = useRouter();
  const [isAnimating, setIsAnimating] = useState(false);

  const destinations = [
    ...new Map(busSchedule.map((item) => [item.destinationKey, item])).values(),
  ].sort((a, b) => t(a.destinationKey).localeCompare(t(b.destinationKey)));

  const handleDestinationChange = (destinationKey: string) => {
    if (destinationKey) {
      setIsAnimating(true);
      setTimeout(() => {
        router.push(`/schedule/${destinationKey}`);
        // Reset animation state after navigation for a clean back-navigation experience
        setTimeout(() => setIsAnimating(false), 500); 
      }, 800); // Duration of the animation
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-gradient">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="text-center mb-12">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl animate-fade-in-up drop-shadow-lg">
                {t('select_destination')}
            </h1>
        </div>

        <div className="max-w-2xl mx-auto mb-12 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <Card className="p-6 shadow-lg bg-black/30 border-white/20 relative overflow-hidden">
                <Bus className={cn(
                    "w-8 h-8 text-primary absolute top-1/2 -translate-y-1/2 left-0 opacity-0",
                    isAnimating && "animate-drive-across"
                  )}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-white/80 flex items-center">
                            <MapPin className="w-4 h-4 mr-2 text-primary"/>
                            {t('from')}
                        </label>
                        <Select value="puttur" disabled>
                            <SelectTrigger className="w-full bg-white/10 border-white/20 text-white">
                                <SelectValue placeholder={t('puttur')} />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="puttur">{t('puttur')}</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-white/80 flex items-center">
                            <Bus className="w-4 h-4 mr-2 text-primary"/>
                             {t('to')}
                        </label>
                        <Select onValueChange={handleDestinationChange}>
                            <SelectTrigger className="w-full bg-white/10 border-white/20 text-white">
                                <SelectValue placeholder={t('select_destination')} />
                            </SelectTrigger>
                            <SelectContent>
                                {destinations.map((destination) => (
                                    <SelectItem key={destination.destinationKey} value={destination.destinationKey}>
                                        {t(destination.destinationKey)}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
            </Card>
        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {destinations.map((destination, index) => (
            <div key={destination.destinationKey} className="animate-fade-in-up" style={{animationDelay: `${0.3 + index * 0.05}s`}}>
              <Link href={`/schedule/${destination.destinationKey}`} passHref>
                <Card className="p-6 h-full flex flex-col justify-between hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer group bg-black/30 border-white/20">
                  <CardTitle className="text-xl font-semibold text-white">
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
