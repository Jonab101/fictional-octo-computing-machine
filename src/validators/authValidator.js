import { z } from 'zod';
import { ACCOUNT_TYPES, getAccountTypeValues } from '../config/accountTypes.js';
import { isAtLeastAge } from '../utils/age.js';
import { PHONE_PATTERN } from './user.js';

const DATE_ONLY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function parseDateOnly(value) {
  if (!DATE_ONLY_PATTERN.test(value)) return null;
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value ? null : date;
}

const dateOfBirthSchema = z.string()
  .refine((value) => parseDateOnly(value) !== null, 'Date of birth must be a valid YYYY-MM-DD date')
  .refine((value) => {
    const date = parseDateOnly(value);
    return date !== null && isAtLeastAge(date, 18);
  }, 'User must be at least 18 years old')
  .transform((value) => parseDateOnly(value));

const passwordSchema = z.string()
  .min(8, 'Password must be at least 8 characters long')
  .refine((value) => Buffer.byteLength(value, 'utf8') <= 72, 'Password must be at most 72 UTF-8 bytes');

export const registrationSchema = z.object({
  accountType: z.enum(getAccountTypeValues()).default(ACCOUNT_TYPES.INDIVIDUAL),
  firstName: z.string().trim().min(1, 'First name is required').max(80),
  lastName: z.string().trim().min(1, 'Last name is required').max(80),
  email: z.string().trim().email('Email must be a valid email address').transform((value) => value.toLowerCase()),
  phoneNumber: z.string().trim().regex(PHONE_PATTERN, 'Phone number must be a valid international-style number'),
  dateOfBirth: dateOfBirthSchema,
  password: passwordSchema,
  confirmPassword: z.string(),
})
  .strict()
  .refine((value) => value.password === value.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Password and confirmPassword must match',
  });

export function validateRegistrationPayload(payload) {
  return registrationSchema.safeParse(payload);
}

export const loginSchema = z.object({
  email: z.string().trim().email('Email must be a valid email address').transform((value) => value.toLowerCase()),
  password: z.string().min(1, 'Password is required'),
}).strict();

export function validateLoginPayload(payload) {
  return loginSchema.safeParse(payload);
}
