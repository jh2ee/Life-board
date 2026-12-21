// Life-board sync server — Cloudflare Workers (free tier) + D1 (free tier).
// Single-operator. Secrets come from `wrangler secret put`, never from the repo:
//   APP_PASSWORD, TOKEN_ENCRYPTION_KEY (base64 32 bytes),
//   GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET (optional until lee connects Google)
// Apple uses an app-specific password the operator submits once; it is stored
// AES-GCM-encrypted in D1, like Google refresh tokens. Plaintext never stored.
const enc = new TextEncoder(), dec = new TextDecoder();
const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const json = (o, status = 200) => new Response(JSON.stringify(o), {status, headers: {'content-type': 'application/json', 'cache-control': 'no-store'}});

async function key(env) {
  return crypto.subtle.importKey('raw', unb64(env.TOKEN_ENCRYPTION_KEY), 'AES-GCM', false, ['encrypt', 'decrypt']);
}
export async function seal(env, plain) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ct = await crypto.subtle.encrypt({name: 'AES-GCM', iv}, await key(env), enc.encode(plain));
  return b64(iv) + '.' + b64(ct);
}
export async function open(env, sealed) {
  const [iv, ct] = sealed.split('.');
  return dec.decode(await crypto.subtle.decrypt({name: 'AES-GCM', iv: unb64(iv)}, await key(env), unb64(ct)));
}
async function hmac(env, msg) {
  const k = await crypto.subtle.importKey('raw', unb64(env.TOKEN_ENCRYPTION_KEY), {name: 'HMAC', hash: 'SHA-256'}, false, ['sign']);
  return b64(await crypto.subtle.sign('HMAC', k, enc.encode(msg)));
}
const safeEq = (a, b) => a.length === b.length && [...a].reduce((n, c, i) => n | (c.charCodeAt(0) ^ b.charCodeAt(i)), 0) === 0;

async function session(env, req) {
  const cookie = (req.headers.get('cookie') || '').match(/lb_session=([^;]+)/)?.[1];
  if (!cookie) return false;
  const [exp, sig] = cookie.split('.');
  return Number(exp) > Date.now() && safeEq(sig || '', await hmac(env, 'session:' + exp));
}
async function login(env, req) {
  const {password} = await req.json().catch(() => ({}));
  if (!env.APP_PASSWORD || !safeEq(String(password || ''), env.APP_PASSWORD)) return json({error: 'unauthorized'}, 401);
  const exp = Date.now() + 30 * 864e5;
  const value = exp + '.' + await hmac(env, 'session:' + exp);
  return new Response(JSON.stringify({ok: true}), {headers: {'content-type': 'application/json',
    'set-cookie': `lb_session=${value}; HttpOnly; Secure; SameSite=Lax; Path=/; Max-Age=${30 * 86400}`}});
}

const store = {
  async get(env, k) { const r = await env.DB.prepare('SELECT v FROM kv WHERE k=?').bind(k).first(); return r?.v ?? null; },
  async put(env, k, v) { await env.DB.prepare('INSERT INTO kv(k,v) VALUES(?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v').bind(k, v).run(); },
  async del(env, k) { await env.DB.prepare('DELETE FROM kv WHERE k=?').bind(k).run(); },
};

/* ---- Google Calendar (OAuth 2.0 authorization code, offline refresh) ---- */
const G_SCOPE = 'https://www.googleapis.com/auth/calendar.events';
async function googleAccess(env, fetchFn) {
  const sealed = await store.get(env, 'google.refresh');
  if (!sealed) return null;
  const body = new URLSearchParams({client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET,
    refresh_token: await open(env, sealed), grant_type: 'refresh_token'});
  const r = await fetchFn('https://oauth2.googleapis.com/token', {method: 'POST', body});
  if (!r.ok) throw new Error('google token refresh failed: ' + r.status);
  return (await r.json()).access_token;
}
const gEvent = e => ({summary: e.title, description: 'Life-board · ' + (e.type || 'plan'),
  start: {dateTime: `${e.date}T${e.time}:00`, timeZone: e.tz || 'Asia/Seoul'},
  end: {dateTime: new Date(new Date(`${e.date}T${e.time}:00`).getTime() + (e.duration || 60) * 6e4).toISOString().slice(0, 19), timeZone: e.tz || 'Asia/Seoul'},
  extendedProperties: {private: {lifeboardId: String(e.id)}}});
async function googleSync(env, events, fetchFn) {
  const token = await googleAccess(env, fetchFn);
  if (!token) return {skipped: 'google not connected'};
  const H = {authorization: 'Bearer ' + token, 'content-type': 'application/json'};
  const base = 'https://www.googleapis.com/calendar/v3/calendars/primary/events';
  const map = JSON.parse(await store.get(env, 'google.map') || '{}');
  let pushed = 0;
  for (const e of events) {
    const r = map[e.id]
      ? await fetchFn(`${base}/${map[e.id]}`, {method: 'PUT', headers: H, body: JSON.stringify(gEvent(e))})
      : await fetchFn(base, {method: 'POST', headers: H, body: JSON.stringify(gEvent(e))});
    if (!r.ok) throw new Error('google event write failed: ' + r.status);
    map[e.id] = (await r.json()).id; pushed++;
  }
  await store.put(env, 'google.map', JSON.stringify(map));
  const list = await fetchFn(`${base}?privateExtendedProperty=lifeboardId%3D*&maxResults=250`, {headers: H});
  const remote = list.ok ? ((await list.json()).items || []).map(i => ({
    id: i.extendedProperties?.private?.lifeboardId, title: i.summary,
    date: (i.start?.dateTime || '').slice(0, 10), time: (i.start?.dateTime || '').slice(11, 16)})) : [];
  return {pushed, remote};
}

/* ---- Apple Calendar via CalDAV (app-specific password, encrypted) ---- */
const icsOf = e => ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Life-board//Sync//EN', 'BEGIN:VEVENT',
  'UID:lifeboard-' + e.id + '@life-board', 'DTSTAMP:' + new Date().toISOString().replace(/[-:]/g, '').slice(0, 15) + 'Z',
  'DTSTART:' + e.date.replace(/-/g, '') + 'T' + e.time.replace(':', '') + '00',
  'DURATION:PT' + (e.duration || 60) + 'M', 'SUMMARY:' + String(e.title).replace(/[;,\n]/g, ' '),
  'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
async function appleSync(env, events, fetchFn) {
  const sealed = await store.get(env, 'apple.cred');
  if (!sealed) return {skipped: 'apple not connected'};
  const {user, pass, calendarUrl} = JSON.parse(await open(env, sealed));
  const H = {authorization: 'Basic ' + btoa(user + ':' + pass), 'content-type': 'text/calendar; charset=utf-8'};
  let pushed = 0;
  for (const e of events) {
    const r = await fetchFn(calendarUrl.replace(/\/?$/, '/') + 'lifeboard-' + e.id + '.ics',
      {method: 'PUT', headers: H, body: icsOf(e)});
    if (!r.ok && r.status !== 201 && r.status !== 204) throw new Error('caldav write failed: ' + r.status);
    pushed++;
  }
  return {pushed};
}

export async function handle(req, env, fetchFn = fetch) {
  const url = new URL(req.url);
  if (url.pathname === '/health') return json({ok: true, service: 'life-board-sync'});
  if (url.pathname === '/api/login' && req.method === 'POST') return login(env, req);
  if (!(await session(env, req))) return json({error: 'unauthorized'}, 401);

  if (url.pathname === '/api/status') return json({
    google: !!(await store.get(env, 'google.refresh')),
    apple: !!(await store.get(env, 'apple.cred')),
    googleConfigured: !!(env.GOOGLE_CLIENT_ID && env.GOOGLE_CLIENT_SECRET)});

  if (url.pathname === '/api/google/connect') {
    if (!env.GOOGLE_CLIENT_ID) return json({error: 'GOOGLE_CLIENT_ID secret not set'}, 501);
    const state = await hmac(env, 'oauth:' + Math.floor(Date.now() / 6e5));
    const q = new URLSearchParams({client_id: env.GOOGLE_CLIENT_ID, redirect_uri: url.origin + '/api/google/callback',
      response_type: 'code', scope: G_SCOPE, access_type: 'offline', prompt: 'consent', state});
    return Response.redirect('https://accounts.google.com/o/oauth2/v2/auth?' + q, 302);
  }
  if (url.pathname === '/api/google/callback') {
    const code = url.searchParams.get('code');
    if (!code) return json({error: 'missing code'}, 400);
    const body = new URLSearchParams({client_id: env.GOOGLE_CLIENT_ID, client_secret: env.GOOGLE_CLIENT_SECRET,
      code, grant_type: 'authorization_code', redirect_uri: url.origin + '/api/google/callback'});
    const r = await fetchFn('https://oauth2.googleapis.com/token', {method: 'POST', body});
    if (!r.ok) return json({error: 'token exchange failed'}, 502);
    const tok = await r.json();
    if (!tok.refresh_token) return json({error: 'no refresh token; revoke prior access and retry'}, 502);
    await store.put(env, 'google.refresh', await seal(env, tok.refresh_token));
    return json({ok: true, connected: 'google'});
  }
  if (url.pathname === '/api/apple/connect' && req.method === 'POST') {
    const {user, pass, calendarUrl} = await req.json().catch(() => ({}));
    if (!user || !pass || !/^https:\/\//.test(calendarUrl || '')) return json({error: 'user, app-specific password, https calendarUrl required'}, 400);
    await store.put(env, 'apple.cred', await seal(env, JSON.stringify({user, pass, calendarUrl})));
    return json({ok: true, connected: 'apple'});
  }
  if (url.pathname === '/api/disconnect' && req.method === 'POST') {
    const {provider} = await req.json().catch(() => ({}));
    if (provider === 'google') { await store.del(env, 'google.refresh'); await store.del(env, 'google.map'); }
    if (provider === 'apple') await store.del(env, 'apple.cred');
    return json({ok: true});
  }
  if (url.pathname === '/api/sync' && req.method === 'POST') {
    const {events} = await req.json().catch(() => ({}));
    if (!Array.isArray(events)) return json({error: 'events[] required'}, 400);
    const clean = events.filter(e => e && e.id && e.title && /^\d{4}-\d{2}-\d{2}$/.test(e.date || '') && /^\d{2}:\d{2}$/.test(e.time || ''));
    const out = {};
    for (const [name, fn] of [['google', googleSync], ['apple', appleSync]]) {
      try { out[name] = await fn(env, clean, fetchFn); } catch (err) { out[name] = {error: String(err.message || err)}; }
    }
    await store.put(env, 'sync.last', new Date().toISOString());
    return json({ok: true, accepted: clean.length, ...out});
  }
  return json({error: 'not found'}, 404);
}
export default {fetch: (req, env) => handle(req, env),
  async scheduled(_event, env) { await store.put(env, 'sync.cron', new Date().toISOString()); }};
