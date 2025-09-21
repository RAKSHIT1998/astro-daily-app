'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogClose } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { getHoroscopeImageAction } from '@/app/actions';
import { Download, Share2, Twitter, Facebook, Instagram, Image as ImageIcon } from 'lucide-react';
import { GenerateHoroscopeImageInput } from '@/ai/flows/generate-horoscope-image';
import { ZodiacWheel } from './zodiac-wheel';
import { Skeleton } from './ui/skeleton';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  horoscopeData: GenerateHoroscopeImageInput;
}

export function ShareModal({ isOpen, onClose, horoscopeData }: ShareModalProps) {
  const { toast } = useToast();
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      const generateImage = async () => {
        setIsLoading(true);
        const result = await getHoroscopeImageAction(horoscopeData);
        if (result.imageUrl) {
          setImageUrl(result.imageUrl);
        } else {
          toast({
            variant: 'destructive',
            title: 'Image Generation Failed',
            description: result.error,
          });
          onClose();
        }
        setIsLoading(false);
      };
      generateImage();
    }
  }, [isOpen, horoscopeData, toast, onClose]);

  const handleDownload = () => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'astro-daily-horoscope.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async (platform: 'twitter' | 'facebook' | 'instagram' | 'native') => {
    if (!imageUrl) return;
    const shareUrl = window.location.origin;
    const text = `Check out my daily horoscope from Astro Daily! #AstroDaily`;

    if (platform === 'native' && navigator.share) {
        try {
            // Browsers are strict about navigator.share(). Let's try sharing text and URL first.
            // Sharing files can be tricky and permission-sensitive.
            if (navigator.canShare({ title: 'My Astro Daily Horoscope', text, url: shareUrl })) {
                 await navigator.share({
                    title: 'My Astro Daily Horoscope',
                    text: text,
                    url: shareUrl,
                });
            } else {
                 // Fallback for when file sharing is not supported, but native share is.
                const response = await fetch(imageUrl);
                const blob = await response.blob();
                const file = new File([blob], 'astro-daily-horoscope.png', { type: 'image/png' });
                 if (navigator.canShare({ files: [file] })) {
                    await navigator.share({
                        files: [file],
                        title: 'My Astro Daily Horoscope',
                        text: text,
                    });
                } else {
                    throw new Error("Cannot share files on this browser.");
                }
            }
        } catch (error) {
            console.error('Error sharing:', error);
            // Don't show a toast if the user cancelled the share dialog
            if ((error as Error).name !== 'AbortError') {
              toast({ variant: "destructive", title: "Sharing failed", description: "Could not open share dialog. Try downloading the image instead." });
            }
        }
    } else if (platform === 'instagram') {
        toast({
            title: "Share on Instagram",
            description: "Download the image and share it directly from your Instagram app!",
          });
    } else {
        const socialUrl = {
            twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(shareUrl)}`,
            facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}&quote=${encodeURIComponent(text)}`,
        }[platform];
        window.open(socialUrl, '_blank');
    }
  };


  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px] glass-card">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl font-headline text-primary">
            <Share2 />
            Share Your Cosmic Reading
          </DialogTitle>
        </DialogHeader>

        <div className="my-4 aspect-square w-full rounded-lg overflow-hidden border border-primary/20 flex items-center justify-center">
            {isLoading ? (
                <div className="flex flex-col items-center gap-4">
                    <ZodiacWheel />
                    <p className="text-sm text-muted-foreground -mt-10">Generating your shareable image...</p>
                </div>
            ) : imageUrl ? (
                <Image src={imageUrl} alt="Sharable horoscope" width={500} height={500} className="object-cover"/>
            ) : (
                <div className="flex flex-col items-center gap-2 text-destructive">
                    <ImageIcon className="h-10 w-10"/>
                    <p>Image failed to load</p>
                </div>
            )}
        </div>

        <DialogFooter className="flex-col sm:flex-col gap-2">
            <div className='flex justify-center gap-2'>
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
          <Button onClick={handleDownload} disabled={isLoading || !imageUrl} className="w-full">
            <Download className="mr-2 h-4 w-4" />
            Download Image
          </Button>
          <DialogClose asChild>
            <Button type="button" variant="ghost" className="w-full">
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
