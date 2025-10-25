'use server';

/**
 * @fileOverview A flow to provide up-to-date information about Indonesia.
 *
 * - getLatestIndonesiaInfo - A function that retrieves the latest information about Indonesia.
 * - LatestIndonesiaInfoInput - The input type for the getLatestIndonesiaInfo function.
 * - LatestIndonesiaInfoOutput - The return type for the getLatestIndonesiaInfo function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const LatestIndonesiaInfoInputSchema = z.object({
  query: z.string().describe('The user query about Indonesia.'),
});
export type LatestIndonesiaInfoInput = z.infer<typeof LatestIndonesiaInfoInputSchema>;

const LatestIndonesiaInfoOutputSchema = z.object({
  information: z.string().describe('The latest information about Indonesia based on the query.'),
});
export type LatestIndonesiaInfoOutput = z.infer<typeof LatestIndonesiaInfoOutputSchema>;

export async function getLatestIndonesiaInfo(input: LatestIndonesiaInfoInput): Promise<LatestIndonesiaInfoOutput> {
  return latestIndonesiaInfoFlow(input);
}

const latestIndonesiaInfoPrompt = ai.definePrompt({
  name: 'latestIndonesiaInfoPrompt',
  input: {schema: LatestIndonesiaInfoInputSchema},
  output: {schema: LatestIndonesiaInfoOutputSchema},
  prompt: `You are a helpful AI assistant that provides up-to-date information about Indonesia.
  Please respond to the following query with the latest information from reliable sources:
  {{query}}`,
});

const latestIndonesiaInfoFlow = ai.defineFlow(
  {
    name: 'latestIndonesiaInfoFlow',
    inputSchema: LatestIndonesiaInfoInputSchema,
    outputSchema: LatestIndonesiaInfoOutputSchema,
  },
  async input => {
    const {output} = await latestIndonesiaInfoPrompt(input);
    return output!;
  }
);
