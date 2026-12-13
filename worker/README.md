# Portfolio Chat Worker

Cloudflare Worker proxy for `/api/chat` using Google Gemini API (OpenAI-compatible endpoint), Cloudflare Turnstile, and KV-backed rate limits.

## 1. Prerequisites

1. Create a KV namespace for per-IP hourly and global daily limits:
   ```bash
   cd worker
   npx wrangler kv namespace create RATE_LIMIT_KV
   ```
   Copy the returned `id` into `worker/wrangler.toml`.

2. Verify active model IDs in [Google AI Studio Models](https://ai.google.dev/gemini-api/docs/models) and update `GEMINI_MODELS` (primary round-robin pool) and `GEMINI_FALLBACK_MODELS` (automatic failover on `429`/`503`/`404`) in `worker/wrangler.toml` if needed. Use a dedicated Google Cloud project for this site so personal AI Studio experiments do not consume the chatbot's quota.

3. Set secrets:
   ```bash
   npx wrangler secret put GEMINI_API_KEY
   npx wrangler secret put TURNSTILE_SECRET_KEY
   npx wrangler secret put SESSION_SECRET
   ```
   (`SESSION_SECRET` can be any random 32+ character string used to sign IP-bound `HttpOnly` chat session cookies.)

## 2. Local Development

Create `worker/.dev.vars` (gitignored) for local dev:
```ini
ENVIRONMENT=development
GEMINI_API_KEY=AIza...
# Optional locally; omit to bypass Turnstile in development, or use Cloudflare's dummy secret:
# TURNSTILE_SECRET_KEY=1x0000000000000000000000000000000AA
```

Run the Worker locally alongside Vite:
```bash
cd worker
npm install
npm run dev
```
Vite proxies `/api/*` to `http://localhost:8787`.

## 3. How Traffic, Quotas & Sessions Work

- **Model routing:** Primary models in `GEMINI_MODELS` (`gemini-3.5-flash-lite,gemini-3.1-flash-lite`) are rotated 50/50 using the KV daily request counter, with automatic failover to `GEMINI_FALLBACK_MODELS` on `429`, `503`, or `404`.
- **Quotas:** KV enforces `IP_HOURLY_LIMIT` (`15`/hour per IP) and `GLOBAL_DAILY_LIMIT` (`750`/day, reset at midnight `America/Los_Angeles` to match Google AI Studio).
- **Turnstile & sessions:** Visitors verify Turnstile once per session; the Worker then issues an IP-bound HMAC-SHA256 `HttpOnly` cookie (`portfolio_chat_session`, 30-minute TTL) for follow-up messages.

## 4. Deploy & Cloudflare Dashboard Setup

1. Ensure the `routes` block in `worker/wrangler.toml` is enabled for `syahreza.my.id/api/chat`.
2. Deploy:
   ```bash
   npx wrangler deploy
   ```
3. In Cloudflare Dashboard -> **Security -> WAF -> Rate limiting rules**, add the free-plan coarse 10-second burst rule on URI Path `/api/chat` as an outer layer on top of the Worker's KV hourly/daily limits.
4. Set `VITE_TURNSTILE_SITE_KEY` in the GitHub `Production-VM` environment (used by `.github/workflows/deploy.yml` during `npm run build`).
