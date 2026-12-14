import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../src/app.js';
import EmailVerificationToken from '../src/models/EmailVerificationToken.js';
import User from '../src/models/User.js';
import { createEmailVerificationService, hashEmailVerificationToken } from '../src/services/emailVerificationService.js';

const TEST_DATABASE_URI = 'mongodb://127.0.0.1:27017/giveaway_registration_test';
const ownedUserIds = new Set();
let emailCounter = 0;
let connected = false;

function testEmail() {
  return `verification-${Date.now()}-${emailCounter++}@example.test`;
}

async function createTestUser({ emailVerified = false } = {}) {
  const user = await User.create({
    firstName: 'Email',
    lastName: 'Verification',
    email: testEmail(),
    phoneNumber: '+234 801 234 5678',
    dateOfBirth: new Date('1990-01-01T00:00:00.000Z'),
    passwordHash: 'test-only-hash-value',
    emailVerified,
  });
  ownedUserIds.add(user._id.toString());
  return user;
}

function tokenFromLink(url) {
  assert.equal(typeof url, 'string');
  return new URL(url).searchParams.get('token');
}

async function issueToken(user) {
  const result = await createEmailVerificationService().issue(user);
  assert.equal(result.sent, true);
  return tokenFromLink(result.developmentVerificationUrl);
}

describe('Email verification', () => {
  before(async () => {
    await mongoose.connect(TEST_DATABASE_URI, { serverSelectionTimeoutMS: 3000 });
    connected = true;
    await Promise.all([User.init(), EmailVerificationToken.init()]);
  });

  after(async () => {
    if (!connected) return;
    if (ownedUserIds.size) {
      const userIds = [...ownedUserIds];
      await EmailVerificationToken.deleteMany({ user: { $in: userIds } });
      await User.deleteMany({ _id: { $in: userIds } });
    }
    await mongoose.disconnect();
  });

  it('verifies email and atomically consumes the token', async () => {
    const user = await createTestUser();
    const rawToken = await issueToken(user);
    const stored = await EmailVerificationToken.findOne({ user: user._id }).select('+tokenHash');
    assert.equal(stored.tokenHash, hashEmailVerificationToken(rawToken));
    assert.notEqual(stored.tokenHash, rawToken);

    const response = await request(app).post('/api/v1/auth/verify-email').send({ token: rawToken });
    assert.equal(response.status, 200);
    assert.equal((await User.findById(user._id)).emailVerified, true);
    assert.ok((await EmailVerificationToken.findById(stored._id)).usedAt);
  });

  it('rejects an invalid token', async () => {
    const response = await request(app).post('/api/v1/auth/verify-email').send({ token: 'A'.repeat(43) });
    assert.equal(response.status, 400);
    assert.equal(response.body.message, 'Verification token is invalid or expired');
  });

  it('rejects an expired token', async () => {
    const user = await createTestUser();
    const rawToken = await issueToken(user);
    await EmailVerificationToken.updateOne(
      { user: user._id },
      { $set: { expiresAt: new Date(Date.now() - 1000) } },
    );
    const response = await request(app).post('/api/v1/auth/verify-email').send({ token: rawToken });
    assert.equal(response.status, 400);
    assert.equal((await User.findById(user._id)).emailVerified, false);
  });

  it('rejects reuse of a consumed token', async () => {
    const user = await createTestUser();
    const rawToken = await issueToken(user);
    assert.equal((await request(app).post('/api/v1/auth/verify-email').send({ token: rawToken })).status, 200);
    assert.equal((await request(app).post('/api/v1/auth/verify-email').send({ token: rawToken })).status, 400);
  });

  it('does not issue another verification token for an already verified account', async () => {
    const user = await createTestUser({ emailVerified: true });
    const before = await request(app).post('/api/v1/auth/resend-verification').send({ email: user.email });
    assert.equal(before.status, 200);
    assert.equal(before.body.message, 'If the account exists and needs verification, a verification email has been sent.');
    assert.equal(Object.hasOwn(before.body.data, 'developmentVerificationUrl'), false);
    assert.equal(await EmailVerificationToken.findOne({ user: user._id }), null);
  });

  it('resend replaces the prior token and accepts only the latest link', async () => {
    const user = await createTestUser();
    const oldToken = await issueToken(user);
    const response = await request(app)
      .post('/api/v1/auth/resend-verification')
      .send({ email: user.email.toUpperCase() });

    assert.equal(response.status, 200);
    assert.equal(response.body.message, 'If the account exists and needs verification, a verification email has been sent.');
    const newToken = tokenFromLink(response.body.data.developmentVerificationUrl);
    assert.notEqual(newToken, oldToken);
    assert.equal(
      (await EmailVerificationToken.findOne({ user: user._id }).select('+tokenHash')).tokenHash,
      hashEmailVerificationToken(newToken),
    );
    assert.equal((await request(app).post('/api/v1/auth/verify-email').send({ token: oldToken })).status, 400);
    assert.equal((await request(app).post('/api/v1/auth/verify-email').send({ token: newToken })).status, 200);
  });

  it('keeps the User and hashed token when email delivery fails', async () => {
    const user = await createTestUser();
    const failingService = createEmailVerificationService({
      mailer: {
        provider: 'smtp',
        async sendVerificationEmail() {
          throw new Error('provider failure containing a secret');
        },
      },
    });
    const result = await failingService.issue(user);

    assert.deepEqual(result, { sent: false });
    assert.ok(await User.exists({ _id: user._id, emailVerified: false }));
    const stored = await EmailVerificationToken.findOne({ user: user._id }).select('+tokenHash');
    assert.ok(stored);
    assert.match(stored.tokenHash, /^[a-f0-9]{64}$/);
  });

  it('never returns a verification URL from a production email service', async () => {
    const user = await createTestUser();
    const productionService = createEmailVerificationService({
      config: {
        isProduction: true,
        tokenExpiresMs: 60_000,
        verificationUrl: 'https://app.example.test/verify-email',
      },
      mailer: {
        provider: 'smtp',
        async sendVerificationEmail() {
          return { verificationUrl: 'https://app.example.test/verify-email?token=secret-token' };
        },
      },
    });

    const result = await productionService.issue(user);
    assert.deepEqual(result, { sent: true });
  });

  it('allows only one of two duplicate verification attempts to consume the token', async () => {
    const user = await createTestUser();
    const rawToken = await issueToken(user);
    const results = await Promise.all([
      request(app).post('/api/v1/auth/verify-email').send({ token: rawToken }),
      request(app).post('/api/v1/auth/verify-email').send({ token: rawToken }),
    ]);

    assert.deepEqual(results.map((result) => result.status).sort(), [200, 400]);
    assert.equal((await User.findById(user._id)).emailVerified, true);
  });

  it('rate limits repeated verification resend requests', async () => {
    const responses = [];
    for (let attempt = 0; attempt < 8; attempt += 1) {
      responses.push(await request(app)
        .post('/api/v1/auth/resend-verification')
        .send({ email: 'missing-account@example.test' }));
    }
    assert.ok(responses.some((response) => response.status === 429));
    assert.equal(responses.at(-1).body.message, 'Too many resend attempts; try again later');
  });
});
