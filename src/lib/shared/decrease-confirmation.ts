export const DecreaseConfirmationDefaults = {
  /** Seconds the final confirmation stays locked, so the decision is deliberate. */
  delaySeconds: 30,
} as const;

/**
 * Seconds to lock the last step of the decrease dialog for.
 *
 * Read from the environment on the server and handed to the dialog as a prop:
 * a NEXT_PUBLIC_ variable would be inlined at build time, which would make the
 * setting impossible to change without rebuilding the image.
 *
 * 0 disables the wait. Anything that is not a whole, non-negative number falls
 * back to the default rather than locking the button forever.
 */
export function parseDecreaseDelaySeconds(raw: string | undefined): number {
  if (raw === undefined || raw.trim() === '') return DecreaseConfirmationDefaults.delaySeconds;

  const seconds = Number(raw);

  return Number.isInteger(seconds) && seconds >= 0
    ? seconds
    : DecreaseConfirmationDefaults.delaySeconds;
}
