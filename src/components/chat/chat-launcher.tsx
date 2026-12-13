import { Suspense, lazy, useState } from 'react';
import { MessageSquare } from 'lucide-react';

// Lazy-loaded so the chat bundle and Turnstile script never load unless opened.
const ChatPanel = lazy(() => import('./chat-panel.tsx'));

function ChatLauncher() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open portfolio assistant"
          className="fixed bottom-4 right-4 z-40 inline-flex min-h-11 items-center gap-2 border border-line-strong bg-surface px-3.5 py-2.5 font-mono text-xs text-ink shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-colors hover:border-accent hover:text-accent sm:bottom-6 sm:right-6"
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 bg-accent" />
          <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Ask Laras</span>
        </button>
      )}

      {open && (
        <Suspense
          fallback={
            <div
              role="status"
              aria-live="polite"
              className="fixed bottom-4 right-4 z-60 border border-line-strong bg-surface px-4 py-3 font-mono text-xs text-mute shadow-[0_12px_32px_rgba(0,0,0,0.5)] sm:bottom-6 sm:right-6"
            >
              Loading assistant...
            </div>
          }
        >
          <ChatPanel onClose={() => setOpen(false)} />
        </Suspense>
      )}
    </>
  );
}

export default ChatLauncher;
