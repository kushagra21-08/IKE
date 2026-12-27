import connectPgSimple from 'connect-pg-simple';
import session from 'express-session';

export const SESSION_COOKIE = 'fsm.sid';
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000;

export const sessionCookieOptions = (config) => ({
  httpOnly: true,
  secure: config.isProduction,
  sameSite: 'lax',
  path: '/',
});

export function createSession({ config, pool }) {
  const PgStore = connectPgSimple(session);
  return session({
    name: SESSION_COOKIE,
    secret: config.sessionSecret,
    store: new PgStore({ pool, tableName: 'session' }),
    resave: false,
    saveUninitialized: false,
    cookie: { ...sessionCookieOptions(config), maxAge: SEVEN_DAYS_MS },
  });
}
