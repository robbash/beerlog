import { describe, expect, it } from 'vitest';
import { isChristmasSeason } from '@/lib/shared/season';

describe('isChristmasSeason', () => {
  it('covers December 1st through 26th', () => {
    expect(isChristmasSeason(new Date('2026-12-01T12:00:00Z'))).toBe(true);
    expect(isChristmasSeason(new Date('2026-12-07T12:00:00Z'))).toBe(true);
    expect(isChristmasSeason(new Date('2026-12-26T12:00:00Z'))).toBe(true);
  });

  it('stops after Boxing Day and stays off the rest of the year', () => {
    expect(isChristmasSeason(new Date('2026-12-27T12:00:00Z'))).toBe(false);
    expect(isChristmasSeason(new Date('2026-11-30T12:00:00Z'))).toBe(false);
    expect(isChristmasSeason(new Date('2026-07-04T12:00:00Z'))).toBe(false);
  });

  it('reads the clock in appTimeZone, not UTC', () => {
    // 23:30 UTC on November 30th is already December 1st in Berlin, and the
    // server (UTC) must agree with the browser or React flags a hydration
    // mismatch on the icon rendered from this.
    expect(isChristmasSeason(new Date('2026-11-30T23:30:00Z'))).toBe(true);

    // ...and the same boundary at the far end.
    expect(isChristmasSeason(new Date('2026-12-26T23:30:00Z'))).toBe(false);
  });
});
