'use server';
/**
 * @fileOverview Provides interesting astrological facts to the user.
 *
 * - provideInterestingAstrologicalFacts - A function that provides interesting astrological facts.
 * - ProvideInterestingAstrologicalFactsInput - The input type for the provideInterestingAstrologicalFacts function.
 * - ProvideInterestingAstrologicalFactsOutput - The return type for the provideInterestingAstrologicalFacts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideInterestingAstrologicalFactsInputSchema = z.object({
  userProfile: z
    .string()
    .describe('The user profile including name, date of birth, time, and place of birth.'),
});
export type ProvideInterestingAstrologicalFactsInput = z.infer<
  typeof ProvideInterestingAstrologicalFactsInputSchema
>;

const ProvideInterestingAstrologicalFactsOutputSchema = z.object({
  astrologicalFact: z
    .string()
    .describe('An interesting astrological fact related to the user profile or general astrology.'),
});
export type ProvideInterestingAstrologicalFactsOutput = z.infer<
  typeof ProvideInterestingAstrologicalFactsOutputSchema
>;

export async function provideInterestingAstrologicalFacts(
  input: ProvideInterestingAstrologicalFactsInput
): Promise<ProvideInterestingAstrologicalFactsOutput> {
  return provideInterestingAstrologicalFactsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideInterestingAstrologicalFactsPrompt',
  input: {schema: ProvideInterestingAstrologicalFactsInputSchema},
  output: {schema: ProvideInterestingAstrologicalFactsOutputSchema},
  prompt: `You are an expert astrologer. Provide an interesting astrological fact related to the user profile or general astrology. User Profile: {{{userProfile}}}`,
});

const provideInterestingAstrologicalFactsFlow = ai.defineFlow(
  {
    name: 'provideInterestingAstrologicalFactsFlow',
    inputSchema: ProvideInterestingAstrologicalFactsInputSchema,
    outputSchema: ProvideInterestingAstrologicalFactsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
