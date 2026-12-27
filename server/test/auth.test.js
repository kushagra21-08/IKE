// Needs an empty throwaway database: TEST_DATABASE_URL=postgres://... npm test
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { after, before, test } from 'node:test';
import { createApp } from '../src/app.js';
import { loadConfig } from '../src/config.js';
import { createPool } from '../src/db.js';
import { addMember } from '../src/users.js';

const url = process.env.TEST_DATABASE_URL;
const CLIENT_URL = 'http://localhost:3000';

test('config refuses to load when values are missing', () => {
  assert.throws(() => loadConfig({}), /Missing environment variables/);
});

test('auth', { skip: !url && 'TEST_DATABASE_URL is not set' }, async (t) => {
  let pool, server, base;
  let identity; // What the fake Google returns next.
  let nonce;

  before(async () => {
    pool = createPool(url);
    await pool.query(await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8'));
    const { rows } = await pool.query('SELECT count(*)::int AS n FROM users');
    assert.equal(rows[0].n, 0, 'TEST_DATABASE_URL must point to an empty database');
    await addMember(pool, { email: 'admin@example.com', name: 'Admin', role: 'admin' });
    await addMember(pool, { email: 'member@example.com', name: 'Member', role: 'member' });

    const config = loadConfig({
      DATABASE_URL: url,
      SESSION_SECRET: 'x'.repeat(32),
      CLIENT_URL,
      GOOGLE_CLIENT_ID: 'id',
      GOOGLE_CLIENT_SECRET: 'secret',
      GOOGLE_REDIRECT_URI: 'http://localhost/callback',
    });
    const google = {
      async createLogin(login) {
        nonce = login.nonce;
        return { url: `https://google.test/?state=${login.state}`, codeVerifier: 'v' };
      },
      getIdentity: async () => ({ nonce, email_verified: true, ...identity }),
    };
    await new Promise((resolve) => {
      server = createApp({ config, pool, google }).listen(0, resolve);
    });
    base = `http://localhost:${server.address().port}/api`;
  });

  after(async () => {
    server?.close();
    await pool?.end();
  });

  const cookieOf = (res) => res.headers.get('set-cookie')?.split(';')[0];
  const get = (path, cookie = '') =>
    fetch(base + path, { headers: { cookie }, redirect: 'manual' });
  const post = (path, cookie, body, origin = CLIENT_URL) =>
    fetch(base + path, {
      method: 'POST',
      headers: { cookie, origin, 'content-type': 'application/json' },
      body: JSON.stringify(body),
    });

  async function login(as) {
    identity = as;
    const start = await get('/auth/google');
    const startCookie = cookieOf(start);
    const state = new URL(start.headers.get('location')).searchParams.get('state');
    const end = await get(`/auth/google/callback?code=c&state=${state}`, startCookie);
    return { startCookie, state, cookie: cookieOf(end), location: end.headers.get('location') };
  }

  await t.test('signed-out requests are rejected', async () => {
    assert.equal((await get('/auth/me')).status, 401);
    assert.equal((await get('/members')).status, 401);
  });

  await t.test('a member can sign in, gets a new session ID, and has no admin access', async () => {
    const { cookie, startCookie, state } = await login({ sub: 'm', email: 'Member@example.com' });
    assert.notEqual(cookie, startCookie);
    const { user } = await (await get('/auth/me', cookie)).json();
    assert.deepEqual(user.roles, ['member']);
    assert.equal((await post('/members', cookie, { email: 'a@b.c', name: 'A' })).status, 403);

    const replay = await get(`/auth/google/callback?code=c&state=${state}`, startCookie);
    assert.match(replay.headers.get('location'), /login_expired/);
  });

  await t.test('outsiders, unverified emails and mismatched logins are rejected', async () => {
    const outsider = await login({ sub: 'o', email: 'outsider@example.com' });
    assert.match(outsider.location, /not_a_member/);
    const hijack = await login({ sub: 'other', email: 'member@example.com' });
    assert.match(hijack.location, /not_a_member/);
    const unverified = await login({ sub: 'a', email: 'admin@example.com', email_verified: false });
    assert.match(unverified.location, /email_not_verified/);
    const badNonce = await login({ sub: 'a', email: 'admin@example.com', nonce: 'wrong' });
    assert.match(badNonce.location, /login_failed/);

    const start = await get('/auth/google');
    const badState = await get('/auth/google/callback?code=c&state=wrong', cookieOf(start));
    assert.match(badState.headers.get('location'), /login_expired/);
  });

  await t.test('an admin can add members, but not from another origin', async () => {
    const { cookie } = await login({ sub: 'a', email: 'admin@example.com' });
    const body = { email: 'new@example.com', name: 'New' };
    assert.equal((await post('/members', cookie, body, 'https://evil.test')).status, 403);
    assert.equal((await post('/members', cookie, body)).status, 201);
    assert.equal((await post('/members', cookie, body)).status, 409);
    const badRole = { email: 'x@example.com', name: 'X', role: 'nope' };
    assert.equal((await post('/members', cookie, badRole)).status, 400);
    assert.equal((await post('/members', cookie, {})).status, 400);
  });

  await t.test('logout and deactivation end access immediately', async () => {
    const admin = await login({ sub: 'a', email: 'admin@example.com' });
    assert.equal((await post('/auth/logout', admin.cookie)).status, 204);
    assert.equal((await get('/auth/me', admin.cookie)).status, 401);

    const member = await login({ sub: 'm', email: 'member@example.com' });
    await pool.query(`UPDATE users SET is_active = false WHERE google_sub = 'm'`);
    assert.equal((await get('/auth/me', member.cookie)).status, 401);
    const again = await login({ sub: 'm', email: 'member@example.com' });
    assert.match(again.location, /not_a_member/);
  });
});
