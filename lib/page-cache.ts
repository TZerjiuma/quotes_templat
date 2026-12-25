export type PageCacheEntry<T> = {
  cachedAt: number;
  payload: T;
};

const STORAGE_PREFIX = "tgx-page-cache:";

export const PAGE_CACHE_TTL_MS = {
  news: 5 * 60 * 1000,
  strategies: 5 * 60 * 1000,
  quotes: 3 * 60 * 1000,
  kline: 60 * 1000,
} as const;

export function readPageCache<T>(
  key: string,
  validate: (value: unknown) => value is T,
): PageCacheEntry<T> | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_PREFIX + key);
    if (!raw) return null;
    const entry = JSON.parse(raw) as Partial<PageCacheEntry<unknown>> | null;
    if (!entry || typeof entry.cachedAt !== "number" || !validate(entry.payload)) {
      deletePageCache(key);
      return null;
    }
    return { cachedAt: entry.cachedAt, payload: entry.payload };
  } catch {
    deletePageCache(key);
    return null;
  }
}

export function writePageCache<T>(key: string, payload: T): void {
  if (typeof window === "undefined") return;
  try {
    const entry: PageCacheEntry<T> = { cachedAt: Date.now(), payload };
    window.localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(entry));
  } catch {
    // Keep the response in memory if local storage is unavailable.
  }
}

export function deletePageCache(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_PREFIX + key);
  } catch {
    // Ignore unavailable local storage.
  }
}

export function isPageCacheFresh(entry: PageCacheEntry<unknown>, ttlMs: number): boolean {
  return Date.now() - entry.cachedAt < ttlMs;
}
