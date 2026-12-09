/**
 * Returns the age in full years on `asOfDate`, or null for invalid dates.
 * A Feb 29 birthday advances on March 1 during non-leap years, following
 * JavaScript's UTC calendar date rollover.
 */
export function getAgeOnDate(dateOfBirth, asOfDate = new Date()) {
  if (!(dateOfBirth instanceof Date) || Number.isNaN(dateOfBirth.getTime())) return null;
  if (!(asOfDate instanceof Date) || Number.isNaN(asOfDate.getTime())) return null;

  let age = asOfDate.getUTCFullYear() - dateOfBirth.getUTCFullYear();
  const birthdayThisYear = Date.UTC(
    asOfDate.getUTCFullYear(),
    dateOfBirth.getUTCMonth(),
    dateOfBirth.getUTCDate(),
  );
  const today = Date.UTC(asOfDate.getUTCFullYear(), asOfDate.getUTCMonth(), asOfDate.getUTCDate());

  if (today < birthdayThisYear) age -= 1;
  return age;
}

export function isAtLeastAge(dateOfBirth, minimumAge = 18, asOfDate = new Date()) {
  const age = getAgeOnDate(dateOfBirth, asOfDate);
  return Number.isInteger(minimumAge) && minimumAge >= 0 && age !== null && age >= minimumAge;
}
