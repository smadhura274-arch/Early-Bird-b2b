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
"# Early-Bird-b2b" 
