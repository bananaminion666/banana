'use server';

/**
 * @fileOverview A chatbot that can respond to user queries in Indonesian.
 *
 * - chatInIndonesian - A function that handles the chat process.
 * - ChatInIndonesianInput - The input type for the chatInIndonesian function.
 * - ChatInIndonesianOutput - The return type for the chatInIndonesian function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatInIndonesianInputSchema = z.object({
  query: z.string().describe('The user query in Indonesian.'),
});
export type ChatInIndonesianInput = z.infer<typeof ChatInIndonesianInputSchema>;

const ChatInIndonesianOutputSchema = z.object({
  response: z.string().describe('The response from the chatbot in Indonesian.'),
});
export type ChatInIndonesianOutput = z.infer<typeof ChatInIndonesianOutputSchema>;

export async function chatInIndonesian(input: ChatInIndonesianInput): Promise<ChatInIndonesianOutput> {
  return chatInIndonesianFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatInIndonesianPrompt',
  input: {schema: ChatInIndonesianInputSchema},
  output: {schema: ChatInIndonesianOutputSchema},
  prompt: `Anda adalah asisten AI bernama Pak Purbaya yang membantu memberikan informasi terkini tentang Indonesia. Jawab pertanyaan berikut dalam bahasa Indonesia: {{{query}}}`,
});

const chatInIndonesianFlow = ai.defineFlow(
  {
    name: 'chatInIndonesianFlow',
    inputSchema: ChatInIndonesianInputSchema,
    outputSchema: ChatInIndonesianOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
