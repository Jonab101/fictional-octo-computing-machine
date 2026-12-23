# Password recovery

## Forgot password

`POST /api/v1/auth/forgot-password` accepts a normalized email address. A reset token is issued only when the account exists, has a verified email, and has `accountStatus: ACTIVE`. Missing, unverified, suspended, restricted, and closed accounts receive the same generic HTTP 200 response.

Tokens contain 256 bits of cryptographically secure randomness. Only a SHA-256 hash is stored in `PasswordResetToken`. There is one token record per user; a new request replaces the previous hash and expiry. Tokens expire after one hour by default (`PASSWORD_RESET_TOKEN_TTL`) and are single-use. MongoDB's TTL index cleans up expired records asynchronously; the endpoint also checks expiry directly.

The email provider is the existing `EMAIL_PROVIDER` adapter. The SMTP adapter sends a reset link using `PASSWORD_RESET_URL`, with the token in the `token` query parameter. Production requires this URL to use HTTPS. Outside production, `development` returns `data.developmentPasswordResetUrl` so the flow can be tested without sending email. That response field is never returned in production.

If delivery fails, the endpoint keeps the generic response and does not expose account existence. The hashed token remains valid until expiry; requesting forgot password again replaces it and retries delivery. The backend logs only provider, SMTP error code/command, response code, and syscall, never email addresses, passwords, or tokens.

Forgot-password is limited to five requests per IP per 15 minutes. Reset attempts are limited to ten per IP per 15 minutes. Configure a shared rate-limit store before running multiple API instances so limits apply across the deployment.

## Reset password

`POST /api/v1/auth/reset-password` accepts a token, password, and matching confirmation. Passwords must have at least 8 characters and no more than 72 UTF-8 bytes (bcrypt's input limit). The API hashes the password with bcryptjs, atomically consumes the active token, updates the password, revokes every active `AuthSession`, and invalidates any other outstanding reset tokens. Session revocation also invalidates access tokens because protected requests check the session record. The refresh cookie is cleared.

Invalid, expired, consumed, or account-disallowed tokens receive the same HTTP 400 response. Concurrent reset attempts use an atomic compare-and-set update, so only one request can consume a token. After resetting, the user must log in again.

## Configuration

Development defaults are `PASSWORD_RESET_TOKEN_TTL=1h` and `PASSWORD_RESET_URL=http://localhost:5173/reset-password`. Set `PASSWORD_RESET_URL=https://your-frontend-domain/reset-password` in production alongside the existing SMTP configuration. The frontend should read the `token` query parameter and POST it with `password` and `confirmPassword` to the API. Never put real credentials in source control.

Tests use only the local `giveaway_registration_test` database (override with `TEST_MONGODB_URI`) and do not use production data. Password recovery tests verify `hello` reports a replica set or sharded deployment and fail clearly on a standalone server; they do not skip transaction coverage. If the local server is standalone, configure it as a single-node replica set (for example, `rs0`), initiate the replica set, and set `TEST_MONGODB_URI=mongodb://127.0.0.1:27017/giveaway_registration_test?replicaSet=rs0` before testing. No test-only transaction emulation is used.

On Windows, if `npm test` fails with Node's `spawn EPERM`, run the single-process workaround in PowerShell. The email-provider override is limited to that test process and prevents real SMTP sends:

```powershell
$env:EMAIL_PROVIDER = 'development'
node --test --test-isolation=none --test-concurrency=1
```
