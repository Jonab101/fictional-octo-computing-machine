# GIVEAWAY Backend

Phase 1 foundation for the GIVEAWAY REST API. The `Backend` branch is intentionally a backend-only workspace; it starts with the HTTP, configuration, logging, and database connection foundation.

## Requirements

- Node.js 20 or newer
- npm
- MongoDB 6 or newer for a local development database

## Setup

```sh
npm install
cp .env.example .env
npm run dev
```

On PowerShell, use `Copy-Item .env.example .env` instead of `cp` if needed. Set `MONGODB_URI` to a reachable MongoDB instance. The server currently starts in degraded mode if MongoDB is unavailable; `/health` reports HTTP 503 until the connection is ready.

## Commands

- `npm start` — start the API
- `npm run dev` — start with Nodemon
- `npm test` — run the Node test runner with Supertest
- `npm run check` — syntax-check the server and app entry points

## Endpoints

- `GET /api/v1` — API availability
- `GET /health` and `GET /api/v1/health` — readiness, including MongoDB connection state

Success and failure responses use a consistent JSON envelope. Helmet sets security headers, CORS origins come from `CORS_ORIGINS`, and JSON request bodies are limited to 100 KB. Pino redacts common credential fields.

## Architecture notes

- The app is separated from the server entry point so HTTP routes can be tested without opening a listening socket.
- Environment settings are validated at startup with Zod.
- Mongoose connection lifecycle is isolated in `src/db/connect.js`.
- Future financial workflows must use integer minor units (kobo for NGN).
- MongoDB multi-document transactions require a replica set, including for single-node local development. Standalone MongoDB servers do not support those transactions.

## Phase status

See [DEVELOPMENT_STATUS.md](./DEVELOPMENT_STATUS.md). Authentication, user models, eligibility, allocation, payments, payouts, campaigns, and admin APIs are not implemented in Phase 1.
