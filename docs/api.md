# API reference (Phase 1)

Base path: `/api/v1`

## `GET /api/v1`

Returns API availability.

```json
{"success":true,"message":"GIVEAWAY API v1","data":{"status":"available"}}
```

## `GET /health` and `GET /api/v1/health`

Readiness check. Returns HTTP 200 when MongoDB is connected, or HTTP 503 when it is disconnected.

```json
{"success":false,"message":"Database is unavailable","data":{"status":"degraded","database":"disconnected","timestamp":"2026-01-01T00:00:00.000Z"}}
```

All other paths currently return HTTP 404 with `success`, `message`, and `errors` fields. Authentication and business routes are future phases.
