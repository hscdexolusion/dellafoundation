// Simple fixed-window rate limiter kept in server memory.
// It resets when the server restarts and is not shared between instances.
// For production traffic on several instances, replace it with a shared store such as Redis or Upstash.

type Entry = { count: number; resetAt: number };
const store = new Map<string, Entry>();

export function allowRequest(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();

  if (store.size > 10_000) {
    for (const [k, v] of store) {
      if (v.resetAt <= now) store.delete(k);
    }
  }

  const entry = store.get(key);
  if (!entry || entry.resetAt <= now) {
    store.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}
