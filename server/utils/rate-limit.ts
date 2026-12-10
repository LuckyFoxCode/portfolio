export interface RateLimiterOptions {
  maxRequests: number;
  windowMs: number;
}

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

const PRUNE_THRESHOLD = 500;

export function createRateLimiter(options: RateLimiterOptions) {
  const { maxRequests, windowMs } = options;
  const requestsByKey = new Map<string, number[]>();

  function pruneStaleEntries(cutoff: number) {
    for (const [key, timestamps] of requestsByKey) {
      const latest = timestamps[timestamps.length - 1];
      if (latest === undefined || latest <= cutoff) {
        requestsByKey.delete(key);
      }
    }
  }

  function check(key: string, now = Date.now()): RateLimitResult {
    const cutoff = now - windowMs;
    const recent = (requestsByKey.get(key) ?? []).filter((timestamp) => timestamp > cutoff);

    if (recent.length >= maxRequests) {
      requestsByKey.set(key, recent);
      const oldest = recent[0] ?? now;
      const retryAfterMs = Math.max(1000, oldest + windowMs - now);

      return {
        allowed: false,
        remaining: 0,
        retryAfterSeconds: Math.ceil(retryAfterMs / 1000),
      };
    }

    recent.push(now);
    requestsByKey.set(key, recent);

    if (requestsByKey.size > PRUNE_THRESHOLD) {
      pruneStaleEntries(cutoff);
    }

    return {
      allowed: true,
      remaining: maxRequests - recent.length,
      retryAfterSeconds: 0,
    };
  }

  function reset() {
    requestsByKey.clear();
  }

  return { check, reset };
}

export const contactRateLimiter = createRateLimiter({
  maxRequests: 5,
  windowMs: 10 * 60 * 1000,
});
