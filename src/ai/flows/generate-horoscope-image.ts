'use server';

/**
 * @fileOverview Generates a shareable image for a user's daily horoscope.
 *
 * - generateHoroscopeImage - A function that creates the image.
 * - GenerateHoroscopeImageInput - The input type for the function.
 * - GenerateHoroscopeImageOutput - The return type for the function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

export const GenerateHoroscopeImageInputSchema = z.object({
  name: z.string().describe("The user's name."),
  zodiacSign: z.string().describe('The user\'s zodiac sign.'),
  horoscope: z.string().describe('The personalized daily horoscope text.'),
});
export type GenerateHoroscopeImageInput = z.infer<
  typeof GenerateHoroscopeImageInputSchema
>;

export const GenerateHoroscopeImageOutputSchema = z.object({
  imageUrl: z.string().describe('The data URI of the generated image.'),
});
export type GenerateHoroscopeImageOutput = z.infer<
  typeof GenerateHoroscopeImageOutputSchema
>;

export async function generateHoroscopeImage(
  input: GenerateHoroscopeImageInput
): Promise<GenerateHoroscopeImageOutput> {
  return generateHoroscopeImageFlow(input);
}

const generateHoroscopeImageFlow = ai.defineFlow(
  {
    name: 'generateHoroscopeImageFlow',
    inputSchema: GenerateHoroscopeImageInputSchema,
    outputSchema: GenerateHoroscopeImageOutputSchema,
  },
  async input => {
    const {name, zodiacSign, horoscope} = input;
    const prompt = `Create a visually stunning, shareable image for a daily horoscope.
- The image should have a celestial, cosmic, or astrological theme with deep blues, purples, and sparkling stars.
- Prominently feature the title "Astro Daily".
- Include the name: "${name}"
- Include the zodiac sign: "${zodiacSign}"
- Display the following horoscope text creatively within the image: "${horoscope}"
- The overall style should be elegant, modern, and inspiring.
- The image aspect ratio should be 1:1 (square).
`;

    const {media} = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: prompt,
      config: {
        aspectRatio: '1:1',
      }
    });

    if (!media.url) {
      throw new Error('Image generation failed.');
    }

    return {imageUrl: media.url};
  }
);
