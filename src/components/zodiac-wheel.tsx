import { cn } from '@/lib/utils';

export function ZodiacWheel({ className }: { className?: string }) {
  return (
    <div className={cn("relative h-32 w-32", className)}>
      <svg className="absolute inset-0 h-full w-full animate-spin-slow text-accent opacity-50" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" strokeDasharray="2 4"/>
        {[...Array(12)].map((_, i) => (
          <line key={i} x1="50" y1="50" x2="50" y2="5" transform={`rotate(${i * 30}, 50, 50)`} stroke="currentColor" strokeWidth="0.5"/>
        ))}
      </svg>
      <svg className="absolute inset-0 h-full w-full text-primary opacity-80" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
         <circle cx="50" cy="50" r="15" stroke="currentColor" strokeWidth="1" />
         <circle cx="50" cy="50" r="3" fill="currentColor" />
      </svg>
      <p className="absolute inset-0 flex items-center justify-center text-xs font-headline text-muted-foreground">
        Consulting the stars...
      </p>
    </div>
  );
}
