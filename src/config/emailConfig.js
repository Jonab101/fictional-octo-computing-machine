import 'dotenv/config';
import { durationToMilliseconds } from '../utils/duration.js';

const isProduction = process.env.NODE_ENV === 'production';
const provider = process.env.EMAIL_PROVIDER?.trim().toLowerCase()
  || (isProduction ? '' : 'development');

if (!['development', 'smtp'].includes(provider)) {
  throw new Error('EMAIL_PROVIDER must be configured as smtp in production or development locally');
}
if (isProduction && provider !== 'smtp') {
  throw new Error('The development email adapter cannot be used in production');
}

const tokenExpiresIn = process.env.EMAIL_VERIFICATION_TOKEN_TTL?.trim() || '24h';
const tokenExpiresMs = durationToMilliseconds(tokenExpiresIn, 'EMAIL_VERIFICATION_TOKEN_TTL');
const passwordResetTokenExpiresIn = process.env.PASSWORD_RESET_TOKEN_TTL?.trim() || '1h';
const passwordResetTokenExpiresMs = durationToMilliseconds(
  passwordResetTokenExpiresIn,
  'PASSWORD_RESET_TOKEN_TTL',
);
const clientOrigin = (process.env.CLIENT_URL || '').split(',').map((item) => item.trim()).find(Boolean);
const verificationUrl = process.env.EMAIL_VERIFICATION_URL?.trim()
  || (!isProduction ? `${clientOrigin || 'http://localhost:5173'}/verify-email` : '');

if (!verificationUrl) throw new Error('EMAIL_VERIFICATION_URL is required in production');

let parsedVerificationUrl;
try {
  parsedVerificationUrl = new URL(verificationUrl);
} catch {
  throw new Error('EMAIL_VERIFICATION_URL must be an absolute URL');
}
if (!['http:', 'https:'].includes(parsedVerificationUrl.protocol)) {
  throw new Error('EMAIL_VERIFICATION_URL must use HTTP or HTTPS');
}
if (isProduction && parsedVerificationUrl.protocol !== 'https:') {
  throw new Error('EMAIL_VERIFICATION_URL must use HTTPS in production');
}

const passwordResetUrl = process.env.PASSWORD_RESET_URL?.trim()
  || (!isProduction ? `${clientOrigin || 'http://localhost:5173'}/reset-password` : '');
if (!passwordResetUrl) throw new Error('PASSWORD_RESET_URL is required in production');

let parsedPasswordResetUrl;
try {
  parsedPasswordResetUrl = new URL(passwordResetUrl);
} catch {
  throw new Error('PASSWORD_RESET_URL must be an absolute URL');
}
if (!['http:', 'https:'].includes(parsedPasswordResetUrl.protocol)) {
  throw new Error('PASSWORD_RESET_URL must use HTTP or HTTPS');
}
if (isProduction && parsedPasswordResetUrl.protocol !== 'https:') {
  throw new Error('PASSWORD_RESET_URL must use HTTPS in production');
}

let smtp;
if (provider === 'smtp') {
  const port = Number(process.env.SMTP_PORT || 587);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('SMTP_PORT must be a valid TCP port');
  }
  const secureValue = process.env.SMTP_SECURE?.trim().toLowerCase();
  if (secureValue && !['true', 'false'].includes(secureValue)) {
    throw new Error('SMTP_SECURE must be true or false');
  }

  const host = process.env.SMTP_HOST?.trim();
  const user = process.env.SMTP_USER?.trim();
  const password = process.env.SMTP_PASSWORD;
  const from = process.env.EMAIL_FROM?.trim();
  if (!host || !user || !password || !from) {
    throw new Error('SMTP_HOST, SMTP_USER, SMTP_PASSWORD, and EMAIL_FROM are required for the SMTP provider');
  }
  smtp = Object.freeze({
    host,
    port,
    secure: secureValue ? secureValue === 'true' : port === 465,
    user,
    password,
    from,
  });
}

export const EMAIL_CONFIG = Object.freeze({
  provider,
  isProduction,
  verificationUrl: parsedVerificationUrl.toString(),
  tokenExpiresIn,
  tokenExpiresMs,
  passwordResetTokenExpiresIn,
  passwordResetTokenExpiresMs,
  passwordResetUrl: parsedPasswordResetUrl.toString(),
  smtp,
});
