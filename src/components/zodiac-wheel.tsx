import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';
import { ZodiacIcon } from './icons/zodiac-icons';
import { type ZodiacSign } from '@/lib/zodiac';

const signs: ZodiacSign[] = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio', 'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];

export function ZodiacWheel({ className }: { className?: string }) {
  return (
    <div className={cn("relative h-64 w-64 flex flex-col items-center justify-center text-center", className)}>
      <div className="absolute inset-0 animate-spin-slow">
        {signs.map((sign, i) => (
          <div
            key={i}
            className="absolute inset-0"
            style={{ transform: `rotate(${i * 30}deg)` }}
          >
            <ZodiacIcon
              sign={sign}
              className="absolute top-0 left-1/2 -translate-x-1/2 h-8 w-8 text-primary/40 transition-all duration-500 group-hover:text-primary/80"
              style={{ transform: 'rotate(90deg)' }}
            />
          </div>
        ))}
      </div>
      <div className="relative flex flex-col items-center justify-center space-y-2">
        <Sparkles className="h-8 w-8 text-accent animate-pulse" />
        <p className="font-headline text-lg text-muted-foreground animate-pulse">
            Consulting the stars...
        </p>
      </div>
    </div>
  );
}
