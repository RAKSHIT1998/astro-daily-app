
'use server';

import { generateDailyHoroscope, GenerateDailyHoroscopeInput } from '@/ai/flows/generate-daily-horoscope';
import { z } from 'zod';

const formSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  dateOfBirth: z.string().min(1, 'Date of birth is required.'),
  timeOfBirth: z.string().regex(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, 'Invalid time format (HH:MM).'),
  placeOfBirth: z.string().min(2, 'Place of birth is required.'),
});

export type HoroscopeResult = {
  name: string;
  dateOfBirth: string;
  horoscope: string;
  astrologicalFact: string;
  luckyColor: string;
  luckyNumber: number;
  thingsToAvoid: string[];
};

type ActionResult = {
  success: boolean;
  data?: HoroscopeResult;
  error?: string;
};

export async function getHoroscopeAction(input: GenerateDailyHoroscopeInput): Promise<ActionResult> {

  const validatedFields = formSchema.safeParse(input);

  if (!validatedFields.success) {
    return {
      success: false,
      error: 'Invalid data provided. Please check your entries.',
    };
  }
  
  try {
    const result = await generateDailyHoroscope(validatedFields.data);
    
    if (!result || !result.horoscope) {
      throw new Error('Failed to generate horoscope.');
    }

    const responseData: HoroscopeResult = {
      name: input.name,
      dateOfBirth: input.dateOfBirth,
      horoscope: result.horoscope,
      astrologicalFact: result.astrologicalFact,
      luckyColor: result.luckyColor,
      luckyNumber: result.luckyNumber,
      thingsToAvoid: result.thingsToAvoid,
    };

    return { success: true, data: responseData };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'An unexpected error occurred while consulting the stars. Please try again.' };
  }
}
