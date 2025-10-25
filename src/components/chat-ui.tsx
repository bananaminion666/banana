'use client';

import React, { useRef, useEffect, useState, useOptimistic } from 'react';
import { useFormStatus } from 'react-dom';
import { Send, Loader2, User, Sparkles } from 'lucide-react';
import { sendMessage, type Message } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Logo } from '@/components/logo';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      size="icon"
      disabled={pending}
      className="bg-primary hover:bg-primary/90 shrink-0"
      aria-label="Kirim pesan"
    >
      {pending ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <Send className="h-5 w-5" />
      )}
    </Button>
  );
}

export function ChatUI() {
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: 1,
      role: 'assistant',
      content:
        'Halo! Saya Pak Purbaya, asisten AI Anda. Tanyakan apa saja tentang Indonesia dan saya akan membantu Anda.',
    },
  ]);
  const [isAiResponding, setIsAiResponding] = useState(false);
  const [optimisticMessages, addOptimisticMessage] = useOptimistic<
    Message[],
    Message
  >(messages, (currentMessages, newMessage) => [
    ...currentMessages,
    newMessage,
  ]);
  const formRef = useRef<HTMLFormElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTo({
        top: viewportRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [optimisticMessages, isAiResponding]);

  const formAction = async (formData: FormData) => {
    const query = formData.get('query') as string;
    if (!query.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: query,
    };
    
    addOptimisticMessage(userMessage);
    setIsAiResponding(true);
    formRef.current?.reset();

    const aiResponse = await sendMessage(query);
    setMessages(prev => [...prev, userMessage, aiResponse]);
    setIsAiResponding(false);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-3xl mx-auto bg-card shadow-2xl shadow-primary/20 rounded-xl border border-primary/20">
      <header className="flex items-center p-4 border-b border-primary/20">
        <Logo className="h-10 w-10 text-primary" />
        <div className="ml-4">
          <h1 className="text-xl font-bold font-headline text-foreground">
            Pak Purbaya AI
          </h1>
          <p className="text-sm text-muted-foreground flex items-center gap-1.5">
            <Sparkles className="h-3 w-3 text-primary" />
            <span>Asisten Informasi Indonesia</span>
          </p>
        </div>
      </header>

      <ScrollArea className="flex-1" viewportRef={viewportRef}>
        <div className="p-4 space-y-6">
          {optimisticMessages.map(message => (
            <div
              key={message.id}
              className={cn(
                'flex items-start gap-3 animate-in fade-in duration-300',
                message.role === 'user' && 'justify-end'
              )}
            >
              {message.role === 'assistant' && (
                <Avatar className="h-9 w-9 border-2 border-primary/40 shrink-0">
                  <AvatarFallback className="bg-primary/10">
                    <Logo className="h-6 w-6 text-primary" />
                  </AvatarFallback>
                </Avatar>
              )}
              <div
                className={cn(
                  'max-w-[75%] rounded-lg p-3 text-sm shadow-sm',
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary'
                )}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
              {message.role === 'user' && (
                <Avatar className="h-9 w-9 border shrink-0">
                  <AvatarFallback className="bg-muted">
                    <User className="h-5 w-5 text-muted-foreground" />
                  </AvatarFallback>
                </Avatar>
              )}
            </div>
          ))}
          {isAiResponding && (
            <div className="flex items-start gap-3 animate-in fade-in duration-300">
              <Avatar className="h-9 w-9 border-2 border-primary/40">
                <AvatarFallback className="bg-primary/10">
                  <Logo className="h-6 w-6 text-primary" />
                </AvatarFallback>
              </Avatar>
              <div className="max-w-[75%] rounded-lg p-3 text-sm shadow-sm bg-secondary flex items-center space-x-2">
                <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                <span className="text-muted-foreground italic text-xs">
                  Pak Purbaya sedang berpikir...
                </span>
              </div>
            </div>
          )}
        </div>
      </ScrollArea>

      <footer className="p-4 border-t border-primary/20">
        <form
          ref={formRef}
          action={formAction}
          className="flex items-center gap-2"
        >
          <Input
            name="query"
            placeholder="Tanyakan sesuatu tentang Indonesia..."
            className="flex-1"
            autoComplete="off"
          />
          <SubmitButton />
        </form>
        <p className="text-xs text-center text-muted-foreground mt-2">
          Pak Purbaya dapat membuat kesalahan. Pertimbangkan untuk memeriksa
          informasi penting.
        </p>
      </footer>
    </div>
  );
}
