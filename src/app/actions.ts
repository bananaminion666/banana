'use server';

import { chatInIndonesian } from '@/ai/flows/chat-in-indonesian';

export type Message = {
  id: number;
  role: 'user' | 'assistant';
  content: string;
};

export async function sendMessage(query: string): Promise<Message> {
  try {
    const result = await chatInIndonesian({ query });
    if (!result || !result.response) {
      throw new Error('AI did not return a response.');
    }
    return { id: Date.now(), role: 'assistant', content: result.response };
  } catch (error) {
    console.error(error);
    return {
      id: Date.now(),
      role: 'assistant',
      content: 'An unexpected error occurred. Please try again.',
    };
  }
}
