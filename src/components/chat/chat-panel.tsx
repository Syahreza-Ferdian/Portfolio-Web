import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type KeyboardEvent,
} from 'react';
import { ArrowUp, Mail, RotateCcw, X } from 'lucide-react';
import { useDialogFocus } from '../../hooks.ts';
import { SITE } from '../../site.ts';
import MarkdownText from './markdown-text.tsx';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface ChatPanelProps {
  onClose: () => void;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'dark' | 'light' | 'auto';
          size?: 'normal' | 'compact' | 'flexible';
          action?: string;
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

const MAX_INPUT_CHARS = 500;
const MAX_HISTORY_TO_SEND = 8;
const TURNSTILE_SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY as
  | string
  | undefined;

const PROMPT_POOL = [
  'Summarize his backend & real-time experience',
  'How do Kartu Stok, SPK Production, and BSTBJ connect?',
  'Is he open to relocating for work?',
  'What is his experience with Golang and Laravel?',
  'How does Real-time Storage Monitoring use MQTT and Redis?',
  'Tell me about his education and WebAssembly thesis',
  'What databases and DevOps tools has he used?',
  'What public projects has he built on GitHub?',
  'How can I discuss salary or schedule an interview?',
  'Where can I find his GitHub and LinkedIn?',
] as const;

function pickSuggestedPrompts(count = 3): string[] {
  const pool = [...PROMPT_POOL];
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

let turnstileScriptPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve();
  if (window.turnstile) return Promise.resolve();
  if (turnstileScriptPromise) return turnstileScriptPromise;

  turnstileScriptPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      'script[data-turnstile-script="true"]'
    );
    if (existing) {
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener(
        'error',
        () => {
          turnstileScriptPromise = null;
          existing.remove();
          reject(new Error('Failed to load verification script.'));
        },
        { once: true }
      );
      return;
    }

    const script = document.createElement('script');
    script.src =
      'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.dataset.turnstileScript = 'true';
    script.onload = () => resolve();
    script.onerror = () => {
      turnstileScriptPromise = null;
      script.remove();
      reject(new Error('Failed to load verification script.'));
    };
    document.head.appendChild(script);
  });

  return turnstileScriptPromise;
}

function ChatPanel({ onClose }: ChatPanelProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [suggestedPrompts, setSuggestedPrompts] = useState<string[]>(() =>
    pickSuggestedPrompts(3)
  );
  const [input, setInput] = useState('');
  const [streaming, setStreaming] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [turnstileReady, setTurnstileReady] = useState(!TURNSTILE_SITE_KEY);
  const [sessionVerified, setSessionVerified] = useState(!TURNSTILE_SITE_KEY);

  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const turnstileBoxRef = useRef<HTMLDivElement>(null);
  const turnstileWidgetIdRef = useRef<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const wasStreamingRef = useRef(false);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;
  const shouldAutoScrollRef = useRef(true);

  useDialogFocus(dialogRef, inputRef, onClose);

  // Mount Cloudflare Turnstile only when configured and session is not yet verified.
  useEffect(() => {
    if (!TURNSTILE_SITE_KEY || sessionVerified) return;
    let cancelled = false;

    loadTurnstileScript()
      .then(() => {
        if (cancelled || !turnstileBoxRef.current || !window.turnstile) return;
        setTurnstileReady(true);
        turnstileWidgetIdRef.current = window.turnstile.render(
          turnstileBoxRef.current,
          {
            sitekey: TURNSTILE_SITE_KEY,
            theme: 'dark',
            size: 'flexible',
            action: 'portfolio-chat',
            callback: (token) => setTurnstileToken(token),
            'expired-callback': () => setTurnstileToken(null),
            'error-callback': () => setTurnstileToken(null),
          }
        );
      })
      .catch(() => {
        if (!cancelled) {
          setError(
            `Verification failed to load. You can reach Syahreza directly at ${SITE.email}.`
          );
        }
      });

    return () => {
      cancelled = true;
      if (turnstileWidgetIdRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetIdRef.current);
        turnstileWidgetIdRef.current = null;
      }
    };
  }, [sessionVerified]);

  // Abort in-flight stream on unmount.
  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  // Scroll to bottom when messages update, unless the user scrolled up to read.
  useEffect(() => {
    const el = listRef.current;
    if (el && shouldAutoScrollRef.current) {
      el.scrollTop = el.scrollHeight;
    }
  }, [messages, streaming]);

  const handleListScroll = () => {
    const el = listRef.current;
    if (!el) return;
    shouldAutoScrollRef.current =
      el.scrollHeight - el.scrollTop - el.clientHeight < 40;
  };

  // Announce streaming start and final completed reply without token-by-token chatter.
  useEffect(() => {
    if (streaming && !wasStreamingRef.current) {
      setLiveAnnouncement('Laras is replying.');
    } else if (!streaming && wasStreamingRef.current) {
      const lastAssistant = [...messages]
        .reverse()
        .find((m) => m.role === 'assistant' && m.content.trim().length > 0);
      if (lastAssistant) {
        setLiveAnnouncement(`Laras: ${lastAssistant.content}`);
      }
    }
    wasStreamingRef.current = streaming;
  }, [messages, streaming]);

  const resetTurnstile = useCallback(() => {
    if (
      TURNSTILE_SITE_KEY &&
      turnstileWidgetIdRef.current &&
      window.turnstile
    ) {
      setTurnstileToken(null);
      window.turnstile.reset(turnstileWidgetIdRef.current);
    }
  }, []);

  const sendMessage = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || streaming) return;

      if (text.length > MAX_INPUT_CHARS) {
        setError(`Message must be ${MAX_INPUT_CHARS} characters or fewer.`);
        return;
      }

      if (TURNSTILE_SITE_KEY && !sessionVerified && !turnstileToken) {
        setError('Please complete the verification check below first.');
        return;
      }

      setError(null);

      const userMsg: ChatMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        content: text,
      };
      const assistantId = `a-${Date.now()}`;
      const historyPayload = messagesRef.current
        .slice(-MAX_HISTORY_TO_SEND)
        .map(({ role, content }) => ({ role, content }));

      shouldAutoScrollRef.current = true;
      setMessages((prev) => [
        ...prev,
        userMsg,
        { id: assistantId, role: 'assistant', content: '' },
      ]);
      setInput('');
      setStreaming(true);

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await fetch('/api/chat', {
          method: 'POST',
          credentials: 'same-origin',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: text,
            history: historyPayload,
            turnstileToken: turnstileToken ?? undefined,
          }),
          signal: controller.signal,
        });

        if (!res.ok) {
          let errText = `Unable to reach the assistant right now. Please email ${SITE.email}.`;
          let requireVerification = res.status === 403;
          try {
            const payload = (await res.json()) as {
              error?: string;
              requireVerification?: boolean;
            };
            if (payload.error) errText = payload.error;
            if (payload.requireVerification) requireVerification = true;
          } catch {
            // Keep fallback error text.
          }
          if (requireVerification) {
            setSessionVerified(false);
          }
          resetTurnstile();
          setMessages((prev) => prev.filter((m) => m.id !== assistantId));
          setError(errText);
          setStreaming(false);
          return;
        }

        if (TURNSTILE_SITE_KEY) {
          setSessionVerified(true);
          setTurnstileToken(null);
        }

        if (!res.body) {
          throw new Error('Empty response stream.');
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = '';

        while (true) {
          const { value, done } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() ?? '';

          for (const line of lines) {
            const trimmed = line.trim();
            if (!trimmed.startsWith('data:')) continue;
            const data = trimmed.slice(5).trim();
            if (!data || data === '[DONE]') continue;

            try {
              const parsed = JSON.parse(data) as {
                choices?: Array<{ delta?: { content?: string } }>;
              };
              const delta = parsed.choices?.[0]?.delta?.content;
              if (delta) {
                setMessages((prev) =>
                  prev.map((m) =>
                    m.id === assistantId
                      ? { ...m, content: m.content + delta }
                      : m
                  )
                );
              }
            } catch {
              // Ignore malformed partial SSE frames.
            }
          }
        }
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setMessages((prev) =>
            prev.filter((m) => m.id !== assistantId || m.content.length > 0)
          );
          setError(
            `Connection interrupted. You can contact Syahreza directly at ${SITE.email}.`
          );
        }
      } finally {
        abortRef.current = null;
        setStreaming(false);
      }
    },
    [resetTurnstile, sessionVerified, streaming, turnstileToken]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const handleClear = () => {
    abortRef.current?.abort();
    setMessages([]);
    setSuggestedPrompts(pickSuggestedPrompts(3));
    setError(null);
    setLiveAnnouncement('');
    setStreaming(false);
    inputRef.current?.focus();
  };

  const needsVerification =
    Boolean(TURNSTILE_SITE_KEY) && !sessionVerified && !turnstileToken;

  const canSend =
    input.trim().length > 0 &&
    input.trim().length <= MAX_INPUT_CHARS &&
    !streaming &&
    !needsVerification;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="chat-panel-title"
      onClick={onClose}
      className="fixed inset-0 z-60 bg-black/65 backdrop-blur-[2px]"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="enter fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] right-[max(0.75rem,env(safe-area-inset-right))] top-[max(4rem,env(safe-area-inset-top))] flex flex-col border border-line-strong bg-surface sm:left-auto sm:top-auto sm:bottom-[max(1.25rem,env(safe-area-inset-bottom))] sm:right-[max(1.25rem,env(safe-area-inset-right))] sm:h-[min(600px,calc(100dvh-5rem-env(safe-area-inset-bottom)))] sm:w-[min(420px,calc(100vw-2.5rem-env(safe-area-inset-right)))]"
      >
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {liveAnnouncement}
        </div>
        {/* Header */}
        <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 bg-accent" />
              <h2
                id="chat-panel-title"
                className="text-sm font-medium text-ink"
              >
                Laras
              </h2>
              <span className="font-mono text-[11px] text-dim">
                · Portfolio Q&amp;A
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={handleClear}
                aria-label="Clear conversation"
                title="Clear conversation"
                className="grid h-11 w-11 place-items-center rounded-[2px] border border-line text-mute transition-colors hover:border-line-strong hover:text-ink sm:pointer-fine:h-8 sm:pointer-fine:w-8"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close assistant"
              className="grid h-11 w-11 place-items-center rounded-[2px] border border-line-strong text-mute transition-colors hover:border-accent hover:text-ink sm:pointer-fine:h-8 sm:pointer-fine:w-8"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Message stream */}
        <div
          ref={listRef}
          onScroll={handleListScroll}
          role="log"
          aria-live="off"
          aria-busy={streaming}
          aria-label="Chat messages"
          className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
        >
          {messages.length === 0 ? (
            <div className="space-y-5">
              <div className="border border-line bg-raised p-3.5 text-sm leading-relaxed text-mute">
                <p className="text-ink">
                  Hi, I&apos;m Laras — Syahreza&apos;s portfolio assistant.
                </p>
                <p className="mt-1.5">
                  Ask me about his production systems, backend architecture, or
                  experience, and I&apos;ll give you a concise, grounded answer.
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[11px] text-dim">
                  Suggested questions
                </p>
                <div className="flex flex-col gap-2">
                  {suggestedPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      disabled={streaming || needsVerification}
                      onClick={() => void sendMessage(prompt)}
                      className="min-h-11 rounded-[2px] border border-line bg-bg px-3 py-2 text-left text-xs text-mute transition-colors hover:border-accent hover:text-ink disabled:cursor-not-allowed disabled:opacity-50 sm:pointer-fine:min-h-9"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <span className="mb-1 font-mono text-[11px] text-dim">
                  {msg.role === 'user' ? 'You' : 'Laras'}
                </span>
                <div
                  className={`min-w-0 max-w-[90%] wrap-anywhere px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'whitespace-pre-wrap border border-line-strong bg-raised text-ink'
                      : 'border border-line bg-bg text-ink'
                  }`}
                >
                  {msg.content ? (
                    msg.role === 'assistant' ? (
                      <MarkdownText content={msg.content} />
                    ) : (
                      msg.content
                    )
                  ) : (
                    <span className="font-mono text-xs text-dim">
                      Thinking...
                    </span>
                  )}
                </div>
              </div>
            ))
          )}

          {error && (
            <div
              role="alert"
              className="border border-accent/50 bg-accent-soft px-3.5 py-2.5 text-xs leading-relaxed text-ink"
            >
              {error}
            </div>
          )}
        </div>

        {/* Composer + Turnstile + Disclosures */}
        <form
          onSubmit={handleSubmit}
          className="border-t border-line bg-surface px-4 py-3"
        >
          {TURNSTILE_SITE_KEY && !sessionVerified && (
            <div className="mb-2.5">
              <div ref={turnstileBoxRef} className="min-h-8" />
              {!turnstileReady && (
                <p className="font-mono text-[11px] text-dim">
                  Loading verification...
                </p>
              )}
            </div>
          )}

          <div className="flex items-end gap-2">
            <div className="relative flex-1">
              <label htmlFor="chat-input" className="sr-only">
                Ask a question about Syahreza&apos;s work
              </label>
              <textarea
                ref={inputRef}
                id="chat-input"
                rows={2}
                value={input}
                maxLength={MAX_INPUT_CHARS}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask about projects, stack, or experience..."
                disabled={streaming}
                className="w-full resize-none border border-line-strong bg-bg px-3 py-2 text-sm text-ink placeholder:text-dim focus:border-accent disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              disabled={!canSend}
              aria-label="Send message"
              className="btn btn-primary h-11 w-11 shrink-0 justify-center p-0!"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] text-dim">
            <span>
              AI-generated, may be inaccurate · Processed via Google Gemini AI
            </span>
            <div className="flex items-center gap-3 font-mono">
              {input.length > 350 && (
                <span
                  className={
                    input.length >= MAX_INPUT_CHARS ? 'text-accent' : 'text-dim'
                  }
                >
                  {input.length}/{MAX_INPUT_CHARS}
                </span>
              )}
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-1 text-mute transition-colors hover:text-accent"
              >
                <Mail className="h-3 w-3" aria-hidden="true" />
                <span>{SITE.email}</span>
              </a>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ChatPanel;
