'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import type { HoroscopeResult } from '@/app/actions';
import { getZodiacSign, type ZodiacSign } from '@/lib/zodiac';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Twitter, Facebook, Share2, ArrowLeft, Sparkles, Gem, Palette, ShieldAlert, Instagram } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { ZodiacIcon } from '@/components/icons/zodiac-icons';
import { useToast } from '@/hooks/use-toast';

export function HoroscopeDisplay() {
  const router = useRouter();
  const { toast } = useToast();
  const [result, setResult] = useState<HoroscopeResult | null>(null);
  const [zodiacSign, setZodiacSign] = useState<ZodiacSign | null>(null);

  useEffect(() => {
    try {
      const storedResult = localStorage.getItem('horoscopeResult');
      if (storedResult) {
        const parsedResult: HoroscopeResult = JSON.parse(storedResult);
        setResult(parsedResult);
        const dob = new Date(parsedResult.dateOfBirth);
        const userDob = new Date(dob.valueOf() + dob.getTimezoneOffset() * 60 * 1000);
        setZodiacSign(getZodiacSign(userDob));
      } else {
        router.replace('/');
      }
    } catch (error) {
        console.error("Failed to parse horoscope data", error);
        toast({
            variant: "destructive",
            title: "Could not load horoscope",
            description: "There was an error retrieving your data. Please try again."
        });
        router.replace('/');
    }
  }, [router, toast]);

  const handleShare = async (platform: 'twitter' | 'facebook' | 'native' | 'instagram') => {
    if (!result) return;
    const text = `My daily horoscope from Astro Daily: "${result.horoscope.substring(0, 100)}..."`;
    const url = window.location.origin + '/horoscope';
    const shareUrl = {
      twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`,
    }

    if (platform === 'native' && navigator.share) {
        try {
            await navigator.share({
                title: 'Astro Daily Horoscope',
                text: result.horoscope,
                url: url,
            });
        } catch (error) {
            console.error('Error sharing:', error);
            toast({ title: "Sharing failed", description: "Could not open share dialog." });
        }
    } else if (platform === 'instagram') {
        toast({
            title: "Share on Instagram",
            description: "To share on Instagram, open the app and upload a screenshot of your horoscope!",
          });
    } else if (platform === 'twitter' || platform === 'facebook') {
        window.open(shareUrl[platform], '_blank');
    }
  };

  if (!result || !zodiacSign) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 my-10 animate-fade-in-up">
      <div className="text-center space-y-4">
        <ZodiacIcon sign={zodiacSign} className="h-24 w-24 mx-auto text-primary drop-shadow-[0_0_20px_rgba(170,120,255,0.8)]" />
        <h1 className="text-4xl md:text-5xl font-headline tracking-wide">Hello, {result.name}!</h1>
        <p className="text-xl text-muted-foreground">You are a {zodiacSign}. Here's your cosmic reading for today.</p>
      </div>

      <Card className="glass-card">
        <CardHeader>
          <CardTitle className="text-2xl font-headline text-primary flex items-center gap-2"><Sparkles className="h-5 w-5" /> Your Daily Horoscope</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg leading-relaxed font-body whitespace-pre-line text-foreground/90">{result.horoscope}</p>
        </CardContent>
      </Card>
      
      <div className="grid md:grid-cols-2 gap-8">
        <Card className="glass-card border-accent/20 shadow-accent/10">
            <CardHeader>
              <CardTitle className="text-2xl font-headline text-accent flex items-center gap-3">
                <Palette className="h-6 w-6" /> Lucky Color
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-lg shadow-lg" style={{ backgroundColor: result.luckyColor }} />
              <p className="text-2xl font-bold font-headline tracking-wider">{result.luckyColor}</p>
            </CardContent>
        </Card>
        <Card className="glass-card border-accent/20 shadow-accent/10">
            <CardHeader>
              <CardTitle className="text-2xl font-headline text-accent flex items-center gap-3">
                <Gem className="h-6 w-6" /> Lucky Number
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-5xl font-bold font-headline text-center drop-shadow-[0_0_10px_var(--tw-shadow-color)] shadow-accent">{result.luckyNumber}</p>
            </CardContent>
        </Card>
      </div>
      
      <Card className="glass-card border-destructive/20 shadow-destructive/10">
        <CardHeader>
          <CardTitle className="text-2xl font-headline text-destructive flex items-center gap-3"><ShieldAlert className="h-6 w-6" /> Things to Avoid</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2">
            {result.thingsToAvoid && result.thingsToAvoid.map((item, index) => (
                <li key={index} className="text-lg font-body text-foreground/90 list-disc list-inside">{item}</li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="glass-card border-secondary/20 shadow-secondary/10">
        <CardHeader>
          <CardTitle className="text-2xl font-headline text-primary">Cosmic Fact</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg leading-relaxed font-body text-foreground/90">{result.astrologicalFact}</p>
        </CardContent>
      </Card>

      <div className="text-center space-y-4 py-6">
        <p className="font-headline tracking-widest text-muted-foreground">SHARE YOUR COSMIC INSIGHT</p>
        <div className="flex justify-center items-center gap-4">
          <Button variant="outline" size="icon" onClick={() => handleShare('twitter')} aria-label="Share on Twitter" className="rounded-full border-primary/30 hover:bg-primary/10 hover:text-primary transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-primary/20">
            <Twitter className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => handleShare('facebook')} aria-label="Share on Facebook" className="rounded-full border-primary/30 hover:bg-primary/10 hover:text-primary transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-primary/20">
            <Facebook className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => handleShare('instagram')} aria-label="Share on Instagram" className="rounded-full border-primary/30 hover:bg-primary/10 hover:text-primary transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-primary/20">
            <Instagram className="h-5 w-5" />
          </Button>
          {typeof navigator !== 'undefined' && navigator.share && (
            <Button variant="outline" size="icon" onClick={() => handleShare('native')} aria-label="Share" className="rounded-full border-primary/30 hover:bg-primary/10 hover:text-primary transition-all duration-300 transform hover:scale-110 hover:shadow-lg hover:shadow-primary/20">
              <Share2 className="h-5 w-5" />
            </Button>
          )}
        </div>
      </div>
      
      <Separator className="my-8 bg-primary/20"/>

      <div className="text-center">
        <Button variant="ghost" onClick={() => {
            router.push('/');
        }} className="hover:text-primary transition-colors text-base">
            <ArrowLeft className="mr-2 h-4 w-4"/>
            Check Another Profile
        </Button>
      </div>
    </div>
  );
}

const LoadingSkeleton = () => (
    <div className="w-full max-w-4xl mx-auto space-y-8 my-10 animate-pulse">
        <div className="text-center space-y-4">
            <Skeleton className="h-24 w-24 rounded-full mx-auto bg-muted/50" />
            <Skeleton className="h-10 w-64 mx-auto bg-muted/50" />
            <Skeleton className="h-6 w-80 mx-auto bg-muted/50" />
        </div>
        <Card className="glass-card">
            <CardHeader><Skeleton className="h-8 w-48 bg-muted/50" /></CardHeader>
            <CardContent className="space-y-2">
                <Skeleton className="h-4 w-full bg-muted/50" />
                <Skeleton className="h-4 w-full bg-muted/50" />
                <Skeleton className="h-4 w-5/6 bg-muted/50" />
            </CardContent>
        </Card>
        <div className="grid md:grid-cols-2 gap-8">
            <Card className="glass-card"><CardHeader><Skeleton className="h-8 w-40 bg-muted/50" /></CardHeader><CardContent><Skeleton className="h-12 w-full bg-muted/50" /></CardContent></Card>
            <Card className="glass-card"><CardHeader><Skeleton className="h-8 w-40 bg-muted/50" /></CardHeader><CardContent><Skeleton className="h-12 w-full bg-muted/50" /></CardContent></Card>
        </div>
    </div>
);
