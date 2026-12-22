'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { MessageCircle } from 'lucide-react';

const AIChat = dynamic(() => import('@/components/AIChat').then((mod) => mod.AIChat), {
  ssr: false,
  loading: () => (
    <button
      type="button"
      className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] z-40 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg sm:bottom-6 sm:right-6 sm:z-50 sm:h-14 sm:w-14"
      aria-label="Open Sleep Assistant"
      disabled
    >
      <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
    </button>
  ),
});

export function AIChatLoader() {
  const [ready, setReady] = useState(false);

  if (!ready) {
    return (
      <button
        type="button"
        onClick={() => setReady(true)}
        className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-[max(0.75rem,env(safe-area-inset-right))] z-40 flex h-11 w-11 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg sm:bottom-6 sm:right-6 sm:z-50 sm:h-14 sm:w-14 hover:bg-primary/90 transition-all hover:scale-105"
        aria-label="Open Sleep Assistant"
      >
        <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6" />
      </button>
    );
  }

  return <AIChat initialOpen />;
}
