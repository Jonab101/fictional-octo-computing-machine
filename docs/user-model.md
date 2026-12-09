# User model

The only database model currently implemented is `User` (`src/models/User.js`). It uses Mongoose timestamps and stores personal details, authentication hash, verification and account states, role, recipient eligibility, and financial summaries. It contains no bank account or identity-document fields. Shared User statuses and roles live in `src/constants/user.js`; email and phone patterns live in `src/validators/user.js`; account type values remain in `src/config/accountTypes.js`.

## Account types

Provisional values live in `src/config/accountTypes.js`:

- `INDIVIDUAL` — default.
- `BUSINESS_SPONSOR` — business/sponsor account type; it does not grant administrative permissions.

To add an account type, add a named constant to `ACCOUNT_TYPES` in that file. The schema derives its allowed enum values from this configuration when the application starts. For example, add `COMMUNITY_PARTNER: 'COMMUNITY_PARTNER'`. Then add/update the relevant registration validation and tests in the authentication phase, review existing account handling, and deploy the code before accepting the new value. To rename or remove a type, first migrate existing documents and update any downstream business rules; changing the enum alone would leave existing records with obsolete values. There is no dynamic admin management of account types.

`accountType`, `role`, and recipient eligibility are independent. Roles are `USER` or `ADMIN`; account type does not set role. Ordinary profile APIs must use an explicit field allowlist and must never copy client-supplied role, account status, verification status, eligibility, or financial fields to a model update. The registration/authentication API does not exist yet, so this model does not implement privilege assignment policy by itself.

## Fields and rules

- `firstName`, `lastName`: required, trimmed strings.
- `email`: required, trimmed and lowercased, validated, uniquely indexed.
- `phoneNumber`: required, trimmed, international-style digits with optional common separators.
- `dateOfBirth`: required; age must be at least 18 on the current UTC calendar date. `src/utils/age.js` exposes reusable full-calendar age helpers. For Feb 29 births, the helper treats the birthday as March 1 in non-leap years.
- `passwordHash`: required and excluded from default Mongoose selection and JSON serialization. Plaintext `password` and `confirmPassword` are not schema fields. Hashing and matching confirmation belong in the future authentication layer.
- `emailVerified` and `phoneVerified`: default false.
- `identityVerificationStatus`: `NOT_SUBMITTED`, `PENDING`, `VERIFIED`, `REJECTED`, or `REQUIRES_REVIEW`; defaults to `NOT_SUBMITTED`.
- `accountStatus`: `ACTIVE`, `SUSPENDED`, `RESTRICTED`, or `CLOSED`; defaults to `ACTIVE`.
- `recipientEligibilityStatus`: `NOT_ELIGIBLE`, `PENDING`, `ELIGIBLE`, or `TEMPORARILY_BLOCKED`; defaults to `NOT_ELIGIBLE`. Verification does not automatically grant eligibility.
- `totalGiven` and `totalReceived`: non-negative safe integers in kobo, default zero. Financial summaries must be updated only by trusted financial services, never ordinary profile APIs.
- `lastReceivedAt`: nullable date, default null.
- `createdAt` and `updatedAt`: Mongoose timestamps.

The JSON transform removes `passwordHash`, `dateOfBirth`, and Mongoose's internal `__v`. Queries using `.lean()` bypass Mongoose transforms; API serializers must explicitly project fields and continue omitting both sensitive values.

## Index and duplicate email behavior

The schema declares a unique index on normalized email. Mongoose's `unique` index is enforced by MongoDB, not by document validation. The registration integration tests verify duplicate-email rejection against the dedicated `giveaway_registration_test` database. Existing deployments adding this model should ensure existing email values are normalized and unique before building the index.
