import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const configUrl = new URL('../src/config/emailConfig.js', import.meta.url).href;
let importCounter = 0;

async function importEmailConfig(environment) {
  const names = [
    'NODE_ENV', 'EMAIL_PROVIDER', 'EMAIL_VERIFICATION_TOKEN_TTL', 'EMAIL_VERIFICATION_URL',
    'PASSWORD_RESET_TOKEN_TTL', 'PASSWORD_RESET_URL', 'CLIENT_URL', 'SMTP_HOST', 'SMTP_PORT',
    'SMTP_SECURE', 'SMTP_USER', 'SMTP_PASSWORD', 'EMAIL_FROM',
  ];
  const previous = new Map(names.map((name) => [name, process.env[name]]));
  for (const name of names) delete process.env[name];
  Object.assign(process.env, environment);

  try {
    return await import(`${configUrl}?email-config-test=${importCounter++}`);
  } finally {
    for (const [name, value] of previous) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
}

describe('Email provider configuration', () => {
  it('defaults to the development adapter outside production', async () => {
    const { EMAIL_CONFIG } = await importEmailConfig({ NODE_ENV: 'development' });
    assert.equal(EMAIL_CONFIG.provider, 'development');
    assert.equal(EMAIL_CONFIG.tokenExpiresIn, '24h');
  });

  it('does not allow the development adapter in production', async () => {
    await assert.rejects(
      importEmailConfig({ NODE_ENV: 'production', EMAIL_PROVIDER: 'development' }),
      /development email adapter cannot be used in production/,
    );
  });

  it('requires production SMTP credentials and an HTTPS verification URL', async () => {
    await assert.rejects(
      importEmailConfig({
        NODE_ENV: 'production',
        EMAIL_PROVIDER: 'smtp',
        SMTP_HOST: 'smtp.example.test',
        SMTP_USER: 'service-user',
        SMTP_PASSWORD: 'secret-for-test-only',
        EMAIL_FROM: 'GIVEAWAY <verify@example.test>',
        EMAIL_VERIFICATION_URL: 'http://app.example.test/verify-email',
      }),
      /EMAIL_VERIFICATION_URL must use HTTPS in production/,
    );
  });

  it('accepts configured production SMTP and a custom token lifetime', async () => {
    const { EMAIL_CONFIG } = await importEmailConfig({
      NODE_ENV: 'production',
      EMAIL_PROVIDER: 'smtp',
      SMTP_HOST: 'smtp.example.test',
      SMTP_PORT: '465',
      SMTP_USER: 'service-user',
      SMTP_PASSWORD: 'secret-for-test-only',
      EMAIL_FROM: 'GIVEAWAY <verify@example.test>',
      EMAIL_VERIFICATION_URL: 'https://app.example.test/verify-email',
      PASSWORD_RESET_URL: 'https://app.example.test/reset-password',
      EMAIL_VERIFICATION_TOKEN_TTL: '30m',
      PASSWORD_RESET_TOKEN_TTL: '45m',
    });
    assert.equal(EMAIL_CONFIG.provider, 'smtp');
    assert.equal(EMAIL_CONFIG.smtp.secure, true);
    assert.equal(EMAIL_CONFIG.tokenExpiresMs, 30 * 60 * 1000);
    assert.equal(EMAIL_CONFIG.passwordResetTokenExpiresMs, 45 * 60 * 1000);
  });
});
