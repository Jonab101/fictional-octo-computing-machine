export function durationToMilliseconds(value, name = 'duration') {
  const match = /^(\d+)(s|m|h|d)$/.exec(value);
  if (!match || Number(match[1]) < 1) {
    throw new Error(`${name} must be a positive duration such as 15m or 7d`);
  }
  const factors = { s: 1_000, m: 60_000, h: 3_600_000, d: 86_400_000 };
  const milliseconds = Number(match[1]) * factors[match[2]];
  if (!Number.isSafeInteger(milliseconds)) throw new Error(`${name} is too large`);
  return milliseconds;
}
