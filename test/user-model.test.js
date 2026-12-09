import assert from 'node:assert/strict';
import { after, describe, it } from 'node:test';
import mongoose from 'mongoose';
import User, { createUserSchema } from '../src/models/User.js';
import { ACCOUNT_TYPES, getAccountTypeValues } from '../src/config/accountTypes.js';
import { getAgeOnDate, isAtLeastAge } from '../src/utils/age.js';

const validUser = (overrides = {}) => ({
  firstName: ' Ada ',
  lastName: ' Lovelace ',
  email: ' ADA@example.com ',
  phoneNumber: '+234 801 234 5678',
  dateOfBirth: new Date('1990-12-10T00:00:00.000Z'),
  passwordHash: 'already-hashed-test-value',
  ...overrides,
});

after(async () => {
  await mongoose.disconnect();
});

describe('User model', () => {
  it('creates an individual with normalized fields and safe defaults', async () => {
    const user = new User(validUser());
    await user.validate();

    assert.equal(user.accountType, ACCOUNT_TYPES.INDIVIDUAL);
    assert.equal(user.firstName, 'Ada');
    assert.equal(user.lastName, 'Lovelace');
    assert.equal(user.email, 'ada@example.com');
    assert.equal(user.role, 'USER');
    assert.equal(user.emailVerified, false);
    assert.equal(user.phoneVerified, false);
    assert.equal(user.identityVerificationStatus, 'NOT_SUBMITTED');
    assert.equal(user.accountStatus, 'ACTIVE');
    assert.equal(user.recipientEligibilityStatus, 'NOT_ELIGIBLE');
    assert.equal(user.totalGiven, 0);
    assert.equal(user.totalReceived, 0);
    assert.equal(user.lastReceivedAt, null);
  });

  it('creates a business sponsor without granting admin permissions', async () => {
    const user = new User(validUser({ accountType: ACCOUNT_TYPES.BUSINESS_SPONSOR }));
    await user.validate();
    assert.equal(user.accountType, ACCOUNT_TYPES.BUSINESS_SPONSOR);
    assert.equal(user.role, 'USER');
  });

  it('uses centralized account type configuration and accepts a centrally configured extension', async () => {
    assert.deepEqual(User.schema.path('accountType').enumValues, getAccountTypeValues());
    const newValue = 'COMMUNITY_PARTNER';
    const ExtendedUser = mongoose.model(
      'UserWithConfiguredExtension',
      createUserSchema([...getAccountTypeValues(), newValue]),
    );
    const user = new ExtendedUser(validUser({ accountType: newValue }));
    await user.validate();
    assert.equal(user.accountType, newValue);
    mongoose.deleteModel('UserWithConfiguredExtension');
  });

  it('rejects account types outside the configured list', async () => {
    const user = new User(validUser({ accountType: 'UNCONFIGURED' }));
    await assert.rejects(user.validate(), /accountType/);
  });

  it('requires all registration fields and rejects invalid email and phone values', async () => {
    const missing = new User({});
    await assert.rejects(missing.validate(), (error) => {
      for (const field of ['firstName', 'lastName', 'email', 'phoneNumber', 'dateOfBirth', 'passwordHash']) {
        assert.ok(error.errors[field], `expected ${field} required error`);
      }
      return true;
    });

    const badEmail = new User(validUser({ email: 'not-an-email' }));
    await assert.rejects(badEmail.validate(), /email/);
    const badPhone = new User(validUser({ phoneNumber: 'abc' }));
    await assert.rejects(badPhone.validate(), /phoneNumber/);
  });

  it('enforces age 18 using the full calendar birthday', () => {
    const birthday = new Date('2008-12-09T00:00:00.000Z');
    const asOfBirthday = new Date('2026-12-09T00:00:00.000Z');
    const dayBefore = new Date('2026-12-08T23:59:59.999Z');
    assert.equal(getAgeOnDate(birthday, asOfBirthday), 18);
    assert.equal(isAtLeastAge(birthday, 18, asOfBirthday), true);
    assert.equal(isAtLeastAge(birthday, 18, dayBefore), false);
  });

  it('rejects underage and future-date registrations', async () => {
    const minor = new User(validUser({ dateOfBirth: new Date('2010-01-01T00:00:00.000Z') }));
    await assert.rejects(minor.validate(), /dateOfBirth/);
    const future = new User(validUser({ dateOfBirth: new Date('2999-01-01T00:00:00.000Z') }));
    await assert.rejects(future.validate(), /dateOfBirth/);
  });

  it('omits password hash and date of birth from JSON', async () => {
    const user = new User(validUser());
    await user.validate();
    const json = user.toJSON();
    assert.equal(Object.hasOwn(json, 'passwordHash'), false);
    assert.equal(Object.hasOwn(json, 'dateOfBirth'), false);
  });

  it('rejects invalid roles and non-integer or negative kobo summaries', async () => {
    for (const role of ['OWNER', 'ADMINISTRATOR']) {
      const user = new User(validUser({ role }));
      await assert.rejects(user.validate(), /role/);
    }
    for (const totalGiven of [-1, 1.25, Number.MAX_SAFE_INTEGER + 1]) {
      const user = new User(validUser({ totalGiven }));
      await assert.rejects(user.validate(), /totalGiven/);
    }
    const decimalReceived = new User(validUser({ totalReceived: 4.5 }));
    await assert.rejects(decimalReceived.validate(), /totalReceived/);
  });

  it('declares a unique normalized email index', () => {
    const emailIndex = User.schema.indexes().find(([fields]) => fields.email === 1);
    assert.ok(emailIndex);
    assert.equal(emailIndex[1].unique, true);
  });

  it('does not store password or confirmation fields in the schema', () => {
    assert.equal(User.schema.path('password'), undefined);
    assert.equal(User.schema.path('confirmPassword'), undefined);
  });
});
