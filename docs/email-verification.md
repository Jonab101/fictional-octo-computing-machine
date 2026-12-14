# Email verification

## Flow

1. Registration creates and persists the User with `emailVerified: false`.
2. The backend generates a 256-bit cryptographically random token and stores only its SHA-256 hash in `EmailVerificationToken`.
3. The configured email adapter sends a link containing the raw token to the verification UI URL.
4. The UI submits the token to `POST /api/v1/auth/verify-email`.
5. The backend atomically marks the matching unexpired, unused token as consumed, then sets `User.emailVerified` to true.

Tokens expire after 24 hours by default (`EMAIL_VERIFICATION_TOKEN_TTL` accepts positive `s`, `m`, `h`, or `d` durations). An expiry TTL index cleans up expired documents; verification also checks expiry directly because MongoDB TTL deletion is asynchronous. Each User has one token record. Resending replaces its hash and expiry, invalidating the old link. Consumed tokens cannot be used again.

The token consumption update is atomic and race-safe. The subsequent User update is a separate MongoDB write; if it fails after consumption, the user can request a fresh link using resend. No transaction is required for this flow.

## Email provider configuration

Outside production, `EMAIL_PROVIDER` defaults to `development`. That adapter does not contact an external service; in non-production responses only, it returns a `developmentVerificationUrl` for local testing. Copy the token from that URL and POST it as JSON to the verification endpoint. The development adapter never logs links or tokens.

Production requires `EMAIL_PROVIDER=smtp`, all of `SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD`, and `EMAIL_FROM`, and an HTTPS `EMAIL_VERIFICATION_URL`. Optional settings are `SMTP_PORT` (default `587`) and `SMTP_SECURE` (inferred from port 465 if omitted). Credentials must come from deployment secrets, not source control. Nodemailer is behind the email service interface so another provider adapter can be added without changing verification logic.

Raw verification links are sent only through the email service. They are not returned by production API responses or written to logs. Email delivery failure leaves the User and hashed token in place. Registration still returns HTTP 201 and instructs the user to retry; resend replaces the previous token and retries delivery. Resend responses are the same for missing, already verified, and pending accounts to prevent account enumeration.

## Local testing

The integration tests use only `mongodb://127.0.0.1:27017/giveaway_registration_test` and clean up only records created by each test. Start local MongoDB, install dependencies, then run `npm test`. The development provider returns a local link; no email credentials are required.

## Production setup and remaining requirements

- Configure a real SMTP host, user, password, sender address, and HTTPS verification UI URL.
- Configure the frontend's exact origin in `CLIENT_URL`.
- Build the frontend verification page to read the `token` query parameter and POST `{"token":"..."}` to the API endpoint.
- Configure monitoring/retry operations for failed sends. The current retry path is a user-initiated resend; there is no background email queue.
- SMTP delivery was not tested against external credentials in this implementation.
