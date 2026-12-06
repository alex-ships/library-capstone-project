# Deployment Guide

This project is deployed in two parts: the backend on Render and the frontend on Vercel. Both connect to the same Neon PostgreSQL database.

## Backend (`api/`) on Render

**Platform:** Render, Web Service, Free instance.

**Settings**
- Repository: `alex-ships/library-capstone-project`
- Branch: `main`
- Root Directory: `api`
- Runtime: Node
- Build Command: `npm install && npx prisma generate && npm run build`
- Start Command: `npx prisma migrate deploy && node dist/main.js`

**Environment variables**
- `DATABASE_URL`: the Neon connection string, including `?sslmode=require&channel_binding=require`. Keep the whole string as Neon gives it.
- `JWT_SECRET`: a long random value. Generate one with `openssl rand -base64 32`.

**Steps taken**
1. Created the Web Service and connected the GitHub repo.
2. Set the root directory to `api`, so Render builds the backend folder only.
3. Added both environment variables in the Advanced section.
4. Deployed. The build succeeded and the start command ran `prisma migrate deploy`, which reported no pending migrations.

**Issues resolved**
- Prisma's `postinstall` script printed an "Unknown command skills" message. It doesn't affect the build, so it was left as it is.
- The Observe monitoring package reported placeholder keys. It's not needed for this project, so it was ignored.

**Check it works**
```bash
curl https://library-capstone-api.onrender.com/genres
```

Free Render instances sleep when idle. The first request after a pause can take about 50 seconds.

## Frontend (`client/`) on Vercel

**Platform:** Vercel, Vite project.

**Settings**
- Repository: `alex-ships/library-capstone-project`
- Root Directory: `client`
- Application Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

**Environment variables**
- `VITE_API_URL`: `https://library-capstone-api.onrender.com`

**Steps taken**
1. Imported the repo into Vercel and set the root directory to `client`.
2. Added `VITE_API_URL` before the first deploy, since Vite reads it at build time.
3. Deployed. The site is live at `https://library-capstone-project.vercel.app`.
4. Added `client/vercel.json` with a rewrite rule that sends every path to `index.html`. Without it, direct links such as `/books/44` returned 404.

**Issues resolved**
- **404 on deep links:** fixed with the `vercel.json` rewrite rule above.
- **Vercel asked for a multi-service `vercel.json`:** avoided by deploying only the `client` folder as its own project.

**Check it works**
Open `https://library-capstone-project.vercel.app/books/44`. A book page should load, not a 404.
