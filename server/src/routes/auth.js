import { randomBytes } from 'node:crypto';
import { promisify } from 'node:util';
import { Router } from 'express';
import { rateLimit } from 'express-rate-limit';
import { SESSION_COOKIE, sessionCookieOptions } from '../session.js';
import { requireAuth } from '../middleware.js';
import { findOrLinkGoogleUser } from '../users.js';

const LOGIN_TIMEOUT_MS = 10 * 60 * 1000;
const sessionCall = (req, method) => promisify(req.session[method]).call(req.session);

export function authRoutes({ config, pool, google }) {
  const router = Router();
  const limiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 });
  const fail = (res, code) => res.redirect(`${config.clientUrl}/?authError=${code}`);

  router.get('/google', limiter, async (req, res) => {
    const state = randomBytes(32).toString('hex');
    const nonce = randomBytes(32).toString('hex');
    const { url, codeVerifier } = await google.createLogin({ state, nonce });

    req.session.oauth = { state, nonce, codeVerifier, startedAt: Date.now() };
    await sessionCall(req, 'save');
    res.redirect(url);
  });

  router.get('/google/callback', limiter, async (req, res) => {
    // Each login attempt can be used only once.
    const login = req.session.oauth;
    delete req.session.oauth;

    const { code, state } = req.query;
    const isValid =
      login && state === login.state && Date.now() - login.startedAt < LOGIN_TIMEOUT_MS;
    if (!isValid) return fail(res, 'login_expired');
    if (typeof code !== 'string') return fail(res, 'login_cancelled');

    let identity;
    try {
      identity = await google.getIdentity({ code, codeVerifier: login.codeVerifier });
    } catch (err) {
      // Log only the message: the full error can contain credentials.
      console.error('Google login failed:', err.message);
      return fail(res, 'login_failed');
    }
    if (identity.nonce !== login.nonce) return fail(res, 'login_failed');
    if (!identity.email || !identity.email_verified) return fail(res, 'email_not_verified');

    const userId = await findOrLinkGoogleUser(pool, identity);
    if (!userId) return fail(res, 'not_a_member');

    // A new session ID on login prevents session fixation.
    await sessionCall(req, 'regenerate');
    req.session.userId = userId;
    await sessionCall(req, 'save');
    res.redirect(config.clientUrl);
  });

  router.get('/me', requireAuth(pool), (req, res) => res.json({ user: req.user }));

  router.post('/logout', async (req, res) => {
    await sessionCall(req, 'destroy');
    res.clearCookie(SESSION_COOKIE, sessionCookieOptions(config));
    res.status(204).end();
  });

  return router;
}
