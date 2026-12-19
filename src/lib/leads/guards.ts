/**
 * Spam guards for the contact form (COMDIGIT-158.1): an in-memory per-IP rate
 * limit and a short-window duplicate check. No third party, as decided in
 * docs/admin/DECISIONS.md (Q4).
 *
 * These are best-effort: the maps live in the server process, so on a
 * serverless platform each instance keeps its own counts and they reset on cold
 * start. They exist to blunt rapid abuse and accidental double submits, not to
 * be a hard security boundary — the honeypot and time check do most of the bot
 * filtering. Everything takes an injectable `now` and can be reset, for tests.
 */

const RATE_WINDOW_MS = 10 * 60_000; // 10 minutes
const RATE_MAX = 6; // messages per IP per window
const DEDUPE_WINDOW_MS = 60_000; // 1 minute

const rateHits = new Map<string, number[]>();
const recentFingerprints = new Map<string, number>();

/**
 * Record a hit for `key` (an IP) and report whether it is within the limit.
 * Returns false when the key has already used up its allowance in the window.
 */
export function rateLimit(key: string, now: number = Date.now()): boolean {
  const recent = (rateHits.get(key) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS,
  );
  if (recent.length >= RATE_MAX) {
    rateHits.set(key, recent);
    return false;
  }
  recent.push(now);
  rateHits.set(key, recent);
  return true;
}

/**
 * Report whether `fingerprint` was seen within the dedupe window, recording it
 * either way. A rapid double submit therefore returns true the second time.
 */
export function isDuplicate(
  fingerprint: string,
  now: number = Date.now(),
): boolean {
  const last = recentFingerprints.get(fingerprint);
  const duplicate = last !== undefined && now - last < DEDUPE_WINDOW_MS;
  recentFingerprints.set(fingerprint, now);
  return duplicate;
}

/** Clear all guard state. Test-only. */
export function __resetGuards(): void {
  rateHits.clear();
  recentFingerprints.clear();
}

export const GUARD_LIMITS = {
  RATE_WINDOW_MS,
  RATE_MAX,
  DEDUPE_WINDOW_MS,
} as const;
