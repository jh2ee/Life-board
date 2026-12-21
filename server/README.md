# Life-board sync server — free tier

Google Calendar + Apple Calendar (CalDAV) account sync for Life-board.
Runs on **Cloudflare Workers free plan** (100,000 requests/day) with
**D1 free plan** storage and a free cron trigger. No paid plan, no card.

## Security model
- Single operator. Every `/api/*` route except login requires a signed,
  HttpOnly session cookie (30 days) issued after `APP_PASSWORD` check.
- Google refresh tokens and the Apple app-specific password are stored in D1
  **AES-GCM encrypted** with `TOKEN_ENCRYPTION_KEY` (a Worker secret).
  Plaintext credentials are never stored or logged.
- Secrets live only in `wrangler secret` / local `.dev.vars` (git-ignored).

## Deploy (free, ~5 minutes, lee's Cloudflare account)
```bash
cd server
npx wrangler login                      # lee approves in browser
npx wrangler d1 create life-board       # paste database_id into wrangler.toml
npx wrangler d1 execute life-board --remote --file=schema.sql
npx wrangler secret put APP_PASSWORD
openssl rand -base64 32 | npx wrangler secret put TOKEN_ENCRYPTION_KEY
npx wrangler deploy                     # -> https://life-board-sync.<sub>.workers.dev
```
Then in Life-board Plan: paste the workers.dev URL + server password →
**Connect server** → **Sync now**.

## Connect accounts (lee approval step)
- **Google**: create an OAuth client (Web) in Google Cloud Console, add
  redirect URI `https://life-board-sync.<sub>.workers.dev/api/google/callback`,
  then `wrangler secret put GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`,
  redeploy, and open `/api/google/connect` once (after login) to grant access.
- **Apple**: create an app-specific password at appleid.apple.com, find the
  CalDAV calendar URL, then `POST /api/apple/connect`
  `{user, pass, calendarUrl}` with the session cookie.

## API
- `GET /health` · `POST /api/login {password}` · `GET /api/status`
- `GET /api/google/connect` → OAuth · `GET /api/google/callback`
- `POST /api/apple/connect` · `POST /api/disconnect {provider}`
- `POST /api/sync {events:[{id,title,date,time,duration,type}]}` — pushes to
  every connected calendar (Google upsert by stored event id, CalDAV PUT by
  UID), returns per-provider results.

## Tests
```bash
node server/test.mjs   # mocked Google/CalDAV + in-memory D1
```
