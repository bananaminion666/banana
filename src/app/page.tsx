import { ChatUI } from '@/components/chat-ui';

export default function Home() {
  return (
    <main className="flex h-screen flex-col items-center justify-center p-4 bg-background">
      <ChatUI />
    </main>
  );
}
