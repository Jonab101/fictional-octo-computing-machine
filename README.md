# GIVEAWAY Backend

Backend foundation for the GIVEAWAY REST API. The `Backend` branch is a backend-only workspace with User registration, authentication sessions, and a protected current-user endpoint.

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

On PowerShell, use `Copy-Item .env.example .env` instead of `cp` if needed. Set `MONGODB_URI` to a reachable MongoDB instance. The server requires a working MongoDB connection to start.

## Commands

- `npm start` — start the API
- `npm run dev` — start with Nodemon
- `npm test` — run the Node test runner with Supertest
- `npm run check` — syntax-check the server, app, and authentication modules

The registration integration test uses a dedicated local MongoDB database named `giveaway_registration_test` at `mongodb://127.0.0.1:27017`; it only removes test users matching its unique generated email addresses. Make sure a local MongoDB service is running before running the registration test.

Authentication uses `JWT_ACCESS_SECRET` (at least 32 bytes in production), `JWT_ACCESS_EXPIRES_IN` (default `15m`), and `REFRESH_TOKEN_EXPIRES_IN` (default `7d`). Configure refresh cookie options with `REFRESH_COOKIE_NAME`, `REFRESH_COOKIE_SECURE`, `REFRESH_COOKIE_SAME_SITE`, `REFRESH_COOKIE_PATH`, and optionally `REFRESH_COOKIE_DOMAIN`. `CLIENT_URL` is a comma-separated exact origin allowlist; credentialed CORS is enabled for those origins. See [authentication security notes](./docs/authentication.md).

Email verification uses the development adapter by default outside production. Set `EMAIL_PROVIDER=smtp`, the `SMTP_*` credentials, `EMAIL_FROM`, and an HTTPS `EMAIL_VERIFICATION_URL` for production. Verification tokens expire after 24 hours by default. See [email verification notes](./docs/email-verification.md).

## Endpoints

- `GET /` — API availability
- `GET /api/health` — basic health response
- `POST /api/v1/auth/register` — register a User
- `POST /api/v1/auth/login` — login and establish a refresh session
- `POST /api/v1/auth/refresh` — rotate the refresh credential
- `POST /api/v1/auth/logout` — revoke the current refresh session
- `POST /api/v1/auth/logout-all` — revoke all sessions for the authenticated user
- `GET /api/v1/users/me` — get the authenticated user's safe profile

Helmet sets security headers, CORS credentials are enabled for origins in `CLIENT_URL`, and JSON request bodies are limited to 10 KB. Auth token responses use `Cache-Control: no-store`.

## Architecture notes

- The Express app is exported separately from the listening server so routes can be tested without opening a public port.
- Registration and login payloads are validated with Zod. Auth environment settings are checked in `src/config/authConfig.js`.
- Mongoose connection lifecycle is isolated in `src/config/db.js`.
- Future financial workflows must use integer minor units (kobo for NGN).
- MongoDB multi-document transactions require a replica set, including for single-node local development. Standalone MongoDB servers do not support those transactions.

## Phase status

See [DEVELOPMENT_STATUS.md](./DEVELOPMENT_STATUS.md). User registration, login, session rotation/revocation, and the protected current-user profile are implemented. Verification, eligibility workflows, payments, payouts, campaigns, and admin APIs remain unimplemented.

See [User model documentation](./docs/user-model.md) for fields, account types, age rules, privacy behavior, and migration guidance.

See [API documentation](./docs/api.md) for registration, login, session, and current-user endpoints.
