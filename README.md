<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/93dae1f1-499e-42b0-873f-b7773c338c3c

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
