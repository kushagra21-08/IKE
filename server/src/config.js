const required = [
  'DATABASE_URL',
  'SESSION_SECRET',
  'CLIENT_URL',
  'GOOGLE_CLIENT_ID',
  'GOOGLE_CLIENT_SECRET',
  'GOOGLE_REDIRECT_URI',
];

// Refuse to start when misconfigured, rather than running with weaker security.
export function loadConfig(env = process.env) {
  const missing = required.filter((name) => !env[name]);
  if (missing.length) {
    throw new Error(`Missing environment variables: ${missing.join(', ')}`);
  }
  if (env.SESSION_SECRET.length < 32) {
    throw new Error('SESSION_SECRET must be at least 32 characters long');
  }

  return {
    isProduction: env.NODE_ENV === 'production',
    port: Number(env.PORT) || 4000,
    trustProxy: Number(env.TRUST_PROXY) || 0,
    clientUrl: new URL(env.CLIENT_URL).origin,
    sessionSecret: env.SESSION_SECRET,
    google: {
      clientId: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      redirectUri: env.GOOGLE_REDIRECT_URI,
    },
  };
}
