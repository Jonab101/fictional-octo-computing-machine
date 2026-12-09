import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../src/app.js';
import { AUTH_CONFIG } from '../src/config/authConfig.js';
import AuthSession from '../src/models/AuthSession.js';
import User from '../src/models/User.js';
import { hashRefreshToken } from '../src/utils/authTokens.js';

const TEST_DATABASE_URI = 'mongodb://127.0.0.1:27017/giveaway_registration_test';
const TEST_PASSWORD = 'correct-test-password';
const ownedUserIds = new Set();
let emailCounter = 0;
let connected = false;

function uniqueEmail() {
  return `auth-flow-${Date.now()}-${emailCounter++}@example.test`;
}

async function createTestUser({ accountStatus = 'ACTIVE' } = {}) {
  const email = uniqueEmail();
  const user = await User.create({
    firstName: 'Test',
    lastName: 'Account',
    email,
    phoneNumber: '+234 801 234 5678',
    dateOfBirth: new Date('1990-01-01T00:00:00.000Z'),
    passwordHash: await bcrypt.hash(TEST_PASSWORD, 4),
    accountStatus,
  });
  ownedUserIds.add(user._id.toString());
  return user;
}

async function login(user, password = TEST_PASSWORD) {
  return request(app)
    .post('/api/v1/auth/login')
    .send({ email: user.email, password });
}

function refreshCookie(response) {
  const header = refreshCookieHeader(response);
  return header.split(';', 1)[0];
}

function refreshCookieHeader(response) {
  const header = response.headers['set-cookie']?.find((value) => value.startsWith(`${AUTH_CONFIG.cookie.name}=`));
  assert.ok(header, 'expected refresh cookie');
  return header;
}

function tokenFromCookie(cookie) {
  return cookie.slice(cookie.indexOf('=') + 1);
}

async function sessionFor(user) {
  return AuthSession.findOne({ user: user._id }).select('+refreshTokenHash');
}

describe('Authentication sessions and profile', () => {
  before(async () => {
    await mongoose.connect(TEST_DATABASE_URI, { serverSelectionTimeoutMS: 3000 });
    connected = true;
    await Promise.all([User.init(), AuthSession.init()]);
  });

  after(async () => {
    if (!connected) return;
    if (ownedUserIds.size) {
      const userIds = [...ownedUserIds];
      await AuthSession.deleteMany({ user: { $in: userIds } });
      await User.deleteMany({ _id: { $in: userIds } });
    }
    await mongoose.disconnect();
  });

  it('logs in, returns a short-lived access token, and stores only a refresh hash', async () => {
    const user = await createTestUser();
    const response = await login(user);

    assert.equal(response.status, 200);
    assert.equal(response.body.success, true);
    assert.equal(typeof response.body.data.accessToken, 'string');
    const claims = jwt.verify(response.body.data.accessToken, AUTH_CONFIG.accessSecret, {
      issuer: AUTH_CONFIG.issuer,
      audience: AUTH_CONFIG.audience,
    });
    assert.ok(claims.exp > claims.iat);
    assert.equal(typeof claims.sid, 'string');
    assert.ok(claims.exp - claims.iat <= Math.ceil(AUTH_CONFIG.accessExpiresMs / 1000));

    const fullCookieHeader = refreshCookieHeader(response);
    const cookie = fullCookieHeader.split(';', 1)[0];
    const rawRefreshToken = tokenFromCookie(cookie);
    assert.match(fullCookieHeader, /HttpOnly/i);
    assert.match(fullCookieHeader, /SameSite=Lax/i);
    assert.doesNotMatch(JSON.stringify(response.body), new RegExp(rawRefreshToken));
    const session = await sessionFor(user);
    assert.ok(session);
    assert.notEqual(session.refreshTokenHash, rawRefreshToken);
    assert.equal(session.refreshTokenHash, hashRefreshToken(rawRefreshToken));
  });

  it('uses the same generic error for a wrong password and an unknown email', async () => {
    const user = await createTestUser();
    const wrongPassword = await login(user, 'incorrect-password');
    const unknownEmail = await request(app).post('/api/v1/auth/login').send({
      email: uniqueEmail(),
      password: TEST_PASSWORD,
    });

    assert.equal(wrongPassword.status, 401);
    assert.equal(unknownEmail.status, 401);
    assert.equal(wrongPassword.body.message, unknownEmail.body.message);
  });

  it('rejects suspended accounts with the generic authentication response', async () => {
    const user = await createTestUser({ accountStatus: 'SUSPENDED' });
    const response = await login(user);
    assert.equal(response.status, 401);
    assert.equal(response.body.message, 'Invalid email or password');
  });

  it('rejects an access token after its account is suspended', async () => {
    const user = await createTestUser();
    const signedIn = await login(user);
    await User.updateOne({ _id: user._id }, { $set: { accountStatus: 'SUSPENDED' } });
    const response = await request(app)
      .get('/api/v1/users/me')
      .set('Authorization', `Bearer ${signedIn.body.data.accessToken}`);
    assert.equal(response.status, 401);
    assert.ok((await sessionFor(user)).revokedAt);
  });

  it('revokes refresh sessions when the associated account is disallowed', async () => {
    const user = await createTestUser();
    const signedIn = await login(user);
    await User.updateOne({ _id: user._id }, { $set: { accountStatus: 'CLOSED' } });
    const response = await request(app)
      .post('/api/v1/auth/refresh')
      .set('Cookie', refreshCookie(signedIn));

    assert.equal(response.status, 401);
    assert.equal(await AuthSession.countDocuments({ user: user._id, revokedAt: null }), 0);
  });

  it('rejects malformed login bodies without revealing account state', async () => {
    const response = await request(app).post('/api/v1/auth/login').send({ email: 'bad', password: '' });
    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
  });

  it('authenticates a valid access token for the protected profile', async () => {
    const user = await createTestUser();
    const signedIn = await login(user);
    const response = await request(app)
      .get('/api/v1/users/me')
      .set('Authorization', `Bearer ${signedIn.body.data.accessToken}`);
    assert.equal(response.status, 200);
    assert.equal(response.body.data.user.email, user.email);
  });

  it('rejects invalid and expired access tokens', async () => {
    const user = await createTestUser();
    const invalid = await request(app).get('/api/v1/users/me').set('Authorization', 'Bearer invalid.token.value');
    const expiredToken = jwt.sign({ sid: new mongoose.Types.ObjectId().toString() }, AUTH_CONFIG.accessSecret, {
      subject: user._id.toString(),
      expiresIn: '-1s',
      issuer: AUTH_CONFIG.issuer,
      audience: AUTH_CONFIG.audience,
    });
    const expired = await request(app)
      .get('/api/v1/users/me')
      .set('Authorization', `Bearer ${expiredToken}`);

    assert.equal(invalid.status, 401);
    assert.equal(expired.status, 401);
  });

  it('requires authentication for the current profile endpoint', async () => {
    const response = await request(app).get('/api/v1/users/me');
    assert.equal(response.status, 401);
  });

  it('returns a safe profile without date of birth, credentials, role, or internal statuses', async () => {
    const user = await createTestUser();
    const signedIn = await login(user);
    const response = await request(app)
      .get('/api/v1/users/me')
      .set('Authorization', `Bearer ${signedIn.body.data.accessToken}`);

    assert.equal(response.status, 200);
    const safeUser = response.body.data.user;
    for (const field of [
      'passwordHash', 'dateOfBirth', 'role', 'accountStatus', 'emailVerified', 'phoneVerified',
      'identityVerificationStatus', 'recipientEligibilityStatus', 'totalGiven', 'totalReceived',
      'lastReceivedAt', 'refreshToken',
    ]) assert.equal(Object.hasOwn(safeUser, field), false, `${field} must not be returned`);
  });

  it('rotates refresh credentials and rejects reuse of the old token', async () => {
    const user = await createTestUser();
    const signedIn = await login(user);
    const oldCookie = refreshCookie(signedIn);
    const oldToken = tokenFromCookie(oldCookie);

    const refreshed = await request(app).post('/api/v1/auth/refresh').set('Cookie', oldCookie);
    assert.equal(refreshed.status, 200);
    const newCookie = refreshCookie(refreshed);
    const newToken = tokenFromCookie(newCookie);
    assert.notEqual(newToken, oldToken);
    assert.equal((await sessionFor(user)).refreshTokenHash, hashRefreshToken(newToken));

    const reused = await request(app).post('/api/v1/auth/refresh').set('Cookie', oldCookie);
    assert.equal(reused.status, 401);
  });

  it('rejects expired and revoked refresh sessions', async () => {
    const expiredUser = await createTestUser();
    const expiredLogin = await login(expiredUser);
    await AuthSession.updateOne({ user: expiredUser._id }, { $set: { expiresAt: new Date(Date.now() - 1000) } });
    const expired = await request(app).post('/api/v1/auth/refresh').set('Cookie', refreshCookie(expiredLogin));

    const revokedUser = await createTestUser();
    const revokedLogin = await login(revokedUser);
    await AuthSession.updateOne({ user: revokedUser._id }, {
      $set: { revokedAt: new Date(), revokedReason: 'LOGOUT' },
    });
    const revoked = await request(app).post('/api/v1/auth/refresh').set('Cookie', refreshCookie(revokedLogin));

    assert.equal(expired.status, 401);
    assert.equal(revoked.status, 401);
  });

  it('logs out the current refresh session and clears the cookie', async () => {
    const user = await createTestUser();
    const signedIn = await login(user);
    const cookie = refreshCookie(signedIn);
    const response = await request(app).post('/api/v1/auth/logout').set('Cookie', cookie);

    assert.equal(response.status, 200);
    assert.match(response.headers['set-cookie'][0], /Expires=Thu, 01 Jan 1970/i);
    const session = await sessionFor(user);
    assert.ok(session.revokedAt);
    assert.equal(session.revokedReason, 'LOGOUT');
    assert.equal((await request(app).post('/api/v1/auth/refresh').set('Cookie', cookie)).status, 401);
    assert.equal((await request(app)
      .get('/api/v1/users/me')
      .set('Authorization', `Bearer ${signedIn.body.data.accessToken}`)).status, 401);
  });

  it('revokes every session in logout-all for the authenticated user', async () => {
    const user = await createTestUser();
    const firstLogin = await login(user);
    const secondLogin = await login(user);
    assert.equal(await AuthSession.countDocuments({ user: user._id, revokedAt: null }), 2);

    const response = await request(app)
      .post('/api/v1/auth/logout-all')
      .set('Authorization', `Bearer ${firstLogin.body.data.accessToken}`)
      .set('Cookie', refreshCookie(secondLogin));

    assert.equal(response.status, 200);
    assert.equal(await AuthSession.countDocuments({ user: user._id, revokedAt: null }), 0);
    assert.equal((await request(app)
      .get('/api/v1/users/me')
      .set('Authorization', `Bearer ${firstLogin.body.data.accessToken}`)).status, 401);
    assert.equal((await request(app).post('/api/v1/auth/refresh').set('Cookie', refreshCookie(firstLogin))).status, 401);
  });

  it('supports multiple active sessions for one user', async () => {
    const user = await createTestUser();
    const first = await login(user);
    const second = await login(user);
    assert.equal(first.status, 200);
    assert.equal(second.status, 200);
    assert.equal(await AuthSession.countDocuments({ user: user._id, revokedAt: null }), 2);
  });

  it('allows only one of two concurrent refresh attempts to rotate the same token', async () => {
    const user = await createTestUser();
    const signedIn = await login(user);
    const cookie = refreshCookie(signedIn);
    const [first, second] = await Promise.all([
      request(app).post('/api/v1/auth/refresh').set('Cookie', cookie),
      request(app).post('/api/v1/auth/refresh').set('Cookie', cookie),
    ]);

    assert.deepEqual([first.status, second.status].sort(), [200, 401]);
    assert.equal(await AuthSession.countDocuments({ user: user._id, revokedAt: null }), 1);
    assert.equal((await request(app).post('/api/v1/auth/refresh').set('Cookie', cookie)).status, 401);
  });

  it('rejects browser auth operations from origins outside the configured allowlist', async () => {
    const response = await request(app)
      .post('/api/v1/auth/refresh')
      .set('Origin', 'https://untrusted.example')
      .set('Cookie', `${AUTH_CONFIG.cookie.name}=not-a-valid-token`);
    assert.equal(response.status, 403);
  });
});
