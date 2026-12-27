import { findActiveUser } from './users.js';

// Loads the user on every request, so removals and role changes apply immediately.
export function requireAuth(pool) {
  return async (req, res, next) => {
    const user = req.session.userId && (await findActiveUser(pool, req.session.userId));
    if (!user) return res.status(401).json({ error: 'Not signed in' });
    req.user = user;
    next();
  };
}

// Use after requireAuth, for example: requireRole('admin', 'finance')
export function requireRole(...allowed) {
  return (req, res, next) => {
    if (!req.user.roles.some((role) => allowed.includes(role))) {
      return res.status(403).json({ error: 'You do not have permission to do this' });
    }
    next();
  };
}

// CSRF protection: only our own frontend may make requests that change data.
export function requireSameOrigin(clientUrl) {
  return (req, res, next) => {
    if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) return next();
    if (req.get('origin') !== clientUrl) {
      return res.status(403).json({ error: 'Invalid request origin' });
    }
    next();
  };
}
