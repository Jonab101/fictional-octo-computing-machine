import bcrypt from 'bcryptjs';
import { randomBytes } from 'node:crypto';
import mongoose from 'mongoose';
import AuthSession from '../models/AuthSession.js';
import EmailVerificationToken from '../models/EmailVerificationToken.js';
import PasswordResetToken from '../models/PasswordResetToken.js';
import User from '../models/User.js';
import { AUTH_CONFIG } from '../config/authConfig.js';
import {
  validateLoginPayload,
  validateForgotPasswordPayload,
  validateRegistrationPayload,
  validateResendVerificationPayload,
  validateResetPasswordPayload,
  validateVerifyEmailPayload,
} from '../validators/authValidator.js';
import {
  createAccessToken,
  createRefreshToken,
  getRefreshExpiry,
  hashRefreshToken,
} from '../utils/authTokens.js';
import { toSafeUserProfile } from '../utils/userResponse.js';
import {
  emailVerificationService,
  hashEmailVerificationToken,
} from '../services/emailVerificationService.js';
import {
  hashPasswordResetToken,
  passwordResetService,
} from '../services/passwordResetService.js';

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
    const verification = await emailVerificationService.issue(user);

    return res.status(201).json({
      success: true,
      message: verification.sent
        ? 'Account registered. Check your email to verify it.'
        : 'Account registered. Verification email could not be delivered; request another email to retry.',
      data: {
        user: toSafeUserProfile(user),
        emailVerificationRequired: true,
        ...(verification.developmentVerificationUrl
          ? { developmentVerificationUrl: verification.developmentVerificationUrl }
          : {}),
      },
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

function invalidVerificationResponse(res) {
  return res.status(400).json({
    success: false,
    message: 'Verification token is invalid or expired',
    errors: [],
  });
}

export async function verifyEmail(req, res) {
  const result = validateVerifyEmailPayload(req.body);
  if (!result.success) return invalidVerificationResponse(res);

  try {
    const now = new Date();
    const token = await EmailVerificationToken.findOneAndUpdate({
      tokenHash: hashEmailVerificationToken(result.data.token),
      usedAt: null,
      expiresAt: { $gt: now },
    }, {
      $set: { usedAt: now },
    }, { returnDocument: 'after' });

    if (!token) return invalidVerificationResponse(res);

    const updated = await User.updateOne(
      { _id: token.user, emailVerified: false },
      { $set: { emailVerified: true } },
    );
    if (updated.modifiedCount === 0) {
      const alreadyVerified = await User.exists({ _id: token.user, emailVerified: true });
      if (!alreadyVerified) return invalidVerificationResponse(res);
    }

    return res.status(200).json({
      success: true,
      message: 'Email verified successfully',
      data: null,
    });
  } catch {
    return res.status(503).json({
      success: false,
      message: 'Email verification is temporarily unavailable',
      errors: [],
    });
  }
}

function resendAcceptedResponse(res, developmentVerificationUrl) {
  return res.status(200).json({
    success: true,
    message: 'If the account exists and needs verification, a verification email has been sent.',
    data: {
      ...(developmentVerificationUrl ? { developmentVerificationUrl } : {}),
    },
  });
}

export async function resendVerification(req, res) {
  const result = validateResendVerificationPayload(req.body);
  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: 'A valid email address is required',
      errors: formatValidationErrors(result.error.issues),
    });
  }

  try {
    const user = await User.findOne({ email: result.data.email }).select('_id email emailVerified');
    if (!user || user.emailVerified) return resendAcceptedResponse(res);

    const verification = await emailVerificationService.issue(user);
    return resendAcceptedResponse(res, verification.developmentVerificationUrl);
  } catch {
    // Keep the response identical for missing users and delivery/storage failures.
    return resendAcceptedResponse(res);
  }
}

function forgotPasswordAcceptedResponse(res, developmentPasswordResetUrl) {
  return res.status(200).json({
    success: true,
    message: 'If an eligible account exists for that email, password reset instructions have been sent.',
    data: {
      ...(developmentPasswordResetUrl ? { developmentPasswordResetUrl } : {}),
    },
  });
}

export async function forgotPassword(req, res) {
  const result = validateForgotPasswordPayload(req.body);
  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: 'A valid email address is required',
      errors: formatValidationErrors(result.error.issues),
    });
  }

  try {
    const user = await User.findOne({
      email: result.data.email,
      emailVerified: true,
      accountStatus: 'ACTIVE',
    }).select('_id email');
    if (!user) return forgotPasswordAcceptedResponse(res);

    const delivery = await passwordResetService.issue(user);
    return forgotPasswordAcceptedResponse(res, delivery.developmentPasswordResetUrl);
  } catch {
    // Keep account lookup and email/storage errors indistinguishable to callers.
    return forgotPasswordAcceptedResponse(res);
  }
}

function invalidPasswordResetResponse(res) {
  return res.status(400).json({
    success: false,
    message: 'Password reset token is invalid or expired',
    errors: [],
  });
}

class InvalidPasswordResetTokenError extends Error {}

export async function resetPassword(req, res) {
  const result = validateResetPasswordPayload(req.body);
  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: 'Password reset details are invalid',
      errors: formatValidationErrors(result.error.issues),
    });
  }

  let session;
  try {
    const tokenHash = hashPasswordResetToken(result.data.token);
    session = await mongoose.startSession();
    await session.withTransaction(async () => {
      const candidate = await PasswordResetToken.findOne({
        tokenHash,
        usedAt: null,
        expiresAt: { $gt: new Date() },
      }).select('_id user').session(session).lean();
      if (!candidate) throw new InvalidPasswordResetTokenError();

      const user = await User.findOne({
        _id: candidate.user,
        emailVerified: true,
        accountStatus: 'ACTIVE',
      }).select('_id').session(session).lean();
      if (!user) throw new InvalidPasswordResetTokenError();

      const passwordHash = await bcrypt.hash(result.data.password, BCRYPT_ROUNDS);
      const resetAt = new Date();
      const consumed = await PasswordResetToken.findOneAndUpdate({
        _id: candidate._id,
        tokenHash,
        usedAt: null,
        expiresAt: { $gt: resetAt },
      }, {
        $set: { usedAt: resetAt },
      }, { returnDocument: 'after', session }).lean();
      if (!consumed) throw new InvalidPasswordResetTokenError();

      const updated = await User.updateOne({
        _id: consumed.user,
        emailVerified: true,
        accountStatus: 'ACTIVE',
      }, { $set: { passwordHash } }, { session });
      if (updated.modifiedCount !== 1) throw new InvalidPasswordResetTokenError();

      await AuthSession.updateMany({ user: consumed.user, revokedAt: null }, {
        $set: { revokedAt: resetAt, revokedReason: 'PASSWORD_RESET' },
      }, { session });
      await PasswordResetToken.updateMany({
        user: consumed.user,
        _id: { $ne: consumed._id },
        usedAt: null,
      }, { $set: { usedAt: resetAt } }, { session });
    });

    res.clearCookie(AUTH_CONFIG.cookie.name, AUTH_CONFIG.cookie);
    return res.status(200).json({
      success: true,
      message: 'Password reset successful. Please log in with your new password.',
      data: null,
    });
  } catch (error) {
    if (error instanceof InvalidPasswordResetTokenError) {
      return invalidPasswordResetResponse(res);
    }
    return res.status(503).json({
      success: false,
      message: 'Password reset is temporarily unavailable',
      errors: [],
    });
  } finally {
    if (session) {
      try {
        await session.endSession();
      } catch {
        // Do not replace the committed transaction response with cleanup errors.
      }
    }
  }
}
