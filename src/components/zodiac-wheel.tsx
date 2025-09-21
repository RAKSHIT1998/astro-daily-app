import { cn } from '@/lib/utils';
import { Sparkles } from 'lucide-react';

export function ZodiacWheel({ className }: { className?: string }) {
  return (
    <div className={cn("relative h-40 w-40 flex flex-col items-center justify-center text-center", className)}>
      <div className="absolute inset-0">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute inset-0"
            style={{ transform: `rotate(${i * 30}deg)` }}
          >
            <Sparkles
              className="absolute top-0 left-1/2 -translate-x-1/2 h-4 w-4 text-primary/70 animate-twinkle"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          </div>
        ))}
      </div>
      <p className="font-headline text-lg text-muted-foreground animate-pulse">
        Consulting the stars...
      </p>
    </div>
  );
}
