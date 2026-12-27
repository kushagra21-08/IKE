# Backend

Express API with Google login, Postgres sessions and role checks. Needs Node 22+ and Postgres.

## Setup

1. In Google Cloud Console, create an OAuth client of type **Web application** with this redirect
   URI: `http://localhost:4000/api/auth/google/callback`
2. In this folder, run `npm install` and `createdb formula_student`.
3. Copy `.env.example` to `.env` and fill it in.
4. Run `npm run db:setup`.
5. Add yourself: `npm run member:add -- you@example.com "Your Name" admin`
6. Run `npm run dev`, then open http://localhost:4000/api/auth/google

## Routes

| Route | Access |
|---|---|
| `GET /api/health` | Public |
| `GET /api/auth/google` | Public, starts login |
| `GET /api/auth/google/callback` | Google redirects here |
| `GET /api/auth/me` | Signed in |
| `POST /api/auth/logout` | Public |
| `GET /api/members` | Signed in |
| `POST /api/members` | Admin |

Failed logins return to the frontend with `?authError=<code>`.

## Tests

Use an empty throwaway database, never your real one:
`TEST_DATABASE_URL=postgres://localhost:5432/fsm_test npm test`
