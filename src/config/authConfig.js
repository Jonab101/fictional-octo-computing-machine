import 'dotenv/config';
import { randomBytes } from 'node:crypto';

const isProduction = process.env.NODE_ENV === 'production';
const configuredAccessSecret = process.env.JWT_ACCESS_SECRET?.trim();

if (isProduction && !configuredAccessSecret) {
  throw new Error('JWT_ACCESS_SECRET must be configured in production');
}

if (configuredAccessSecret && Buffer.byteLength(configuredAccessSecret, 'utf8') < 32) {
  throw new Error('JWT_ACCESS_SECRET must be at least 32 bytes');
}

// Development gets an ephemeral, randomly generated key if none is supplied.
// It changes on restart and is never permitted as a production fallback.
const accessSecret = configuredAccessSecret ?? randomBytes(32).toString('base64url');

function durationToMilliseconds(value, name) {
  const match = /^(\d+)(s|m|h|d)$/.exec(value);
  if (!match || Number(match[1]) < 1) {
    throw new Error(`${name} must be a positive duration such as 15m or 7d`);
  }
  const factors = { s: 1_000, m: 60_000, h: 3_600_000, d: 86_400_000 };
  const milliseconds = Number(match[1]) * factors[match[2]];
  if (!Number.isSafeInteger(milliseconds)) throw new Error(`${name} is too large`);
  return milliseconds;
}

const accessExpiresIn = process.env.JWT_ACCESS_EXPIRES_IN?.trim() || '15m';
const refreshTokenExpiresIn = process.env.REFRESH_TOKEN_EXPIRES_IN?.trim() || '7d';
const cookieName = process.env.REFRESH_COOKIE_NAME?.trim() || 'giveaway_refresh';
const cookieNamePattern = /^[A-Za-z0-9_-]{1,64}$/;
if (!cookieNamePattern.test(cookieName)) throw new Error('REFRESH_COOKIE_NAME is invalid');

const sameSite = (process.env.REFRESH_COOKIE_SAME_SITE?.trim().toLowerCase() || 'lax');
if (!['strict', 'lax', 'none'].includes(sameSite)) {
  throw new Error('REFRESH_COOKIE_SAME_SITE must be strict, lax, or none');
}

const secureSetting = process.env.REFRESH_COOKIE_SECURE?.trim().toLowerCase();
if (secureSetting && !['true', 'false'].includes(secureSetting)) {
  throw new Error('REFRESH_COOKIE_SECURE must be true or false');
}
if (isProduction && secureSetting === 'false') {
  throw new Error('Refresh cookies must use Secure in production');
}
const cookieSecure = isProduction || secureSetting === 'true';
if (sameSite === 'none' && !cookieSecure) {
  throw new Error('SameSite=None requires REFRESH_COOKIE_SECURE=true');
}

const cookiePath = process.env.REFRESH_COOKIE_PATH?.trim() || '/api/v1/auth';
if (!cookiePath.startsWith('/')) throw new Error('REFRESH_COOKIE_PATH must start with /');

const allowedOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

export const AUTH_CONFIG = Object.freeze({
  accessSecret,
  accessExpiresIn,
  accessExpiresMs: durationToMilliseconds(accessExpiresIn, 'JWT_ACCESS_EXPIRES_IN'),
  refreshTokenExpiresIn,
  refreshTokenExpiresMs: durationToMilliseconds(refreshTokenExpiresIn, 'REFRESH_TOKEN_EXPIRES_IN'),
  issuer: 'giveaway-api',
  audience: 'giveaway-client',
  isProduction,
  cookie: Object.freeze({
    name: cookieName,
    httpOnly: true,
    secure: cookieSecure,
    sameSite,
    path: cookiePath,
    ...(process.env.REFRESH_COOKIE_DOMAIN?.trim()
      ? { domain: process.env.REFRESH_COOKIE_DOMAIN.trim() }
      : {}),
  }),
  allowedOrigins: Object.freeze(allowedOrigins),
});
