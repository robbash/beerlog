import { appTimeZone } from '@/lib/constants';

/**
 * December 1st through 26th, read in `appTimeZone`.
 *
 * The zone matters here: the server runs in UTC and the browser in the team's
 * own zone, so a naive `getMonth()`/`getDate()` pair disagrees between the two
 * around midnight at either end of the window — which React reports as a
 * hydration mismatch on anything rendered from it.
 */
export function isChristmasSeason(now: Date = new Date(), timeZone = appTimeZone): boolean {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(now);

  const value = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((part) => part.type === type)?.value);

  const day = value('day');

  return value('month') === 12 && day >= 1 && day <= 26;
}
