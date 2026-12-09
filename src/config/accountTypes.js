/**
 * Provisional account types. Add, rename, or remove types here so the User
 * schema's allowed values stay centralized. Account type is not a permission.
 */
export const ACCOUNT_TYPES = Object.freeze({
  INDIVIDUAL: 'INDIVIDUAL',
  BUSINESS_SPONSOR: 'BUSINESS_SPONSOR',
});

export function getAccountTypeValues() {
  return Object.values(ACCOUNT_TYPES);
}
