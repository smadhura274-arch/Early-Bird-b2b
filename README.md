# Early Bird

Early Bird is a consignment-first B2B supply platform for small business owners and retailers.

## Project structure
- `frontend/` static landing page and dashboard files
- `backend/` Express API, auth, models, routes, and database config
- `scripts/` local development helpers
- `database/` compatibility export for the backend DB module
- root files for deploy config, workspace scripts, docs, and utility checks

## Local run
1. Run `npm install`
2. Copy `backend/.env.example` to `backend/.env`
3. Add `MONGODB_URI` and `JWT_SECRET`
4. If your network blocks Atlas SRV DNS lookups, also add `MONGODB_URI_FALLBACK` with the standard `mongodb://...` Atlas connection string
5. Start everything with `npm run dev`
6. Or run only the API with `npm start`

## Deploy
- Root install command: `npm install`
- Root start command: `npm start`
- Required environment variables: `MONGODB_URI`, `JWT_SECRET`
- Optional environment variables: `PORT`, `FRONTEND_PORT`, `MONGODB_URI_FALLBACK`

## Render
This repository includes a Render Blueprint in `render.yaml`.

1. Push this repo to GitHub.
2. In Render, choose **New > Blueprint** and connect the GitHub repo.
3. Add the secret environment values when Render asks for them:
   - `MONGODB_URI`
   - `MONGODB_URI_FALLBACK` if your Atlas SRV connection has DNS trouble
   - `JWT_SECRET`
4. Deploy the `early-bird` web service.

Render supplies `PORT` automatically, so do not hardcode it there.
"# Early-Bird-b2b" 
