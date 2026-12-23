import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../src/app.js';
import AuthSession from '../src/models/AuthSession.js';
import PasswordResetToken from '../src/models/PasswordResetToken.js';
import User from '../src/models/User.js';
import {
  createPasswordResetService,
  hashPasswordResetToken,
} from '../src/services/passwordResetService.js';

const TEST_DATABASE_URI = 'mongodb://127.0.0.1:27017/giveaway_registration_test';
const TEST_PASSWORD = 'correct-test-password';
const NEW_PASSWORD = 'new-test-password';
const ownedUserIds = new Set();
let emailCounter = 0;
let requestIpCounter = 1;
let connected = false;

function testEmail() {
  return `password-recovery-${Date.now()}-${emailCounter++}@example.test`;
}

async function createTestUser({ emailVerified = true, accountStatus = 'ACTIVE' } = {}) {
  const user = await User.create({
    firstName: 'Password',
    lastName: 'Recovery',
    email: testEmail(),
    phoneNumber: '+234 801 234 5678',
    dateOfBirth: new Date('1990-01-01T00:00:00.000Z'),
    passwordHash: await bcrypt.hash(TEST_PASSWORD, 4),
    emailVerified,
    accountStatus,
  });
  ownedUserIds.add(user._id.toString());
  return user;
}

function tokenFromLink(url) {
  assert.equal(typeof url, 'string');
  return new URL(url).searchParams.get('token');
}

async function requestReset(email) {
  const ip = `198.51.100.${requestIpCounter++}`;
  return request(app).post('/api/v1/auth/forgot-password').set('X-Forwarded-For', ip).send({ email });
}

async function issueResetToken(user) {
  const response = await requestReset(user.email);
  assert.equal(response.status, 200);
  return tokenFromLink(response.body.data.developmentPasswordResetUrl);
}

async function reset(token, password = NEW_PASSWORD, confirmPassword = password) {
  const ip = `198.51.100.${requestIpCounter++}`;
  return request(app).post('/api/v1/auth/reset-password')
    .set('X-Forwarded-For', ip)
    .send({ token, password, confirmPassword });
}

describe('Password recovery', () => {
  before(async () => {
    app.set('trust proxy', 'loopback');
    await mongoose.connect(process.env.TEST_MONGODB_URI || TEST_DATABASE_URI, { serverSelectionTimeoutMS: 3000 });
    connected = true;
    const hello = await mongoose.connection.db.admin().command({ hello: 1 });
    if (!hello.setName && hello.msg !== 'isdbgrid') {
      throw new Error('Password recovery transaction tests require a MongoDB replica set or sharded deployment; found a standalone server.');
    }
    await Promise.all([User.init(), AuthSession.init(), PasswordResetToken.init()]);
  });

  after(async () => {
    if (!connected) return;
    if (ownedUserIds.size) {
      const userIds = [...ownedUserIds];
      await Promise.all([
        PasswordResetToken.deleteMany({ user: { $in: userIds } }),
        AuthSession.deleteMany({ user: { $in: userIds } }),
        User.deleteMany({ _id: { $in: userIds } }),
      ]);
    }
    await mongoose.disconnect();
  });

  it('sends a reset link for an eligible account and stores only a token hash', async () => {
    const user = await createTestUser();
    const response = await requestReset(user.email.toUpperCase());
    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
    assert.match(response.body.message, /If an eligible account exists/);

    const rawToken = tokenFromLink(response.body.data.developmentPasswordResetUrl);
    assert.match(rawToken, /^[A-Za-z0-9_-]{43}$/);
    const stored = await PasswordResetToken.findOne({ user: user._id }).select('+tokenHash');
    assert.equal(stored.tokenHash, hashPasswordResetToken(rawToken));
    assert.notEqual(stored.tokenHash, rawToken);
    assert.ok(stored.expiresAt > new Date());
  });

  it('returns the same generic response for a nonexistent account', async () => {
    const existing = await createTestUser();
    const present = await requestReset(existing.email);
    const missing = await requestReset('nobody@example.test');
    assert.equal(present.status, 200);
    assert.equal(missing.status, 200);
    assert.equal(present.body.message, missing.body.message);
    assert.deepEqual(missing.body.data, {});
  });

  it('does not issue recovery tokens to unverified or disallowed accounts', async () => {
    const unverified = await createTestUser({ emailVerified: false });
    const suspended = await createTestUser({ accountStatus: 'SUSPENDED' });
    assert.equal((await requestReset(unverified.email)).body.success, true);
    assert.equal((await requestReset(suspended.email)).body.success, true);
    assert.equal(await PasswordResetToken.countDocuments({ user: { $in: [unverified._id, suspended._id] } }), 0);
  });

  it('successfully resets the password and rejects invalid tokens', async () => {
    const user = await createTestUser();
    const token = await issueResetToken(user);
    const response = await reset(token);
    assert.equal(response.status, 200);
    assert.equal(Object.hasOwn(response.body, 'passwordHash'), false);
    assert.equal(Object.hasOwn(response.body.data ?? {}, 'token'), false);

    const refreshedUser = await User.findById(user._id).select('+passwordHash');
    assert.notEqual(refreshedUser.passwordHash, NEW_PASSWORD);
    assert.equal(await bcrypt.compare(NEW_PASSWORD, refreshedUser.passwordHash), true);
    assert.ok((await PasswordResetToken.findOne({ user: user._id })).usedAt);
    assert.equal(await PasswordResetToken.countDocuments({ user: user._id, usedAt: null }), 0);
    assert.equal((await reset('A'.repeat(43))).status, 400);
  });

  it('rejects expired and previously used tokens', async () => {
    const expiredUser = await createTestUser();
    const expiredToken = await issueResetToken(expiredUser);
    await PasswordResetToken.updateOne(
      { user: expiredUser._id },
      { $set: { expiresAt: new Date(Date.now() - 1000) } },
    );
    assert.equal((await reset(expiredToken)).status, 400);

    const usedUser = await createTestUser();
    const usedToken = await issueResetToken(usedUser);
    assert.equal((await reset(usedToken)).status, 200);
    assert.equal((await reset(usedToken)).status, 400);
  });

  it('rejects a mismatched confirmation and a password shorter than 8 characters', async () => {
    const user = await createTestUser();
    const token = await issueResetToken(user);
    assert.equal((await reset(token, NEW_PASSWORD, 'different-password')).status, 400);
    assert.equal((await reset(token, 'short', 'short')).status, 400);
    assert.ok(await PasswordResetToken.findOne({ user: user._id, usedAt: null }));
  });

  it('replaces old reset tokens when a new request is issued', async () => {
    const user = await createTestUser();
    const oldToken = await issueResetToken(user);
    const newToken = await issueResetToken(user);
    assert.notEqual(newToken, oldToken);
    assert.equal((await reset(oldToken)).status, 400);
    assert.equal((await reset(newToken)).status, 200);
  });

  it('revokes existing sessions and makes their refresh credentials unusable', async () => {
    const user = await createTestUser();
    const login = await request(app).post('/api/v1/auth/login')
      .send({ email: user.email, password: TEST_PASSWORD });
    assert.equal(login.status, 200);
    const cookie = login.headers['set-cookie'][0].split(';', 1)[0];
    const token = await issueResetToken(user);
    assert.equal((await reset(token)).status, 200);

    assert.equal(await AuthSession.countDocuments({ user: user._id, revokedAt: null }), 0);
    assert.equal(await AuthSession.countDocuments({ user: user._id, revokedReason: 'PASSWORD_RESET' }), 1);
    assert.equal((await request(app).post('/api/v1/auth/refresh').set('Cookie', cookie)).status, 401);
    assert.equal((await request(app).get('/api/v1/users/me')
      .set('Authorization', `Bearer ${login.body.data.accessToken}`)).status, 401);
  });

  async function assertFailedResetRollsBack(Model, method) {
    const user = await createTestUser();
    const login = await request(app).post('/api/v1/auth/login')
      .send({ email: user.email, password: TEST_PASSWORD });
    assert.equal(login.status, 200);
    const token = await issueResetToken(user);
    const sessionBefore = await AuthSession.findOne({ user: user._id, revokedAt: null }).lean();
    const userBefore = await User.findById(user._id).select('+passwordHash').lean();
    const tokenBefore = await PasswordResetToken.findOne({ user: user._id }).lean();

    const original = Model[method];
    Model[method] = async function (...args) {
      await original.apply(this, args);
      throw new Error('injected transaction operation failure');
    };
    let response;
    try {
      response = await reset(token);
    } finally {
      Model[method] = original;
    }

    assert.equal(response.status, 503);
    const userAfter = await User.findById(user._id).select('+passwordHash').lean();
    const tokenAfter = await PasswordResetToken.findById(tokenBefore._id).lean();
    const sessionAfter = await AuthSession.findById(sessionBefore._id).lean();
    assert.equal(userAfter.passwordHash, userBefore.passwordHash);
    assert.equal(tokenAfter.usedAt, null);
    assert.equal(sessionAfter.revokedAt, null);
  }

  it('rolls back token and session writes when the password update fails', async () => {
    await assertFailedResetRollsBack(User, 'updateOne');
  });

  it('rolls back password and session writes when token consumption fails', async () => {
    await assertFailedResetRollsBack(PasswordResetToken, 'findOneAndUpdate');
  });

  it('rolls back password and token writes when session revocation fails', async () => {
    await assertFailedResetRollsBack(AuthSession, 'updateMany');
  });

  it('rolls back password, token consumption, and session writes when other-token invalidation fails', async () => {
    await assertFailedResetRollsBack(PasswordResetToken, 'updateMany');
  });

  it('allows only one concurrent attempt to consume a reset token', async () => {
    const user = await createTestUser();
    const token = await issueResetToken(user);
    const results = await Promise.all([reset(token), reset(token)]);
    assert.deepEqual(results.map((result) => result.status).sort(), [200, 400]);
  });

  it('keeps the token hash when email delivery fails so a later request can replace it', async () => {
    const user = await createTestUser();
    const service = createPasswordResetService({
      mailer: {
        provider: 'smtp',
        async sendPasswordResetEmail() {
          const error = new Error('provider failure');
          error.code = 'ETEST';
          throw error;
        },
      },
    });
    const result = await service.issue(user);
    assert.deepEqual(result, { sent: false });
    const stored = await PasswordResetToken.findOne({ user: user._id }).select('+tokenHash');
    assert.match(stored.tokenHash, /^[a-f0-9]{64}$/);
  });

  it('rate limits forgot-password requests', async () => {
    const responses = [];
    for (let attempt = 0; attempt < 8; attempt += 1) {
      responses.push(await request(app).post('/api/v1/auth/forgot-password')
        .set('X-Forwarded-For', '198.51.100.250')
        .send({ email: `missing-${attempt}@example.test` }));
    }
    assert.ok(responses.some((response) => response.status === 429));
    assert.equal(responses.at(-1).body.message, 'Too many password recovery requests; try again later');
  });

  it('rate limits reset-password attempts', async () => {
    const responses = [];
    for (let attempt = 0; attempt < 12; attempt += 1) {
      responses.push(await request(app).post('/api/v1/auth/reset-password')
        .set('X-Forwarded-For', '198.51.100.251')
        .send({ token: 'A'.repeat(43), password: NEW_PASSWORD, confirmPassword: NEW_PASSWORD }));
    }
    assert.ok(responses.some((response) => response.status === 429));
    assert.equal(responses.at(-1).body.message, 'Too many password reset attempts; try again later');
  });
});
