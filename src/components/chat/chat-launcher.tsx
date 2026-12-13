import { Suspense, lazy, useState } from 'react';
import { MessageSquare } from 'lucide-react';

// Lazy-loaded so the chat bundle and Turnstile script never load unless opened.
const ChatPanel = lazy(() => import('./chat-panel.tsx'));

const LAUNCHER_POS =
  'fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:right-[max(1.5rem,env(safe-area-inset-right))]';

function ChatLauncher() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        hidden={open}
        aria-expanded={open}
        onClick={() => setOpen(true)}
        aria-label="Open portfolio assistant"
        className={`${LAUNCHER_POS} z-40 inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-line-strong bg-surface px-3.5 py-2.5 font-mono text-xs text-ink transition-colors hover:border-accent hover:text-accent`}
      >
        <span aria-hidden="true" className="h-1.5 w-1.5 bg-accent" />
        <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Ask Laras</span>
      </button>

      {open && (
        <Suspense
          fallback={
            <div
              role="status"
              aria-live="polite"
              className={`${LAUNCHER_POS} z-60 border border-line-strong bg-surface px-4 py-3 font-mono text-xs text-mute`}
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
