import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Send,
} from 'lucide-react';
import SectionHead from '../section-head.tsx';
import { SITE, SOCIALS } from '../../site.ts';

const COOLDOWN_SECONDS = 180;
const STORAGE_KEY = 'contact_cooldown_until';

const FIELD =
  'w-full border border-line-strong bg-bg px-3.5 py-3 text-sm text-ink placeholder:text-dim outline-none transition-colors focus:border-accent';

interface ContactStatus {
  type: 'success' | 'error';
  message: string;
}

interface ContactFormElements extends HTMLFormControlsCollection {
  name: HTMLInputElement;
  email: HTMLInputElement;
  message: HTMLTextAreaElement;
  website: HTMLInputElement;
}

interface ContactFormElement extends HTMLFormElement {
  readonly elements: ContactFormElements;
}

function readRemaining(): number {
  try {
    const until = parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10);
    if (Number.isNaN(until)) return 0;
    return Math.max(0, Math.ceil((until - Date.now()) / 1000));
  } catch {
    return 0;
  }
}

function Contact() {
  const [sending, setSending] = useState(false);
  const [remaining, setRemaining] = useState(0);
  const [status, setStatus] = useState<ContactStatus | null>(null);
  const [copied, setCopied] = useState(false);

  // Restore cooldown after a reload (client only, keeps SSR output stable)
  useEffect(() => {
    setRemaining(readRemaining());
  }, []);

  useEffect(() => {
    if (remaining <= 0) return;
    const id = setInterval(() => setRemaining(readRemaining()), 1000);
    return () => clearInterval(id);
  }, [remaining]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const onSubmit = async (e: FormEvent<ContactFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (sending || remaining > 0) return;

    // Honeypot: bots fill hidden fields, people don't
    if (form.elements.website.value) {
      form.reset();
      return;
    }

    setSending(true);
    setStatus(null);

    try {
      const serviceId = import.meta.env.VITE_APP_EMAIL_JS_SERVICE_ID ?? '';
      const templateId = import.meta.env.VITE_APP_EMAIL_JS_TEMPLATE_ID ?? '';
      const publicKey = import.meta.env.VITE_APP_EMAIL_JS_PUBLIC_KEY ?? '';

      const { default: emailjs } = await import('@emailjs/browser');
      await emailjs.send(
        serviceId,
        templateId,
        {
          to_name: SITE.name,
          from_name: form.elements.name.value,
          reply_to: form.elements.email.value,
          message: form.elements.message.value,
        },
        { publicKey }
      );

      try {
        localStorage.setItem(
          STORAGE_KEY,
          String(Date.now() + COOLDOWN_SECONDS * 1000)
        );
      } catch {
        /* storage unavailable: cooldown simply won't survive a reload */
      }
      setRemaining(COOLDOWN_SECONDS);
      setStatus({
        type: 'success',
        message: 'Message sent. Thanks for reaching out!',
      });
      form.reset();
    } catch {
      setStatus({
        type: 'error',
        message: `Couldn't send the message. Please try again later or email ${SITE.email} directly.`,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line py-24 sm:py-32"
    >
      <div className="container-x">
        <SectionHead
          index="04"
          label="contact"
          title={
            <span id="contact-title">Let&apos;s build something reliable.</span>
          }
        >
          Open to software engineering roles, backend architecture questions and
          freelance collaboration. Email is fastest, or use the form.
        </SectionHead>

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div data-reveal className="lg:col-span-5">
            <p className="label">Email</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${SITE.email}`}
                className="link-underline font-mono text-lg text-ink transition-colors hover:text-accent sm:text-xl"
              >
                {SITE.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 border border-line-strong px-2 py-1 font-mono text-[11px] text-mute transition-colors hover:border-accent hover:text-accent"
              >
                {copied ? (
                  <>
                    <Check className="h-3 w-3 text-ok" aria-hidden="true" />{' '}
                    copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" /> copy
                  </>
                )}
              </button>
            </div>

            <dl className="mt-10 border-t border-line">
              <div className="grid grid-cols-[6rem_1fr] gap-4 border-b border-line py-3.5">
                <dt className="label pt-0.5">Location</dt>
                <dd className="text-sm text-ink">{SITE.location}</dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-4 border-b border-line py-3.5">
                <dt className="label pt-0.5">Timezone</dt>
                <dd className="text-sm text-ink">{SITE.timezone}</dd>
              </div>
              <div className="grid grid-cols-[6rem_1fr] gap-4 border-b border-line py-3.5">
                <dt className="label pt-0.5">Response</dt>
                <dd className="text-sm text-ink">Usually within 24 hours</dd>
              </div>
            </dl>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[13px]">
              {SOCIALS.slice(0, 3).map((s) => (
                <li key={s.name}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    className="link-underline text-mute transition-colors hover:text-accent"
                  >
                    {s.name} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form
            data-reveal
            style={{ '--d': '120ms' }}
            onSubmit={onSubmit}
            className="space-y-5 border border-line bg-surface/60 p-5 sm:p-7 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="label mb-2 block">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Ada Lovelace"
                  className={FIELD}
                />
              </div>
              <div>
                <label htmlFor="email" className="label mb-2 block">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  className={FIELD}
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="label mb-2 block">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                placeholder="What are you working on?"
                className={`${FIELD} resize-y`}
              />
            </div>

            {/* honeypot */}
            <div
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 overflow-hidden"
            >
              <label htmlFor="website">Website</label>
              <input
                id="website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            {status && (
              <div
                role="status"
                className={`flex items-start gap-2.5 border px-4 py-3 text-sm ${
                  status.type === 'success'
                    ? 'border-ok/40 bg-ok/10 text-ok'
                    : 'border-rose-400/40 bg-rose-400/10 text-rose-300'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={sending || remaining > 0}
                className="btn btn-primary"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {sending ? 'Sending…' : 'Send message'}
              </button>
              {remaining > 0 && (
                <p className="inline-flex items-center gap-1.5 font-mono text-xs text-mute">
                  <Clock
                    className="h-3.5 w-3.5 text-accent"
                    aria-hidden="true"
                  />
                  retry in {remaining}s
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
