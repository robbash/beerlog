import {
  DecreaseConfirmationDefaults,
  parseDecreaseDelaySeconds,
} from '@/lib/shared/decrease-confirmation';

describe('parseDecreaseDelaySeconds', () => {
  const fallback = DecreaseConfirmationDefaults.delaySeconds;

  it('defaults to 30 seconds when unset', () => {
    expect(parseDecreaseDelaySeconds(undefined)).toBe(30);
    expect(fallback).toBe(30);
  });

  it('defaults when the value is empty or blank', () => {
    expect(parseDecreaseDelaySeconds('')).toBe(fallback);
    expect(parseDecreaseDelaySeconds('   ')).toBe(fallback);
  });

  it('reads a whole number of seconds', () => {
    expect(parseDecreaseDelaySeconds('5')).toBe(5);
    expect(parseDecreaseDelaySeconds('120')).toBe(120);
  });

  it('allows 0 to switch the wait off', () => {
    expect(parseDecreaseDelaySeconds('0')).toBe(0);
  });

  it('falls back rather than locking the button forever', () => {
    expect(parseDecreaseDelaySeconds('-1')).toBe(fallback);
    expect(parseDecreaseDelaySeconds('ages')).toBe(fallback);
    expect(parseDecreaseDelaySeconds('12.5')).toBe(fallback);
    expect(parseDecreaseDelaySeconds('Infinity')).toBe(fallback);
    expect(parseDecreaseDelaySeconds('NaN')).toBe(fallback);
  });
});
