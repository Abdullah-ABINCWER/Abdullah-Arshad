import { createHash } from 'node:crypto';

export interface RateLimitDecision {
  allowed: boolean;
  reason?: 'RATE_LIMIT' | 'DUPLICATE_SUBMISSION';
}

interface LimiterOptions {
  windowMs?: number;
  maxRequests?: number;
  duplicateCooldownMs?: number;
  now?: () => number;
}

export function createFeedbackRateLimiter(options: LimiterOptions = {}) {
  const windowMs = options.windowMs ?? 15 * 60 * 1000;
  const maxRequests = options.maxRequests ?? 5;
  const duplicateCooldownMs = options.duplicateCooldownMs ?? 60 * 1000;
  const now = options.now ?? (() => Date.now());

  const ipTimestamps = new Map<string, number[]>();
  const recentDigests = new Map<string, number>();

  function prune(currentTime: number) {
    for (const [ip, times] of ipTimestamps.entries()) {
      const fresh = times.filter((t) => currentTime - t < windowMs);
      if (fresh.length === 0) {
        ipTimestamps.delete(ip);
      } else {
        ipTimestamps.set(ip, fresh);
      }
    }
    for (const [digest, ts] of recentDigests.entries()) {
      if (currentTime - ts >= duplicateCooldownMs) {
        recentDigests.delete(digest);
      }
    }
  }

  function checkAndRecord(
    clientKey: string,
    payload: { name: string; email: string; topic: string; message: string }
  ): RateLimitDecision {
    const currentTime = now();
    prune(currentTime);

    const normalizedKey = clientKey || 'unknown';
    const existing = ipTimestamps.get(normalizedKey) ?? [];
    if (existing.length >= maxRequests) {
      return { allowed: false, reason: 'RATE_LIMIT' };
    }

    const digest = createHash('sha256')
      .update(
        `${normalizedKey}|${payload.email.toLowerCase()}|${payload.topic}|${payload.message}`
      )
      .digest('hex');

    const lastDigestTime = recentDigests.get(digest);
    if (lastDigestTime !== undefined && currentTime - lastDigestTime < duplicateCooldownMs) {
      return { allowed: false, reason: 'DUPLICATE_SUBMISSION' };
    }

    ipTimestamps.set(normalizedKey, [...existing, currentTime]);
    recentDigests.set(digest, currentTime);
    return { allowed: true };
  }

  return { checkAndRecord };
}
