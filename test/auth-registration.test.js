import assert from 'node:assert/strict';
import { after, before, describe, it } from 'node:test';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import request from 'supertest';
import app from '../src/app.js';
import EmailVerificationToken from '../src/models/EmailVerificationToken.js';
import User from '../src/models/User.js';
import { hashEmailVerificationToken } from '../src/services/emailVerificationService.js';

// This URI is deliberately isolated from the application's normal database.
const TEST_DATABASE_URI = 'mongodb://127.0.0.1:27017/giveaway_registration_test';
const registeredEmails = new Set();
let emailCounter = 0;
let connected = false;

const makeEmail = (label = 'test') => `registration-${label}-${Date.now()}-${emailCounter++}@example.test`;

function dateAtAge(age) {
  const today = new Date();
  return new Date(Date.UTC(
    today.getUTCFullYear() - age,
    today.getUTCMonth(),
    today.getUTCDate(),
  )).toISOString().slice(0, 10);
}

function registrationBody(overrides = {}) {
  return {
    firstName: 'Ada',
    lastName: 'Lovelace',
    email: makeEmail(),
    phoneNumber: '+234 801 234 5678',
    dateOfBirth: '1990-12-10',
    password: 'secure-test-passphrase',
    confirmPassword: 'secure-test-passphrase',
    ...overrides,
  };
}

async function postRegistration(body) {
  if (typeof body.email === 'string') registeredEmails.add(body.email.trim().toLowerCase());
  return request(app).post('/api/v1/auth/register').send(body);
}

describe('POST /api/v1/auth/register', () => {
  before(async () => {
    await mongoose.connect(TEST_DATABASE_URI, { serverSelectionTimeoutMS: 3000 });
    connected = true;
    await Promise.all([User.init(), EmailVerificationToken.init()]);
  });

  after(async () => {
    if (!connected) return;
    if (registeredEmails.size) {
      const users = await User.find({ email: { $in: [...registeredEmails] } }).select('_id').lean();
      await EmailVerificationToken.deleteMany({ user: { $in: users.map((user) => user._id) } });
      await User.deleteMany({ email: { $in: [...registeredEmails] } });
    }
    await mongoose.disconnect();
  });

  it('registers an individual with default account type and safe defaults', async () => {
    const body = registrationBody();
    const response = await postRegistration(body);

    assert.equal(response.status, 201);
    assert.equal(response.body.success, true);
    assert.equal(response.body.data.user.accountType, 'INDIVIDUAL');
    assert.equal(response.body.data.user.email, body.email.toLowerCase());
    assert.equal(Object.hasOwn(response.body.data.user, 'passwordHash'), false);
    assert.equal(Object.hasOwn(response.body.data.user, 'dateOfBirth'), false);
    assert.equal(response.body.data.emailVerificationRequired, true);
    assert.equal(typeof response.body.data.developmentVerificationUrl, 'string');

    const stored = await User.findOne({ email: body.email.toLowerCase() }).select('+passwordHash');
    assert.ok(stored);
    assert.notEqual(stored.passwordHash, body.password);
    assert.equal(await bcrypt.compare(body.password, stored.passwordHash), true);
    assert.equal(stored.role, 'USER');
    assert.equal(stored.emailVerified, false);
    assert.equal(stored.phoneVerified, false);
    assert.equal(stored.recipientEligibilityStatus, 'NOT_ELIGIBLE');
    assert.equal(stored.identityVerificationStatus, 'NOT_SUBMITTED');
    assert.equal(stored.accountStatus, 'ACTIVE');
    assert.equal(stored.emailVerified, false);
    const verification = await EmailVerificationToken.findOne({ user: stored._id }).select('+tokenHash');
    assert.ok(verification);
    assert.equal(verification.usedAt, null);
    const developmentToken = new URL(response.body.data.developmentVerificationUrl).searchParams.get('token');
    assert.equal(verification.tokenHash, hashEmailVerificationToken(developmentToken));
  });

  it('registers a business sponsor while keeping its role as USER', async () => {
    const body = registrationBody({ accountType: 'BUSINESS_SPONSOR' });
    const response = await postRegistration(body);
    assert.equal(response.status, 201);
    assert.equal(response.body.data.user.accountType, 'BUSINESS_SPONSOR');
    assert.equal((await User.findOne({ email: body.email.toLowerCase() })).role, 'USER');
  });

  it('returns 409 for an existing normalized email', async () => {
    const body = registrationBody({ email: makeEmail('duplicate').toUpperCase() });
    assert.equal((await postRegistration(body)).status, 201);
    const duplicate = await postRegistration({ ...body, email: body.email.toLowerCase() });
    assert.equal(duplicate.status, 409);
    assert.equal(duplicate.body.success, false);
    assert.equal(duplicate.body.message, 'An account with this email already exists');
  });

  it('requires a first name', async () => {
    const body = registrationBody({ firstName: '   ' });
    assert.equal((await postRegistration(body)).status, 400);
  });

  it('requires a last name', async () => {
    const body = registrationBody({ lastName: '' });
    assert.equal((await postRegistration(body)).status, 400);
  });

  it('rejects an invalid email', async () => {
    const body = registrationBody({ email: 'not-an-email' });
    assert.equal((await postRegistration(body)).status, 400);
  });

  it('requires a phone number', async () => {
    const body = registrationBody({ phoneNumber: '' });
    assert.equal((await postRegistration(body)).status, 400);
  });

  it('rejects users who are under 18', async () => {
    const body = registrationBody({ dateOfBirth: dateAtAge(17) });
    assert.equal((await postRegistration(body)).status, 400);
  });

  it('accepts registration on the exact 18th birthday', async () => {
    const body = registrationBody({ dateOfBirth: dateAtAge(18) });
    assert.equal((await postRegistration(body)).status, 201);
  });

  it('rejects a password shorter than eight characters', async () => {
    const body = registrationBody({ password: 'short', confirmPassword: 'short' });
    assert.equal((await postRegistration(body)).status, 400);
  });

  it('rejects a password confirmation mismatch', async () => {
    const body = registrationBody({ confirmPassword: 'a-different-password' });
    assert.equal((await postRegistration(body)).status, 400);
  });

  it('rejects unsupported account types', async () => {
    const body = registrationBody({ accountType: 'ADMIN' });
    assert.equal((await postRegistration(body)).status, 400);
  });

  it('rejects attempts to set role or trusted verification and financial fields', async () => {
    const forbidden = [
      'role', 'accountStatus', 'identityVerificationStatus', 'recipientEligibilityStatus',
      'totalGiven', 'totalReceived', 'emailVerified', 'phoneVerified',
    ];

    for (const field of forbidden) {
      const body = registrationBody({ [field]: field === 'role' ? 'ADMIN' : true });
      const response = await postRegistration(body);
      assert.equal(response.status, 400, `${field} should not be accepted`);
      assert.equal(await User.exists({ email: body.email.toLowerCase() }), null);
    }
  });

  it('does not return internal verification, eligibility, or role data', async () => {
    const body = registrationBody();
    const response = await postRegistration(body);
    const user = response.body.data.user;
    for (const field of [
      'passwordHash', 'dateOfBirth', 'emailVerified', 'phoneVerified',
      'identityVerificationStatus', 'accountStatus', 'recipientEligibilityStatus', 'role',
      'totalGiven', 'totalReceived', 'lastReceivedAt',
    ]) {
      assert.equal(Object.hasOwn(user, field), false, `${field} should not be returned`);
    }
  });
});
