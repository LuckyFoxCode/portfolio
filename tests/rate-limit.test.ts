import { describe, expect, it } from 'vitest';
import { createRateLimiter } from '../server/utils/rate-limit';

describe('createRateLimiter', () => {
  it('allows requests up to maxRequests and blocks the next one', () => {
    const limiter = createRateLimiter({ maxRequests: 2, windowMs: 60_000 });

    const first = limiter.check('1.2.3.4', 1_000);
    const second = limiter.check('1.2.3.4', 2_000);
    const third = limiter.check('1.2.3.4', 3_000);

    expect(first).toEqual({ allowed: true, remaining: 1, retryAfterSeconds: 0 });
    expect(second).toEqual({ allowed: true, remaining: 0, retryAfterSeconds: 0 });
    expect(third.allowed).toBe(false);
    expect(third.remaining).toBe(0);
    expect(third.retryAfterSeconds).toBe(58);
  });

  it('tracks limits independently per IP', () => {
    const limiter = createRateLimiter({ maxRequests: 1, windowMs: 60_000 });

    expect(limiter.check('1.1.1.1', 1_000).allowed).toBe(true);
    expect(limiter.check('1.1.1.1', 2_000).allowed).toBe(false);
    expect(limiter.check('2.2.2.2', 2_000).allowed).toBe(true);
  });

  it('allows requests again after the sliding window expires', () => {
    const limiter = createRateLimiter({ maxRequests: 1, windowMs: 10_000 });

    expect(limiter.check('1.2.3.4', 1_000).allowed).toBe(true);
    expect(limiter.check('1.2.3.4', 5_000).allowed).toBe(false);
    expect(limiter.check('1.2.3.4', 11_001).allowed).toBe(true);
  });

  it('clears state on reset()', () => {
    const limiter = createRateLimiter({ maxRequests: 1, windowMs: 60_000 });

    expect(limiter.check('1.2.3.4', 1_000).allowed).toBe(true);
    expect(limiter.check('1.2.3.4', 2_000).allowed).toBe(false);

    limiter.reset();

    expect(limiter.check('1.2.3.4', 3_000).allowed).toBe(true);
  });
});
