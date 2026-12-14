# API reference

Base path: `/api/v1`

## `GET /`

Returns API availability.

```json
{"success":true,"message":"GIVEAWAY API is running"}
```

## `GET /api/health`

Returns a basic health response.

```json
{"success":true,"message":"GIVEAWAY backend is healthy"}
```

## `POST /api/v1/auth/register`

Registers an individual or business sponsor. New registrations always receive the `USER` role, unverified contact statuses, `ACTIVE` account status, and `NOT_ELIGIBLE` recipient status. The public request rejects all properties outside the listed request body, including role, verification state, eligibility, and financial summaries.

Request:

```json
{
  "accountType": "INDIVIDUAL",
  "firstName": "Ada",
  "lastName": "Lovelace",
  "email": "ada@example.test",
  "phoneNumber": "+234 801 234 5678",
  "dateOfBirth": "1990-12-10",
  "password": "a-fictitious-passphrase",
  "confirmPassword": "a-fictitious-passphrase"
}
```

`accountType` is optional and defaults to `INDIVIDUAL`. Supported values are `INDIVIDUAL` and `BUSINESS_SPONSOR`. `dateOfBirth` must be a real `YYYY-MM-DD` date and the user must be at least 18. Passwords must have at least 8 characters and match; bcrypt's 72-byte limit is enforced to prevent silent truncation.

Successful response: HTTP 201. The response includes only the new user's ID, account type, name, email, phone, optional profile image, and creation timestamp. It never includes the password/hash, date of birth, role, financial summaries, or verification/eligibility state.

```json
{
  "success": true,
  "message": "Account registered successfully",
  "data": {
    "user": {
      "id": "665000000000000000000001",
      "accountType": "INDIVIDUAL",
      "firstName": "Ada",
      "lastName": "Lovelace",
      "email": "ada@example.test",
      "phoneNumber": "+234 801 234 5678",
      "createdAt": "2026-12-09T10:00:00.000Z"
    }
  }
}
```

Invalid or unsupported request fields return HTTP 400 with field-specific `errors`. Existing normalized email returns HTTP 409:

```json
{
  "success": false,
  "message": "An account with this email already exists",
  "errors": []
}
```

Unexpected storage failures return a generic HTTP 500 message without database details or stack traces.

In non-production with the development email adapter, the registration response also includes `data.developmentVerificationUrl` for local verification tests. Production responses never include verification links or tokens. If email delivery fails, registration remains successful and the response instructs the user to resend.

## `POST /api/v1/auth/verify-email`

Request:

```json
{"token":"<43-character-verification-token>"}
```

On success, HTTP 200 consumes the single-use token and verifies the email:

```json
{"success":true,"message":"Email verified successfully","data":null}
```

Invalid, expired, or already consumed tokens return HTTP 400 with the same response. Verification attempts are limited to 10 per IP per 15 minutes.

## `POST /api/v1/auth/resend-verification`

Request:

```json
{"email":"ada@example.test"}
```

Returns the same HTTP 200 response whether the account is missing, already verified, pending, or email delivery fails:

```json
{"success":true,"message":"If the account exists and needs verification, a verification email has been sent.","data":{}}
```

In non-production with the development adapter, pending accounts also receive a `data.developmentVerificationUrl` for local testing. Resend is limited to 5 requests per IP per 15 minutes and replaces any previous token for that user.

## `POST /api/v1/auth/forgot-password`

Request:

```json
{"email":"ada@example.test"}
```

Returns HTTP 200 with the same response whether the account is missing, unverified, disallowed, eligible, or email delivery fails:

```json
{"success":true,"message":"If an eligible account exists for that email, password reset instructions have been sent.","data":{}}
```

An eligible account must have a verified email and `ACTIVE` account status. Outside production with the development email adapter, an eligible account also receives `data.developmentPasswordResetUrl` for local testing. Production never returns reset links or tokens. Requests are limited to 5 per IP per 15 minutes. A new request replaces any previous reset token. If delivery fails, submit another forgot-password request to replace the token and retry.

## `POST /api/v1/auth/reset-password`

Request:

```json
{
  "token":"<43-character-reset-token>",
  "password":"a-new-fictitious-passphrase",
  "confirmPassword":"a-new-fictitious-passphrase"
}
```

Passwords must have at least 8 characters, match, and fit bcrypt's 72-byte limit. A valid, unused token updates the password, consumes the token, revokes every active session, invalidates outstanding reset tokens, and clears the refresh cookie. Users must log in again. Invalid, expired, reused, or disallowed-account tokens return HTTP 400:

```json
{"success":false,"message":"Password reset token is invalid or expired","errors":[]}
```

Reset tokens expire after 1 hour by default (`PASSWORD_RESET_TOKEN_TTL`). Reset attempts are limited to 10 per IP per 15 minutes.

## `POST /api/v1/auth/login`

Request:

```json
{"email":"ada@example.test","password":"a-fictitious-passphrase"}
```

Success returns HTTP 200 with a short-lived `data.accessToken` and safe `data.user`. The refresh token is sent only in the `HttpOnly` cookie; it is never included in JSON. Wrong password, unknown email, or disallowed account returns the same HTTP 401 response. Login is rate limited to 20 attempts per IP per 15 minutes:

```json
{"success":false,"message":"Invalid email or password","errors":[]}
```

## `POST /api/v1/auth/refresh`

Send the configured refresh cookie. On success, HTTP 200 returns a new access token and rotates the cookie's token. A rotated, expired, revoked, or missing token returns HTTP 401 with a generic session error. Refresh is rate limited to 30 attempts per IP per 15 minutes. Only one concurrent refresh can rotate a given token; clients should use a single-flight refresh operation so parallel requests do not race.

```json
{"success":true,"message":"Session refreshed","data":{"accessToken":"<new-access-token>","user":{"id":"665000000000000000000001","accountType":"INDIVIDUAL","firstName":"Ada","lastName":"Lovelace","email":"ada@example.test","phoneNumber":"+234 801 234 5678","createdAt":"2026-12-09T10:00:00.000Z"}}}
```

The response also sends a replacement refresh token in the configured `HttpOnly` cookie. The raw refresh token is not present in JSON. Invalid refresh credentials return HTTP 401:

```json
{"success":false,"message":"Session is invalid or expired","errors":[]}
```

## `POST /api/v1/auth/logout`

Send the configured refresh cookie. The matching session is revoked and the cookie is cleared. Repeating logout still returns HTTP 200.

```json
{"success":true,"message":"Logged out","data":null}
```

## `POST /api/v1/auth/logout-all`

Requires `Authorization: Bearer <accessToken>`. Revokes every session for the authenticated user and clears the current refresh cookie.

```json
{"success":true,"message":"Logged out of all sessions","data":null}
```

## `GET /api/v1/users/me`

Requires `Authorization: Bearer <accessToken>`. Returns the safe user fields shown for registration. It excludes date of birth, password data, role, account/verification/eligibility statuses, financial summaries, and session data. Suspended, restricted, or closed accounts are rejected.

```json
{"success":true,"message":"Profile retrieved successfully","data":{"user":{"id":"665000000000000000000001","accountType":"INDIVIDUAL","firstName":"Ada","lastName":"Lovelace","email":"ada@example.test","phoneNumber":"+234 801 234 5678","createdAt":"2026-12-09T10:00:00.000Z"}}}
```

Missing, invalid, expired, or revoked access credentials return HTTP 401:

```json
{"success":false,"message":"Authentication required","errors":[]}
```

For cross-origin browser requests, include the exact frontend origin in `CLIENT_URL` and send credentials (`credentials: 'include'` / `withCredentials: true`) for login, refresh, and logout. If the frontend and API are cross-site, set the refresh cookie to `SameSite=None; Secure`, use HTTPS, and keep the exact origin allowlist. Auth cookie endpoints reject browser `Origin` values outside that list. Future cookie-authenticated state-changing endpoints should also use CSRF tokens.

All other paths currently return HTTP 404.
