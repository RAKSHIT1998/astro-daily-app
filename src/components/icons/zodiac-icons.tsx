import type { ZodiacSign } from '@/lib/zodiac';

const AriesIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><path d="M30 70V50c0-20 40-20 40 0v20M50 50v40M30 70c-10 0-10-10-10-10s0-10 10-10M70 70c10 0 10-10 10-10s0-10-10-10" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const TaurusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><path d="M50 50a25 25 0 1 0 0-50 25 25 0 0 0 0 50zm0 0c0 20-20 40-20 40m20-40c0 20 20 40 20 40" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
const GeminiIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><path d="M25 20v60M75 20v60M20 25h60M20 75h60" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const CancerIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><path d="M30 35a15 15 0 1 0 0 30m40-30a15 15 0 1 1 0 30M30 50c30 40 40-40 40 0" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const LeoIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><path d="M30 70a20 20 0 1 0 0-40 20 20 0 0 0 0 40zm0-20h50v40" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const VirgoIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><path d="M20 20v60M40 20v60M60 20v60l20 20-20-20v-20l20-20-20 20" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const LibraIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><path d="M10 80h80M10 70h80a10 10 0 0 0 0-20H10" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const ScorpioIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><path d="M20 20v60M40 20v60M60 20v40l20 20" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const SagittariusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><path d="M20 80L80 20M50 50h30v-30M40 90L10 60" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const CapricornIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><path d="M20 20v40l20 20 20-20v20a20 20 0 1 0 0-40" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const AquariusIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><path d="M20 40l10-10 10 10 10-10 10 10 10-10 10 10M20 60l10-10 10 10 10-10 10 10 10-10 10 10" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);
const PiscesIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 100 100" {...props}><path d="M20 20a30 30 0 0 0 0 60M80 20a30 30 0 0 1 0 60M20 50h60" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
);

const zodiacIconMap: Record<ZodiacSign, React.FC<React.SVGProps<SVGSVGElement>>> = {
  Aries: AriesIcon,
  Taurus: TaurusIcon,
  Gemini: GeminiIcon,
  Cancer: CancerIcon,
  Leo: LeoIcon,
  Virgo: VirgoIcon,
  Libra: LibraIcon,
  Scorpio: ScorpioIcon,
  Sagittarius: SagittariusIcon,
  Capricorn: CapricornIcon,
  Aquarius: AquariusIcon,
  Pisces: PiscesIcon,
};

export const ZodiacIcon = ({ sign, ...props }: { sign: ZodiacSign } & React.SVGProps<SVGSVGElement>) => {
  const IconComponent = zodiacIconMap[sign];
  if (!IconComponent) return null;
  return <IconComponent {...props} />;
};
