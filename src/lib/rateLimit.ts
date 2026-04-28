type Bucket = { count: number; resetAt: number };
const mem = new Map<string, Bucket>();

/**
 * 超简易内存限流（demo 用）。上线建议换成 Redis / Upstash / DB-based。
 */
export function rateLimitOrThrow(key: string, limit: number, windowMs: number) {
  const now = Date.now();
  const b = mem.get(key);
  if (!b || now > b.resetAt) {
    mem.set(key, { count: 1, resetAt: now + windowMs });
    return;
  }
  if (b.count >= limit) throw new Error("操作太频繁，请稍后再试");
  b.count += 1;
}

