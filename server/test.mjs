import assert from 'node:assert';
import {handle, seal, open} from './worker.mjs';

const mem = new Map();
const DB = {prepare: sql => ({bind: (...a) => ({
  first: async () => mem.has(a[0]) ? {v: mem.get(a[0])} : null,
  run: async () => { sql.startsWith('DELETE') ? mem.delete(a[0]) : mem.set(a[0], a[1]); },
})})};
const env = {DB, APP_PASSWORD: 'pw-test', TOKEN_ENCRYPTION_KEY: Buffer.alloc(32, 7).toString('base64'),
  GOOGLE_CLIENT_ID: 'cid', GOOGLE_CLIENT_SECRET: 'csecret'};

// encryption round-trip, ciphertext != plaintext
const sealed = await seal(env, 'refresh-token-value');
assert(!sealed.includes('refresh-token-value'));
assert.equal(await open(env, sealed), 'refresh-token-value');

// health + auth gate
assert.equal((await handle(new Request('https://x/health'), env)).status, 200);
assert.equal((await handle(new Request('https://x/api/status'), env)).status, 401);
const login = await handle(new Request('https://x/api/login', {method: 'POST', body: JSON.stringify({password: 'pw-test'})}), env);
assert.equal(login.status, 200);
const cookie = login.headers.get('set-cookie').split(';')[0];
const H = {cookie, 'content-type': 'application/json'};
assert.equal((await handle(new Request('https://x/api/login', {method: 'POST', body: '{"password":"wrong"}'}), env)).status, 401);

// connect apple (stored encrypted) + google callback (mock token exchange)
let r = await handle(new Request('https://x/api/apple/connect', {method: 'POST', headers: H,
  body: JSON.stringify({user: 'lee@icloud.com', pass: 'app-specific', calendarUrl: 'https://caldav.icloud.com/123/calendars/home/'})}), env);
assert.equal(r.status, 200);
assert(![...mem.values()].join('').includes('app-specific'), 'apple password must be encrypted at rest');

const calls = [];
const mockFetch = async (url, opts = {}) => {
  calls.push([url, opts.method || 'GET']);
  if (url.includes('oauth2.googleapis.com/token'))
    return Response.json({access_token: 'at', refresh_token: 'rt-value'});
  if (url.includes('googleapis.com/calendar')) {
    if ((opts.method || 'GET') === 'GET') return Response.json({items: []});
    return Response.json({id: 'gev1'});
  }
  if (url.includes('caldav.icloud.com')) return new Response(null, {status: 201});
  throw new Error('unexpected ' + url);
};
r = await handle(new Request('https://x/api/google/callback?code=abc', {headers: H}), env, mockFetch);
assert.equal(r.status, 200);
assert(![...mem.values()].join('').includes('rt-value'), 'refresh token must be encrypted at rest');

// sync pushes to both providers
r = await handle(new Request('https://x/api/sync', {method: 'POST', headers: H,
  body: JSON.stringify({events: [{id: 'e1', title: 'Upper body', date: '2026-12-23', time: '18:30', duration: 60, type: 'workout'},
    {id: 'bad', title: 'x', date: 'nope', time: '99'}]})}), env, mockFetch);
const out = await r.json();
assert.equal(out.accepted, 1);
assert.equal(out.google.pushed, 1);
assert.equal(out.apple.pushed, 1);
assert(calls.some(([u, m]) => u.includes('lifeboard-e1.ics') && m === 'PUT'));

// status + disconnect
r = await handle(new Request('https://x/api/status', {headers: H}), env);
assert.deepEqual(await r.json(), {google: true, apple: true, googleConfigured: true});
await handle(new Request('https://x/api/disconnect', {method: 'POST', headers: H, body: '{"provider":"google"}'}), env);
r = await handle(new Request('https://x/api/status', {headers: H}), env);
assert.equal((await r.json()).google, false);

console.log('server tests: all passed');
