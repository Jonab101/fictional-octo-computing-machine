# Authentication and sessions

## Configuration

Set these environment variables:

| Variable | Default | Notes |
| --- | --- | --- |
| `JWT_ACCESS_SECRET` | Random ephemeral key in development only | Required in production and must be at least 32 bytes. Generate a unique secret for this use; do not reuse the old generic `JWT_SECRET`. |
| `JWT_ACCESS_EXPIRES_IN` | `15m` | Positive integer duration using `s`, `m`, `h`, or `d`. |
| `REFRESH_TOKEN_EXPIRES_IN` | `7d` | Positive integer duration using `s`, `m`, `h`, or `d`. |
| `REFRESH_COOKIE_NAME` | `giveaway_refresh` | Cookie name. |
| `REFRESH_COOKIE_SECURE` | `false` outside production, `true` in production | Production cannot disable Secure. |
| `REFRESH_COOKIE_SAME_SITE` | `lax` | `strict`, `lax`, or `none`. `none` requires Secure. |
| `REFRESH_COOKIE_PATH` | `/api/v1/auth` | Cookie URL path. |
| `REFRESH_COOKIE_DOMAIN` | Host-only | Optional cookie domain. |
| `CLIENT_URL` | Empty allowlist | Comma-separated exact browser origins; CORS credentials are enabled for these origins. |

Development generates an ephemeral random access-token signing key only when `JWT_ACCESS_SECRET` is unset. Tokens from a prior development process will stop verifying after restart. Production startup fails without an explicitly configured strong secret. The legacy `JWT_SECRET` variable is not used.

## Login and access tokens

Login normalizes email and returns the same generic 401 for a missing user, wrong password, or account that is not `ACTIVE`. Password verification uses bcryptjs. A dummy bcrypt hash is checked for missing accounts to reduce timing differences. Access tokens are signed with HS256, include issuer, audience, subject, session ID, and expiration claims, and are verified on each authenticated request. The middleware checks both the session and User record on each request, so logout, logout-all, and account status changes take effect immediately.

## Refresh sessions

Each login creates a separate `AuthSession`, allowing multiple devices. Refresh tokens contain 256 bits of cryptographically secure randomness. Only their SHA-256 hashes are persisted. The session has a TTL index on `expiresAt`; the refresh handler also checks expiry directly because MongoDB TTL cleanup is asynchronous.

Refresh rotation atomically replaces the stored hash only when it still matches the presented token and the session is active. Concurrent attempts using the same old token therefore have at most one winner; later reuse fails because the old hash no longer exists. Clients should serialize refresh operations. Logout revokes the matching session and its access tokens, while logout-all revokes every user's session and all associated access tokens. Expired session documents are eventually removed by MongoDB's TTL monitor.

Session metadata stores a limited User-Agent string; IP addresses are not stored. Sessions and tokens are never included in API responses.

## Cookies, CORS, and CSRF

The refresh cookie is `HttpOnly`, scoped to `/api/v1/auth`, and expires with the configured refresh lifetime. It is `Secure` in production. CORS allows credentials only for exact origins in `CLIENT_URL`. Browser clients must set `credentials: 'include'` or `withCredentials: true`.

For same-site deployment, `SameSite=Lax` is the default. For a genuinely cross-site frontend/API deployment, use HTTPS and configure `REFRESH_COOKIE_SAME_SITE=none` with `REFRESH_COOKIE_SECURE=true`. The auth cookie endpoints reject browser Origin headers outside `CLIENT_URL`. CORS is not a complete CSRF defense: any future cookie-authenticated state-changing route should add a CSRF token strategy and retain origin checks.

## Test runner on restricted Windows environments

The repository's `npm test` script remains `node --test`. Inside the restricted sandbox, Node's default test runner cannot spawn workers (`spawn EPERM`); outside the sandbox, the unchanged `npm test` command passes. If running in a similarly restricted Windows environment, use `node --test --test-isolation=none` as a workaround. It runs the same test files in one process and does not alter the project's test script.
