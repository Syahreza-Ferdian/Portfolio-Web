import { buildSystemPrompt } from './knowledge.ts';

export interface Env {
  GEMINI_API_KEY: string;
  TURNSTILE_SECRET_KEY?: string;
  SESSION_SECRET?: string;
  GEMINI_MODELS?: string;
  GEMINI_FALLBACK_MODELS?: string;
  MAX_INPUT_CHARS: string;
  MAX_HISTORY_MESSAGES: string;
  MAX_TOKENS: string;
  IP_HOURLY_LIMIT: string;
  GLOBAL_DAILY_LIMIT: string;
  ALLOWED_HOSTNAME?: string;
  ENVIRONMENT?: string;
  RATE_LIMIT_KV: KVNamespace;
}

interface ClientHistoryItem {
  role: 'user' | 'assistant';
  content: string;
}

interface ChatRequestBody {
  message?: unknown;
  history?: unknown;
  turnstileToken?: unknown;
}

const CONTACT_EMAIL = 'me@syahreza.my.id';
const GEMINI_API_URL =
  'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions';
const TURNSTILE_VERIFY_URL =
  'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const SESSION_COOKIE_NAME = 'portfolio_chat_session';
const SESSION_TTL_SECONDS = 1800; // 30 minutes
const encoder = new TextEncoder();

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary)
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

function fromBase64Url(str: string): Uint8Array | null {
  try {
    const padded = str.replace(/-/g, '+').replace(/_/g, '/');
    const pad =
      padded.length % 4 === 0 ? '' : '='.repeat(4 - (padded.length % 4));
    const binary = atob(padded + pad);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  } catch {
    return null;
  }
}

async function importHmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  );
}

async function hashIp(ip: string, secret: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    'SHA-256',
    encoder.encode(`${ip}:${secret}`)
  );
  return toBase64Url(new Uint8Array(digest).slice(0, 16));
}

async function createSessionToken(ip: string, secret: string): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const ipHash = await hashIp(ip, secret);
  const payload = `${exp}.${ipHash}`;
  const key = await importHmacKey(secret);
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(payload));
  return `${payload}.${toBase64Url(new Uint8Array(sig))}`;
}

function parseCookie(header: string | null, name: string): string | null {
  if (!header) return null;
  for (const part of header.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    if (part.slice(0, idx).trim() === name) {
      return part.slice(idx + 1).trim();
    }
  }
  return null;
}

async function verifySessionCookie(
  cookieHeader: string | null,
  ip: string,
  secret: string
): Promise<boolean> {
  const token = parseCookie(cookieHeader, SESSION_COOKIE_NAME);
  if (!token) return false;

  const parts = token.split('.');
  if (parts.length !== 3) return false;

  const [expStr, ipHash, sigStr] = parts;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || exp <= Math.floor(Date.now() / 1000)) {
    return false;
  }

  const sigBytes = fromBase64Url(sigStr);
  if (!sigBytes) return false;

  const payload = `${expStr}.${ipHash}`;
  const key = await importHmacKey(secret);
  const validSig = await crypto.subtle.verify(
    'HMAC',
    key,
    sigBytes,
    encoder.encode(payload)
  );
  if (!validSig) return false;

  const expectedIpHash = await hashIp(ip, secret);
  return ipHash === expectedIpHash;
}

function jsonResponse(
  body: Record<string, unknown>,
  status = 200,
  extraHeaders: Record<string, string> = {}
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...extraHeaders,
    },
  });
}

function getClientIp(request: Request): string {
  return (
    request.headers.get('CF-Connecting-IP') ??
    request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ??
    'unknown'
  );
}

async function verifyTurnstile(
  token: string,
  secret: string,
  ip: string,
  expectedHostname?: string
): Promise<boolean> {
  const form = new URLSearchParams();
  form.set('secret', secret);
  form.set('response', token);
  if (ip !== 'unknown') {
    form.set('remoteip', ip);
  }

  const res = await fetch(TURNSTILE_VERIFY_URL, {
    method: 'POST',
    body: form,
  });

  if (!res.ok) return false;
  const data = (await res.json()) as {
    success?: boolean;
    hostname?: string;
    action?: string;
  };
  if (!data.success) return false;
  if (expectedHostname && data.hostname !== expectedHostname) return false;
  if (data.action && data.action !== 'portfolio-chat') return false;
  return true;
}

async function checkAndIncrementLimits(
  kv: KVNamespace,
  ip: string,
  ipHourlyLimit: number,
  globalDailyLimit: number
): Promise<{ allowed: boolean; reason?: string; requestIndex?: number }> {
  const now = new Date();
  // Google AI Studio daily quotas reset at midnight Pacific Time.
  const dayKey = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Los_Angeles',
  }).format(now); // YYYY-MM-DD (America/Los_Angeles)
  const hourKey = now.toISOString().slice(0, 13); // YYYY-MM-DDTHH (UTC)

  const globalKvKey = `limit:global:${dayKey}`;
  const ipKvKey = `limit:ip:${ip}:${hourKey}`;

  const [globalRaw, ipRaw] = await Promise.all([
    kv.get(globalKvKey),
    kv.get(ipKvKey),
  ]);

  const globalCount = Number(globalRaw ?? '0');
  if (globalCount >= globalDailyLimit) {
    return {
      allowed: false,
      reason: `Daily chat capacity is full. Please reach out directly at ${CONTACT_EMAIL}.`,
    };
  }

  const ipCount = Number(ipRaw ?? '0');
  if (ipCount >= ipHourlyLimit) {
    return {
      allowed: false,
      reason: `Hourly limit reached for your connection. Please contact ${CONTACT_EMAIL} or try again later.`,
    };
  }

  await Promise.all([
    kv.put(globalKvKey, String(globalCount + 1), { expirationTtl: 86400 }),
    kv.put(ipKvKey, String(ipCount + 1), { expirationTtl: 3600 }),
  ]);

  return { allowed: true, requestIndex: globalCount };
}

function parseModelList(raw?: string): string[] {
  if (!raw) return [];
  return raw
    .split(',')
    .map((m) => m.trim())
    .filter(Boolean);
}

function buildModelOrder(
  primary: string[],
  fallback: string[],
  requestIndex: number
): string[] {
  const ordered: string[] = [];
  if (primary.length > 0) {
    const start = Math.abs(requestIndex) % primary.length;
    for (let i = 0; i < primary.length; i++) {
      ordered.push(primary[(start + i) % primary.length]);
    }
  }
  for (const model of fallback) {
    if (!ordered.includes(model)) {
      ordered.push(model);
    }
  }
  return ordered;
}

function sanitizeHistory(
  rawHistory: unknown,
  maxMessages: number,
  maxChars: number
): ClientHistoryItem[] {
  if (!Array.isArray(rawHistory)) return [];

  const sanitized: ClientHistoryItem[] = [];
  for (const item of rawHistory.slice(-maxMessages)) {
    if (!item || typeof item !== 'object') continue;
    const record = item as Record<string, unknown>;
    const role = record.role;
    const content = record.content;

    // Never allow client-supplied "system" or arbitrary roles.
    if (role !== 'user' && role !== 'assistant') continue;
    if (typeof content !== 'string') continue;

    const trimmed = content.trim();
    if (!trimmed) continue;

    sanitized.push({
      role,
      content: trimmed.slice(0, maxChars * 3),
    });
  }

  return sanitized;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname !== '/api/chat') {
      return jsonResponse({ error: 'Not found.' }, 404);
    }

    if (request.method !== 'POST') {
      return jsonResponse({ error: 'Method not allowed.' }, 405, {
        Allow: 'POST',
      });
    }

    if (!env.GEMINI_API_KEY) {
      return jsonResponse(
        {
          error: `Chat service is not configured yet. Please email ${CONTACT_EMAIL}.`,
        },
        503
      );
    }

    let body: ChatRequestBody;
    try {
      body = (await request.json()) as ChatRequestBody;
    } catch {
      return jsonResponse({ error: 'Invalid JSON request body.' }, 400);
    }

    const maxInputChars = Number(env.MAX_INPUT_CHARS);
    const maxHistory = Number(env.MAX_HISTORY_MESSAGES);
    const maxTokens = Number(env.MAX_TOKENS);
    const ipHourlyLimit = Number(env.IP_HOURLY_LIMIT);
    const globalDailyLimit = Number(env.GLOBAL_DAILY_LIMIT);

    if (typeof body.message !== 'string') {
      return jsonResponse({ error: 'Message must be a text string.' }, 400);
    }

    const message = body.message.trim();
    if (!message) {
      return jsonResponse({ error: 'Message cannot be empty.' }, 400);
    }
    if (message.length > maxInputChars) {
      return jsonResponse(
        {
          error: `Message exceeds ${maxInputChars} characters.`,
        },
        400
      );
    }

    const clientIp = getClientIp(request);
    let issueSessionCookie = false;

    // Verify either an IP-bound HMAC session cookie or a fresh Turnstile token.
    if (env.TURNSTILE_SECRET_KEY) {
      const sessionSecret = env.SESSION_SECRET;
      if (!sessionSecret) {
        return jsonResponse(
          {
            error: `Session signing is not configured. Please email ${CONTACT_EMAIL}.`,
          },
          503
        );
      }

      const hasValidSession = await verifySessionCookie(
        request.headers.get('Cookie'),
        clientIp,
        sessionSecret
      );

      if (!hasValidSession) {
        if (typeof body.turnstileToken !== 'string' || !body.turnstileToken) {
          return jsonResponse(
            {
              error: 'Please complete the verification check before sending.',
              requireVerification: true,
            },
            403
          );
        }

        const verified = await verifyTurnstile(
          body.turnstileToken,
          env.TURNSTILE_SECRET_KEY,
          clientIp,
          env.ENVIRONMENT === 'development' ? undefined : env.ALLOWED_HOSTNAME
        );
        if (!verified) {
          return jsonResponse(
            {
              error:
                'Verification expired or invalid. Please refresh the check and try again.',
              requireVerification: true,
            },
            403
          );
        }

        issueSessionCookie = true;
      }
    } else if (env.ENVIRONMENT !== 'development') {
      return jsonResponse(
        {
          error: `Verification is not configured. Please email ${CONTACT_EMAIL}.`,
        },
        503
      );
    }

    // Enforce per-IP hourly and global daily quotas inside the Worker.
    let requestIndex = Math.floor(Date.now() / 1000);
    if (env.RATE_LIMIT_KV) {
      const limitCheck = await checkAndIncrementLimits(
        env.RATE_LIMIT_KV,
        clientIp,
        ipHourlyLimit,
        globalDailyLimit
      );
      if (!limitCheck.allowed) {
        return jsonResponse(
          {
            error:
              limitCheck.reason ??
              `Chat is currently full. Please contact ${CONTACT_EMAIL}.`,
          },
          429
        );
      }
      if (typeof limitCheck.requestIndex === 'number') {
        requestIndex = limitCheck.requestIndex;
      }
    }

    const primaryModels = parseModelList(env.GEMINI_MODELS);
    const fallbackModels = parseModelList(env.GEMINI_FALLBACK_MODELS);
    const modelsToTry = buildModelOrder(
      primaryModels,
      fallbackModels,
      requestIndex
    );

    if (modelsToTry.length === 0) {
      return jsonResponse(
        {
          error: `No AI models are configured. Please email ${CONTACT_EMAIL}.`,
        },
        503
      );
    }

    const history = sanitizeHistory(body.history, maxHistory, maxInputChars);

    const messages = [
      { role: 'system' as const, content: buildSystemPrompt() },
      ...history,
      { role: 'user' as const, content: message },
    ];

    let geminiResponse: Response | null = null;
    let lastStatus = 502;

    for (const model of modelsToTry) {
      const res = await fetch(GEMINI_API_URL, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.GEMINI_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model,
          messages,
          max_tokens: maxTokens,
          temperature: 0.4,
          stream: true,
        }),
      });

      if (res.ok && res.body) {
        geminiResponse = res;
        break;
      }

      lastStatus = res.status;
      // Retry next model only on rate limit, overload, or retired model ID.
      if (res.status === 429 || res.status === 503 || res.status === 404) {
        continue;
      }
      break;
    }

    if (!geminiResponse || !geminiResponse.body) {
      if (lastStatus === 429) {
        return jsonResponse(
          {
            error: `Chat is currently busy. Please try again in a moment or email ${CONTACT_EMAIL}.`,
          },
          429
        );
      }
      return jsonResponse(
        {
          error: `Unable to reach the assistant right now. Please contact ${CONTACT_EMAIL}.`,
        },
        502
      );
    }

    const responseHeaders: Record<string, string> = {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    };

    if (issueSessionCookie) {
      const sessionSecret = env.SESSION_SECRET;

      if (!sessionSecret) {
        return jsonResponse(
          {
            error: `Session signing is not configured. Please email ${CONTACT_EMAIL}.`,
          },
          503
        );
      }

      const sessionToken = await createSessionToken(clientIp, sessionSecret);
      const secureAttr = url.protocol === 'https:' ? '; Secure' : '';
      responseHeaders['Set-Cookie'] =
        `${SESSION_COOKIE_NAME}=${sessionToken}; HttpOnly; SameSite=Lax; Path=/api/chat; Max-Age=${SESSION_TTL_SECONDS}${secureAttr}`;
    }

    return new Response(geminiResponse.body, {
      status: 200,
      headers: responseHeaders,
    });
  },
};
