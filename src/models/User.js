import mongoose from 'mongoose';
import { ACCOUNT_TYPES, getAccountTypeValues } from '../config/accountTypes.js';
import {
  ACCOUNT_STATUSES,
  IDENTITY_VERIFICATION_STATUSES,
  RECIPIENT_ELIGIBILITY_STATUSES,
  USER_ROLES,
} from '../constants/user.js';
import { isAtLeastAge } from '../utils/age.js';
import { EMAIL_PATTERN, PHONE_PATTERN } from '../validators/user.js';

const minorUnitValidator = {
  validator: Number.isSafeInteger,
  message: '{PATH} must be a non-negative integer in kobo',
};

/** Build a User schema using the centralized account type values by default. */
export function createUserSchema(accountTypeValues = getAccountTypeValues()) {
  const schema = new mongoose.Schema({
    accountType: {
      type: String,
      required: true,
      enum: accountTypeValues,
      default: ACCOUNT_TYPES.INDIVIDUAL,
      trim: true,
    },
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: [EMAIL_PATTERN, 'Email must be a valid email address'],
    },
    phoneNumber: {
      type: String,
      required: true,
      trim: true,
      match: [PHONE_PATTERN, 'Phone number must be a valid international-style number'],
    },
    dateOfBirth: {
      type: Date,
      required: true,
      validate: {
        validator(value) {
          return isAtLeastAge(value, 18);
        },
        message: 'User must be at least 18 years old',
      },
    },
    profileImage: { type: String, trim: true, default: undefined },

    passwordHash: { type: String, required: true, select: false },
    emailVerified: { type: Boolean, default: false },
    phoneVerified: { type: Boolean, default: false },

    identityVerificationStatus: {
      type: String,
      enum: IDENTITY_VERIFICATION_STATUSES,
      default: 'NOT_SUBMITTED',
      required: true,
    },
    accountStatus: {
      type: String,
      enum: ACCOUNT_STATUSES,
      default: 'ACTIVE',
      required: true,
    },
    recipientEligibilityStatus: {
      type: String,
      enum: RECIPIENT_ELIGIBILITY_STATUSES,
      default: 'NOT_ELIGIBLE',
      required: true,
    },
    role: { type: String, enum: USER_ROLES, default: 'USER', required: true },

    totalGiven: {
      type: Number,
      default: 0,
      min: [0, 'totalGiven cannot be negative'],
      validate: minorUnitValidator,
    },
    totalReceived: {
      type: Number,
      default: 0,
      min: [0, 'totalReceived cannot be negative'],
      validate: minorUnitValidator,
    },
    lastReceivedAt: { type: Date, default: null },
  }, {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.passwordHash;
        delete ret.dateOfBirth;
        delete ret.__v;
        return ret;
      },
    },
  });

  // Email is normalized by lowercase/trim setters before persistence.
  schema.index({ email: 1 }, { unique: true });
  return schema;
}

const User = mongoose.models.User || mongoose.model('User', createUserSchema());

export default User;
