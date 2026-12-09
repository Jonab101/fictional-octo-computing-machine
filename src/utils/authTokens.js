import { createHash, randomBytes } from 'node:crypto';
import jwt from 'jsonwebtoken';
import { AUTH_CONFIG } from '../config/authConfig.js';

export function createAccessToken(userId, sessionId) {
  return jwt.sign({ sid: sessionId.toString() }, AUTH_CONFIG.accessSecret, {
    subject: userId.toString(),
    expiresIn: AUTH_CONFIG.accessExpiresIn,
    issuer: AUTH_CONFIG.issuer,
    audience: AUTH_CONFIG.audience,
  });
}

export function verifyAccessToken(token) {
  return jwt.verify(token, AUTH_CONFIG.accessSecret, {
    issuer: AUTH_CONFIG.issuer,
    audience: AUTH_CONFIG.audience,
    algorithms: ['HS256'],
  });
}

export function createRefreshToken() {
  return randomBytes(32).toString('base64url');
}

export function hashRefreshToken(token) {
  return createHash('sha256').update(token, 'utf8').digest('hex');
}

export function getRefreshExpiry(from = new Date()) {
  return new Date(from.getTime() + AUTH_CONFIG.refreshTokenExpiresMs);
}
