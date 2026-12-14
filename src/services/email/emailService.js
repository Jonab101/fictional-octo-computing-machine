import { EMAIL_CONFIG } from '../../config/emailConfig.js';
import { createDevelopmentEmailProvider } from './providers/developmentProvider.js';
import { createSmtpEmailProvider } from './providers/smtpProvider.js';

export function createEmailService(provider) {
  return Object.freeze({
    provider: provider.name,
    sendVerificationEmail(message) {
      return provider.sendVerificationEmail(message);
    },
    sendPasswordResetEmail(message) {
      return provider.sendPasswordResetEmail(message);
    },
  });
}

const provider = EMAIL_CONFIG.provider === 'development'
  ? createDevelopmentEmailProvider(EMAIL_CONFIG)
  : createSmtpEmailProvider(EMAIL_CONFIG.smtp);

export const emailService = createEmailService(provider);
