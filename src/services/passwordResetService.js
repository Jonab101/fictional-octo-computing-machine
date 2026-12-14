import { createHash, randomBytes } from 'node:crypto';
import PasswordResetToken from '../models/PasswordResetToken.js';
import { EMAIL_CONFIG } from '../config/emailConfig.js';
import { emailService } from './email/emailService.js';

function hashToken(token) {
  return createHash('sha256').update(token, 'utf8').digest('hex');
}

async function replaceToken(TokenModel, userId, tokenHash, expiresAt) {
  const update = { tokenHash, expiresAt, usedAt: null };
  try {
    return await TokenModel.findOneAndUpdate(
      { user: userId },
      { $set: update },
      { upsert: true, returnDocument: 'after', runValidators: true, setDefaultsOnInsert: true },
    );
  } catch (error) {
    if (error?.code !== 11000) throw error;
    return TokenModel.findOneAndUpdate(
      { user: userId },
      { $set: update },
      { returnDocument: 'after', runValidators: true },
    );
  }
}

export function createPasswordResetService({
  TokenModel = PasswordResetToken,
  mailer = emailService,
  config = EMAIL_CONFIG,
} = {}) {
  return Object.freeze({
    async issue(user) {
      const token = randomBytes(32).toString('base64url');
      const expiresAt = new Date(Date.now() + config.passwordResetTokenExpiresMs);
      await replaceToken(TokenModel, user._id, hashToken(token), expiresAt);

      try {
        const delivery = await mailer.sendPasswordResetEmail({
          to: user.email,
          token,
          passwordResetUrl: config.passwordResetUrl,
          expiresAt,
        });
        const developmentPasswordResetUrl = !config.isProduction && mailer.provider === 'development'
          ? delivery?.passwordResetUrl
          : undefined;
        return { sent: true, ...(developmentPasswordResetUrl ? { developmentPasswordResetUrl } : {}) };
      } catch (error) {
        console.error('Password reset email delivery failed', {
          provider: mailer.provider,
          code: typeof error?.code === 'string' ? error.code : 'UNKNOWN',
          command: typeof error?.command === 'string' ? error.command : undefined,
          responseCode: Number.isInteger(error?.responseCode) ? error.responseCode : undefined,
          syscall: typeof error?.syscall === 'string' ? error.syscall : undefined,
        });
        return { sent: false };
      }
    },
  });
}

export const passwordResetService = createPasswordResetService();

export { hashToken as hashPasswordResetToken };
