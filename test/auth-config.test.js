import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const configUrl = new URL('../src/config/authConfig.js', import.meta.url).href;
let importCounter = 0;

async function importConfigWith(environment) {
  const names = [
    'NODE_ENV', 'JWT_ACCESS_SECRET', 'JWT_ACCESS_EXPIRES_IN', 'REFRESH_TOKEN_EXPIRES_IN',
    'REFRESH_COOKIE_NAME', 'REFRESH_COOKIE_SECURE', 'REFRESH_COOKIE_SAME_SITE',
    'REFRESH_COOKIE_DOMAIN', 'REFRESH_COOKIE_PATH', 'CLIENT_URL',
  ];
  const previous = new Map(names.map((name) => [name, process.env[name]]));

  for (const name of names) delete process.env[name];
  Object.assign(process.env, environment);

  try {
    return await import(`${configUrl}?config-test=${importCounter++}`);
  } finally {
    for (const [name, value] of previous) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
}

describe('Authentication configuration', () => {
  it('requires an explicit JWT access secret in production', async () => {
    await assert.rejects(
      importConfigWith({ NODE_ENV: 'production', JWT_ACCESS_SECRET: '' }),
      /JWT_ACCESS_SECRET must be configured in production/,
    );
  });

  it('forces Secure cookies in production and applies the access lifetime', async () => {
    const { AUTH_CONFIG } = await importConfigWith({
      NODE_ENV: 'production',
      JWT_ACCESS_SECRET: 'a-production-secret-with-at-least-32-bytes',
    });
    assert.equal(AUTH_CONFIG.cookie.secure, true);
    assert.equal(AUTH_CONFIG.accessExpiresIn, '15m');
    assert.equal(AUTH_CONFIG.refreshTokenExpiresIn, '7d');
  });

  it('rejects cross-site cookies unless Secure is enabled', async () => {
    await assert.rejects(
      importConfigWith({ REFRESH_COOKIE_SAME_SITE: 'none', REFRESH_COOKIE_SECURE: 'false' }),
      /SameSite=None requires REFRESH_COOKIE_SECURE=true/,
    );
  });
});
