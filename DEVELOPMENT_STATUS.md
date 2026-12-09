# Development status

## Completed

- Phase 1 foundation: ES module project, Express app, Zod environment validation, Mongoose connection, structured Pino logging, centralized errors, health endpoint, Helmet, configurable CORS, and graceful shutdown.
- Basic HTTP tests written for API root, health state, and not-found handling.
- Setup, architecture, and Phase 1 API documentation added.
- Model 1: flexible User schema, centralized provisional account types, reusable age validation, privacy-safe JSON serialization, unique normalized email index, and User model unit tests.
- User registration API: strict Zod request validation, bcryptjs password hashing, duplicate-email handling, safe 201 response, and mounted `/api/v1/auth/register` route.
- Registration request/response and test database instructions documented.
- Authentication phase: password login, short-lived session-bound JWT access tokens, rotating opaque refresh cookies, session revocation, Bearer middleware, logout/logout-all, and protected `/api/v1/users/me` profile endpoint.
- Production JWT secret validation, configurable cookie settings, credentialed origin allowlist, auth rate limits, and CSRF origin checks added.
- AuthSession model uses hashed refresh credentials and an expiry TTL index.

## Incomplete

- MongoDB-backed readiness has not been exercised against a live database.
- Phases 3 through 8 have not started.

## Tests executed

- `npm test` outside the restricted sandbox: 48 passed, 0 failed, 0 skipped, using the isolated local `giveaway_registration_test` database.
- `node --test --test-isolation=none`: 48 passed, 0 failed, 0 skipped.
- Production auth config validation, token/session lifecycle, concurrent refresh, logout revocation, and protected profile tests are included.
- `npm run check` and `git diff --check` passed.

## Known issues

- Email verification delivery, password reset, and broader account management are not implemented by design.
- Integration tests require local MongoDB at `mongodb://127.0.0.1:27017` and use only the dedicated `giveaway_registration_test` database.
- npm reported two moderate dependency advisories during installation; they have not been audited in this phase.
- `~/` is an accidental nested repository in the workspace and was left untouched because it may contain user/source data.
- CORS and cookie origin checks reject unlisted origins; add deployed frontend origins to `CLIENT_URL`.

## Next recommended engineering task

Wait for approval before starting the BankAccount model or another feature.

## External integrations requiring credentials or approval

- MongoDB deployment URI and access credentials are needed for live database verification.
- Payment and payout provider integrations are out of scope until provider approval, documentation, and credentials are available.
