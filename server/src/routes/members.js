import { Router } from 'express';
import { requireAuth, requireRole } from '../middleware.js';
import { addMember } from '../users.js';

const isText = (value) => typeof value === 'string' && value.trim() !== '' && value.length <= 200;

// Example of protected routes. Copy this pattern for inventory, finance and so on.
export function memberRoutes({ pool }) {
  const router = Router();
  router.use(requireAuth(pool));

  router.get('/', async (req, res) => {
    const { rows } = await pool.query(
      'SELECT id, username, name, subsystem FROM users WHERE is_active ORDER BY name',
    );
    res.json({ members: rows });
  });

  router.post('/', requireRole('admin'), async (req, res) => {
    const { email, name, subsystem, role = 'member' } = req.body ?? {};
    const isValid =
      isText(email) &&
      /^[^\s@]+@[^\s@]+$/.test(email.trim()) &&
      isText(name) &&
      isText(role) &&
      (subsystem == null || isText(subsystem));
    if (!isValid) return res.status(400).json({ error: 'A valid email and name are required' });

    try {
      const member = await addMember(pool, {
        email, name, subsystem, role, assignedBy: req.user.id,
      });
      res.status(201).json({ member });
    } catch (err) {
      if (err.code === '23505') {
        return res.status(409).json({ error: 'That email or username is already in use' });
      }
      if (err.code === '23503') return res.status(400).json({ error: 'Unknown role' });
      throw err;
    }
  });

  return router;
}
