import { HoroscopeForm } from '@/components/horoscope-form';

export default function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8">
      <div className="text-center mb-8">
        <h1 className="text-5xl md:text-7xl font-headline tracking-wider text-primary-foreground/90 drop-shadow-lg">
          Astro Daily
        </h1>
        <p className="mt-2 text-lg text-muted-foreground font-body">
          Your personal cosmic guide awaits.
        </p>
      </div>
      <HoroscopeForm />
    </div>
  );
}
