export async function findActiveUser(pool, id) {
  const { rows } = await pool.query(
    `SELECT u.id, u.username, u.name, u.email, u.subsystem, u.clearance_level,
            COALESCE(array_agg(ur.role_id) FILTER (WHERE ur.role_id IS NOT NULL), '{}') AS roles
       FROM users u
       LEFT JOIN user_roles ur ON ur.user_id = u.id
      WHERE u.id = $1 AND u.is_active
      GROUP BY u.id`,
    [id],
  );
  return rows[0] ?? null;
}

// Returns the user's ID, or null if they aren't an active, invited member.
export async function findOrLinkGoogleUser(pool, { sub, email }) {
  const known = await pool.query('SELECT id, is_active FROM users WHERE google_sub = $1', [sub]);
  if (known.rows[0]) return known.rows[0].is_active ? known.rows[0].id : null;

  // First login: link the Google account to the invitation with the same email.
  const linked = await pool.query(
    `UPDATE users SET google_sub = $1
      WHERE email = $2 AND google_sub IS NULL AND is_active
      RETURNING id`,
    [sub, email.toLowerCase()],
  );
  return linked.rows[0]?.id ?? null;
}

export async function addMember(pool, { email, name, role, subsystem = null, assignedBy = null }) {
  const normalizedEmail = email.trim().toLowerCase();
  // One statement, so a member is never created without their role.
  const { rows } = await pool.query(
    `WITH new_user AS (
       INSERT INTO users (username, name, email, subsystem)
       VALUES ($1, $2, $3, $4)
       RETURNING id, username, name, email, subsystem
     ), new_role AS (
       INSERT INTO user_roles (user_id, role_id, assigned_by)
       SELECT id, $5, $6 FROM new_user
     )
     SELECT * FROM new_user`,
    [normalizedEmail.split('@')[0], name.trim(), normalizedEmail, subsystem, role, assignedBy],
  );
  return { ...rows[0], roles: [role] };
}
