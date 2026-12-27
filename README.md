<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

## Project layout

- `frontend/`: React app (Vite)
- `backend/`: Node API with Google login and Postgres, see [backend/README.md](backend/README.md)

## Run Locally

**Prerequisites:** Node.js 22+, and Postgres for the backend.

Frontend, at http://localhost:3000:

```bash
cd frontend
npm install
npm run dev
```

Backend, in a second terminal, after the one-time setup in [backend/README.md](backend/README.md):

```bash
cd backend
npm install
npm run dev
```
