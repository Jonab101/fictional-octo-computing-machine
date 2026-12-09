export const IDENTITY_VERIFICATION_STATUSES = Object.freeze([
  'NOT_SUBMITTED',
  'PENDING',
  'VERIFIED',
  'REJECTED',
  'REQUIRES_REVIEW',
]);

export const ACCOUNT_STATUSES = Object.freeze(['ACTIVE', 'SUSPENDED', 'RESTRICTED', 'CLOSED']);

export const RECIPIENT_ELIGIBILITY_STATUSES = Object.freeze([
  'NOT_ELIGIBLE',
  'PENDING',
  'ELIGIBLE',
  'TEMPORARILY_BLOCKED',
]);

export const USER_ROLES = Object.freeze(['USER', 'ADMIN']);
