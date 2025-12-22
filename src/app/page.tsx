import { Header } from "@/components/header";
import { BusSchedule } from "@/components/bus-schedule";

export default function Home() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-center mb-2 font-headline">
            Welcome to <span className="text-primary">PutturBusFinder</span>
          </h1>
          <p className="text-center text-muted-foreground mb-8">
            Your smart companion for navigating Puttur's bus network.
          </p>
          <BusSchedule />
        </div>
      </main>
    </>
  );
}
