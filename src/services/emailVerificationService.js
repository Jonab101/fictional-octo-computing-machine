import { createHash, randomBytes } from 'node:crypto';
import EmailVerificationToken from '../models/EmailVerificationToken.js';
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
    // Concurrent first-time upserts are serialized by the unique user index.
    if (error?.code !== 11000) throw error;
    return TokenModel.findOneAndUpdate(
      { user: userId },
      { $set: update },
      { returnDocument: 'after', runValidators: true },
    );
  }
}

export function createEmailVerificationService({
  TokenModel = EmailVerificationToken,
  mailer = emailService,
  config = EMAIL_CONFIG,
} = {}) {
  return Object.freeze({
    async issue(user) {
      const token = randomBytes(32).toString('base64url');
      const expiresAt = new Date(Date.now() + config.tokenExpiresMs);
      await replaceToken(TokenModel, user._id, hashToken(token), expiresAt);

      try {
        const delivery = await mailer.sendVerificationEmail({
          to: user.email,
          token,
          verificationUrl: config.verificationUrl,
          expiresAt,
        });
        const developmentVerificationUrl = !config.isProduction && mailer.provider === 'development'
          ? delivery?.verificationUrl
          : undefined;
        return { sent: true, ...(developmentVerificationUrl ? { developmentVerificationUrl } : {}) };
      } catch (error) {
        // Keep the user and token so the generic resend endpoint can retry.
        // Log only transport diagnostics; never log recipients, tokens, or SMTP replies.
        console.error('Verification email delivery failed', {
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

export const emailVerificationService = createEmailVerificationService();

export { hashToken as hashEmailVerificationToken };
