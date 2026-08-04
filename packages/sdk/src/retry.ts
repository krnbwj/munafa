import { MunafaError } from "./errors.js";

export interface RetryOptions {
  attempts?: number;
  baseDelayMs?: number;
  shouldRetry?: (err: unknown, attempt: number) => boolean;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function defaultShouldRetry(err: unknown): boolean {
  if (err instanceof MunafaError) return err.retryable;
  return true;
}

/** Retry an async fn with exponential backoff. */
export async function withRetry<T>(fn: () => Promise<T>, opts: RetryOptions = {}): Promise<T> {
  const attempts = opts.attempts ?? 3;
  const baseDelayMs = opts.baseDelayMs ?? 150;
  const shouldRetry = opts.shouldRetry ?? defaultShouldRetry;
  let last: unknown;

  for (let i = 0; i < attempts; i++) {
    try {
      return await fn();
    } catch (err) {
      last = err;
      const isLast = i >= attempts - 1;
      if (isLast || !shouldRetry(err, i)) break;
      await sleep(baseDelayMs * 2 ** i);
    }
  }

  throw last;
}
