import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';
import {
  Send,
  Mail,
  MapPin,
  Copy,
  Check,
  CheckCircle2,
  AlertCircle,
  Clock,
} from 'lucide-react';

function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [timer, setTimer] = useState(() => {
    const saved = localStorage.getItem('timer');
    const parsed = saved ? parseInt(saved, 10) : 0;
    return Number.isNaN(parsed) || parsed < 0 ? 0 : parsed;
  });
  const [status, setStatus] = useState(null); // { type: 'success' | 'error', message: string }
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const publicKey = import.meta.env.VITE_APP_EMAIL_JS_PUBLIC_KEY;
    if (publicKey) {
      emailjs.init(publicKey);
    }
  }, []);

  useEffect(() => {
    if (timer <= 0) {
      localStorage.removeItem('timer');
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => {
        const next = prev - 1;
        if (next <= 0) {
          localStorage.removeItem('timer');
          return 0;
        }
        localStorage.setItem('timer', String(next));
        return next;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timer]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('me@syahreza.my.id');
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting || timer > 0) {
      setStatus({
        type: 'error',
        message:
          'Please wait for the cooldown timer before sending another message.',
      });
      return;
    }

    const TIMER_LIMIT = 180;
    setIsSubmitting(true);
    setStatus(null);

    const serviceId = import.meta.env.VITE_APP_EMAIL_JS_SERVICE_ID;
    const templateId = import.meta.env.VITE_APP_EMAIL_JS_TEMPLATE_ID;

    try {
      await emailjs.send(serviceId, templateId, {
        to_name: 'Syahreza Fisti Ferdian',
        from_name: e.target.name.value,
        reply_to: e.target.email.value,
        message: e.target.message.value,
      });

      setTimer(TIMER_LIMIT);
      localStorage.setItem('timer', String(TIMER_LIMIT));
      setStatus({
        type: 'success',
        message: 'Message sent successfully. Thank you for reaching out!',
      });
      e.target.reset();
    } catch {
      setStatus({
        type: 'error',
        message:
          'Failed to send message. Please try again later or email me directly at me@syahreza.my.id.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl border-t border-zinc-800/70 px-6 py-20"
    >
      {/* Section Header */}
      <div className="mb-12 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          04 / Contact
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Let&apos;s Work Together
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
          Open to discussing software engineering opportunities, backend
          architecture, or freelance collaborations. Send a message or reach out
          directly via email.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Contact Info Card */}
        <div className="flex flex-col justify-between rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6 sm:p-8 lg:col-span-5">
          <div>
            <h3 className="text-xl font-semibold text-white">Direct Contact</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Prefer direct email? You can reach me anytime and I&apos;ll get
              back to you as soon as possible.
            </p>

            <div className="mt-8 space-y-5">
              <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Email Address
                </p>
                <div className="mt-1.5 flex items-center justify-between gap-2">
                  <a
                    href="mailto:me@syahreza.my.id"
                    className="inline-flex items-center gap-2 text-sm font-medium text-zinc-100 transition-colors hover:text-sky-400"
                  >
                    <Mail className="h-4 w-4 text-sky-400" />
                    me@syahreza.my.id
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded-lg border border-zinc-800 bg-zinc-900 px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white"
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3 w-3 text-emerald-400" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-zinc-800 bg-zinc-950/70 p-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                  Location
                </p>
                <p className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-zinc-200">
                  <MapPin className="h-4 w-4 text-sky-400" />
                  Malang City, East Java, Indonesia
                </p>
              </div>
            </div>
          </div>

          <p className="mt-8 border-t border-zinc-800/80 pt-5 font-mono text-xs text-zinc-500">
            Response time: typically within 24 hours.
          </p>
        </div>

        {/* EmailJS Form Card */}
        <div className="rounded-2xl border border-zinc-800/80 bg-zinc-900/50 p-6 sm:p-8 lg:col-span-7">
          <h3 className="mb-6 text-xl font-semibold text-white">
            Send a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-zinc-400"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="Your Name"
                  required
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950/80 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-sky-500"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block font-mono text-xs uppercase tracking-wider text-zinc-400"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  className="w-full rounded-xl border border-zinc-800 bg-zinc-950/80 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-sky-500"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block font-mono text-xs uppercase tracking-wider text-zinc-400"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Tell me about your project or opportunity..."
                rows="5"
                required
                className="w-full resize-y rounded-xl border border-zinc-800 bg-zinc-950/80 px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 outline-none transition-colors focus:border-sky-500"
              />
            </div>

            {status && (
              <div
                className={`flex items-start gap-2.5 rounded-xl border px-4 py-3 text-sm ${
                  status.type === 'success'
                    ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    : 'border-rose-500/30 bg-rose-500/10 text-rose-300'
                }`}
                role="status"
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4">
              <button
                type="submit"
                disabled={isSubmitting || timer > 0}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-all hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Send className="h-4 w-4" />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>

              {timer > 0 && (
                <p className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                  <Clock className="h-3.5 w-3.5 text-sky-400" />
                  Cooldown: {timer}s remaining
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
