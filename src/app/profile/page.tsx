'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { User, MapPin, Clock, Save, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  name: z.string().min(2, { message: 'We need your name to personalize your reading.' }),
  day: z.string().min(1, { message: 'Day is required.'}),
  month: z.string().min(1, { message: 'Month is required.' }),
  year: z.string().min(4, { message: 'Year is required.' }),
  timeOfBirth: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, {
    message: 'Please enter time in 24-hour format (e.g., 14:30).',
  }),
  placeOfBirth: z.string().min(2, {
    message: 'Your place of birth helps us calculate your cosmic alignment.',
  }),
});

type UserProfile = z.infer<typeof formSchema>;

const months = [
  { value: '01', label: 'January' }, { value: '02', label: 'February' },
  { value: '03', label: 'March' }, { value: '04', label: 'April' },
  { value: '05', label: 'May' }, { value: '06', label: 'June' },
  { value: '07', label: 'July' }, { value: '08', label: 'August' },
  { value: '09', label: 'September' }, { value: '10', label: 'October' },
  { value: '11', label: 'November' }, { value: '12', label: 'December' },
];

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 100 }, (_, i) => ({ value: (currentYear - i).toString(), label: (currentYear - i).toString() }));
const days = Array.from({ length: 31 }, (_, i) => ({ value: (i + 1).toString(), label: (i + 1).toString()}));


export default function ProfilePage() {
  const router = useRouter();
  const { toast } = useToast();
  
  const form = useForm<UserProfile>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      timeOfBirth: '',
      placeOfBirth: '',
      day: '',
      month: '',
      year: '',
    },
  });

  useEffect(() => {
    try {
      const storedProfile = localStorage.getItem('userProfile');
      if (storedProfile) {
        const profile: UserProfile = JSON.parse(storedProfile);
        form.reset(profile);
      }
    } catch (error) {
      console.error("Failed to parse user profile", error);
    }
  }, [form]);

  function onSubmit(values: UserProfile) {
    try {
      localStorage.setItem('userProfile', JSON.stringify(values));
      toast({
        title: 'Profile Saved!',
        description: 'Your birth details have been updated.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Save Failed',
        description: 'Could not save your profile. Please try again.',
      });
      console.error("Could not save user profile to localStorage", error);
    }
  }

  function handleClearProfile() {
    try {
      localStorage.removeItem('userProfile');
      form.reset({
        name: '',
        day: '',
        month: '',
        year: '',
        timeOfBirth: '',
        placeOfBirth: ''
      });
      toast({
        title: 'Profile Cleared',
        description: 'Your saved birth details have been removed.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Clear Failed',
        description: 'Could not clear your profile. Please try again.',
      });
    }
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start p-4 md:p-8">
      <Card className="w-full max-w-lg mx-auto bg-card/50 border-2 border-primary/10 shadow-2xl shadow-primary/10 rounded-2xl animate-fade-in-up">
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-center text-primary-foreground">Your Cosmic Profile</CardTitle>
          <CardDescription className="text-center !mt-2 text-muted-foreground">
            Save your birth details for quick access to your daily horoscope.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="e.g., Jane Doe" {...field} className="pl-10" />
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <div>
                <FormLabel>Date of Birth</FormLabel>
                <div className="grid grid-cols-3 gap-3 mt-2">
                  <FormField
                    control={form.control}
                    name="month"
                    render={({ field }) => (
                      <FormItem>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Month" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {months.map(m => <SelectItem key={m.value} value={m.value}>{m.label}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="day"
                    render={({ field }) => (
                      <FormItem>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Day" />
                            </Trigger>
                          </FormControl>
                          <SelectContent>
                            {days.map(d => <SelectItem key={d.value} value={d.value}>{d.label}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="year"
                    render={({ field }) => (
                      <FormItem>
                         <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Year" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {years.map(y => <SelectItem key={y.value} value={y.value}>{y.label}</SelectItem>)}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="timeOfBirth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Time of Birth</FormLabel>
                      <FormControl>
                        <div className="relative">
                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="HH:MM (24h)" {...field} className="pl-10" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="placeOfBirth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Place of Birth</FormLabel>
                      <FormControl>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input placeholder="e.g., New York" {...field} className="pl-10" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button type="submit" className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground font-bold tracking-wider transition-all duration-300 ease-in-out transform hover:scale-105" size="lg">
                    <Save className="mr-2 h-5 w-5"/>
                    Save Profile
                </Button>
                <Button type="button" variant="destructive" onClick={handleClearProfile} className="w-full sm:w-auto" size="lg">
                    <Trash2 className="mr-2 h-5 w-5"/>
                    Clear
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
