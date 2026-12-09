import bcrypt from 'bcryptjs';
import { randomBytes } from 'node:crypto';
import AuthSession from '../models/AuthSession.js';
import User from '../models/User.js';
import { AUTH_CONFIG } from '../config/authConfig.js';
import { validateLoginPayload, validateRegistrationPayload } from '../validators/authValidator.js';
import {
  createAccessToken,
  createRefreshToken,
  getRefreshExpiry,
  hashRefreshToken,
} from '../utils/authTokens.js';
import { toSafeUserProfile } from '../utils/userResponse.js';

const BCRYPT_ROUNDS = 12;
const DUMMY_PASSWORD_HASH = await bcrypt.hash(randomBytes(32).toString('base64url'), BCRYPT_ROUNDS);

function formatValidationErrors(issues) {
  return issues.map((issue) => ({
    field: issue.path.join('.') || 'body',
    message: issue.message,
  }));
}

function conflictResponse(res) {
  return res.status(409).json({
    success: false,
    message: 'An account with this email already exists',
    errors: [],
  });
}

export async function register(req, res) {
  const result = validateRegistrationPayload(req.body);
  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: 'Registration details are invalid',
      errors: formatValidationErrors(result.error.issues),
    });
  }

  const password = result.data.password;
  const registration = { ...result.data };
  delete registration.password;
  delete registration.confirmPassword;

  try {
    const existingUser = await User.findOne({ email: registration.email }).select('_id').lean();
    if (existingUser) return conflictResponse(res);

    const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
    const user = await User.create({ ...registration, passwordHash });

    return res.status(201).json({
      success: true,
      message: 'Account registered successfully',
      data: { user: toSafeUserProfile(user) },
    });
  } catch (error) {
    if (error?.code === 11000) return conflictResponse(res);

    // Do not serialize or return database errors, request data, or stack traces.
    return res.status(500).json({
      success: false,
      message: 'Unable to complete registration right now',
      errors: [],
    });
  }
}

function setRefreshCookie(res, refreshToken, expiresAt) {
  res.cookie(AUTH_CONFIG.cookie.name, refreshToken, {
    ...AUTH_CONFIG.cookie,
    maxAge: Math.max(0, expiresAt.getTime() - Date.now()),
  });
}

function clearRefreshCookie(res) {
  res.clearCookie(AUTH_CONFIG.cookie.name, AUTH_CONFIG.cookie);
}

function authenticationFailure(res) {
  return res.status(401).json({
    success: false,
    message: 'Invalid email or password',
    errors: [],
  });
}

function invalidSessionResponse(res) {
  return res.status(401).json({
    success: false,
    message: 'Session is invalid or expired',
    errors: [],
  });
}

function sessionMetadata(req) {
  const userAgent = req.get('user-agent');
  return userAgent ? { deviceInfo: userAgent.slice(0, 256) } : {};
}

export async function login(req, res) {
  const result = validateLoginPayload(req.body);
  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: 'Login details are invalid',
      errors: formatValidationErrors(result.error.issues),
    });
  }

  try {
    const user = await User.findOne({ email: result.data.email }).select('+passwordHash');
    const passwordMatches = await bcrypt.compare(
      result.data.password,
      user?.passwordHash ?? DUMMY_PASSWORD_HASH,
    );
    if (!user || !passwordMatches || user.accountStatus !== 'ACTIVE') return authenticationFailure(res);

    const now = new Date();
    const refreshToken = createRefreshToken();
    const expiresAt = getRefreshExpiry(now);
    const session = new AuthSession({
      user: user._id,
      refreshTokenHash: hashRefreshToken(refreshToken),
      expiresAt,
      ...sessionMetadata(req),
    });
    const accessToken = createAccessToken(user._id, session._id);
    await session.save();

    setRefreshCookie(res, refreshToken, expiresAt);
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: { accessToken, user: toSafeUserProfile(user) },
    });
  } catch {
    return res.status(503).json({
      success: false,
      message: 'Authentication is temporarily unavailable',
      errors: [],
    });
  }
}

export async function refresh(req, res) {
  const refreshToken = req.cookies?.[AUTH_CONFIG.cookie.name];
  if (!refreshToken) return invalidSessionResponse(res);

  const tokenHash = hashRefreshToken(refreshToken);

  try {
    const now = new Date();
    const session = await AuthSession.findOne({ refreshTokenHash: tokenHash }).select('+refreshTokenHash');
    if (!session || session.revokedAt || session.expiresAt <= now) return invalidSessionResponse(res);

    const user = await User.findById(session.user).select('_id accountStatus accountType firstName lastName email phoneNumber profileImage createdAt');
    if (!user || user.accountStatus !== 'ACTIVE') {
      await AuthSession.updateMany(
        { user: session.user, revokedAt: null },
        { $set: { revokedAt: now, revokedReason: 'ACCOUNT_DISABLED' } },
      );
      return invalidSessionResponse(res);
    }

    const nextRefreshToken = createRefreshToken();
    const nextExpiresAt = getRefreshExpiry(now);
    const accessToken = createAccessToken(user._id, session._id);

    // Compare-and-swap on the old hash allows only one concurrent refresh to win.
    // Replays of the old token no longer match the session after this update.
    const rotated = await AuthSession.findOneAndUpdate({
      _id: session._id,
      refreshTokenHash: tokenHash,
      revokedAt: null,
      expiresAt: { $gt: now },
    }, {
      $set: {
        refreshTokenHash: hashRefreshToken(nextRefreshToken),
        expiresAt: nextExpiresAt,
        rotatedAt: now,
      },
    }, { returnDocument: 'after', runValidators: true });

    if (!rotated) return invalidSessionResponse(res);

    setRefreshCookie(res, nextRefreshToken, nextExpiresAt);
    return res.status(200).json({
      success: true,
      message: 'Session refreshed',
      data: { accessToken, user: toSafeUserProfile(user) },
    });
  } catch {
    return res.status(503).json({
      success: false,
      message: 'Authentication is temporarily unavailable',
      errors: [],
    });
  }
}

export async function logout(req, res) {
  const refreshToken = req.cookies?.[AUTH_CONFIG.cookie.name];
  if (refreshToken) {
    try {
      const now = new Date();
      await AuthSession.updateOne({
        refreshTokenHash: hashRefreshToken(refreshToken),
        revokedAt: null,
      }, {
        $set: { revokedAt: now, revokedReason: 'LOGOUT' },
      });
    } catch {
      clearRefreshCookie(res);
      return res.status(503).json({
        success: false,
        message: 'Unable to complete logout right now',
        errors: [],
      });
    }
  }

  clearRefreshCookie(res);
  return res.status(200).json({ success: true, message: 'Logged out', data: null });
}

export async function logoutAll(req, res) {
  try {
    await AuthSession.updateMany({ user: req.auth.userId, revokedAt: null }, {
      $set: { revokedAt: new Date(), revokedReason: 'LOGOUT_ALL' },
    });
    clearRefreshCookie(res);
    return res.status(200).json({ success: true, message: 'Logged out of all sessions', data: null });
  } catch {
    return res.status(503).json({
      success: false,
      message: 'Unable to complete logout right now',
      errors: [],
    });
  }
}
