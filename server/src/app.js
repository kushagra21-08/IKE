import express from 'express';
import helmet from 'helmet';
import { requireSameOrigin } from './middleware.js';
import { authRoutes } from './routes/auth.js';
import { memberRoutes } from './routes/members.js';
import { createSession } from './session.js';

export function createApp({ config, pool, google }) {
  const app = express();
  app.set('trust proxy', config.trustProxy);

  app.use(helmet());
  app.get('/api/health', (req, res) => res.json({ ok: true }));

  app.use('/api', (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });
  app.use(requireSameOrigin(config.clientUrl));
  app.use(express.json({ limit: '100kb' }));
  app.use(createSession({ config, pool }));

  app.use('/api/auth', authRoutes({ config, pool, google }));
  app.use('/api/members', memberRoutes({ pool }));

  app.use((req, res) => res.status(404).json({ error: 'Not found' }));

  app.use((err, req, res, next) => {
    if (res.headersSent) return next(err);
    const status = err.status ?? 500;
    if (status >= 500) console.error(err);
    res.status(status).json({ error: status < 500 ? 'Invalid request' : 'Something went wrong' });
  });

  return app;
}
