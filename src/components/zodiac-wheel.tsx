import { cn } from '@/lib/utils';
import { Loader } from 'lucide-react';

export function ZodiacWheel({ className }: { className?: string }) {
  return (
    <div className={cn("relative h-40 w-40 flex flex-col items-center justify-center text-center", className)}>
      <Loader className="h-16 w-16 text-primary animate-spin-slow" />
      <p className="mt-4 text-sm font-headline text-muted-foreground animate-pulse">
        Consulting the stars...
      </p>
    </div>
  );
}
