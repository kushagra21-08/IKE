-- Safe to run more than once.

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text NOT NULL UNIQUE,
  name text NOT NULL,
  email text NOT NULL UNIQUE CHECK (email = lower(email)),
  subsystem text,
  clearance_level integer NOT NULL DEFAULT 1,
  -- Google's permanent user ID. Empty until the member's first login.
  google_sub text UNIQUE,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS roles (
  id text PRIMARY KEY,
  label text NOT NULL,
  description text,
  sort_order integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  role_id text NOT NULL REFERENCES roles(id),
  assigned_at timestamptz NOT NULL DEFAULT now(),
  assigned_by uuid REFERENCES users(id) ON DELETE SET NULL,
  UNIQUE (user_id, role_id)
);

INSERT INTO roles (id, label, sort_order) VALUES
  ('admin', 'Admin', 1),
  ('finance', 'Finance Lead', 2),
  ('inventory', 'Inventory Lead', 3),
  ('member', 'Team Member', 4)
ON CONFLICT (id) DO NOTHING;

-- Login sessions, managed by connect-pg-simple.
CREATE TABLE IF NOT EXISTS session (
  sid varchar PRIMARY KEY,
  sess json NOT NULL,
  expire timestamp(6) NOT NULL
);
CREATE INDEX IF NOT EXISTS session_expire_idx ON session (expire);
