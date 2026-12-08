# Phase 1 architecture

## Request path

Requests pass through Helmet, configured CORS, and JSON parsing before reaching the versioned API root or health endpoints. Unknown routes receive the standard 404 envelope; uncaught route errors reach centralized error middleware. Production 5xx responses hide internal error messages.

## Configuration

`src/config/env.js` loads `.env` and validates the required MongoDB URI plus runtime, port, CORS, and log settings. Copy `.env.example` to `.env` for local use. Secrets and provider credentials must be supplied via environment or a deployment secret manager; none are committed.

## Database

`src/db/connect.js` owns the Mongoose connection. The current server remains available in degraded mode after an initial database connection failure so health checks can report the failure. Phase 1 has no financial writes or models.

MongoDB transactions planned for allocation and financial workflows require a replica set. Production should use a managed replica set and configure appropriate backups and monitoring.

## Logging and errors

Pino writes structured logs. Common secret-bearing fields are redacted. The error handler logs request method and path with the error, but does not log request bodies. Production responses do not return internal messages for server errors.
