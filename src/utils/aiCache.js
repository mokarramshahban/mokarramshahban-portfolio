const CACHE_VERSION = 1;
const MAX_ENTRIES_PER_NAMESPACE = 20;
const DEFAULT_TTL_MS = 24 * 60 * 60 * 1000;

function normalizeAndHash(rawKey) {
  const normalized = String(rawKey || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');

  let hash = 2166136261;
  for (let i = 0; i < normalized.length; i++) {
    hash ^= normalized.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function getStorageKey(namespace, key) {
  return `ai_cache_${namespace}_${normalizeAndHash(key)}`;
}

/**
 * Retrieve a cached AI result if present, valid, and not expired.
 */
export function getCachedResult(namespace, key) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const storageKey = getStorageKey(namespace, key);
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return null;

    const parsed = JSON.parse(raw);
    if (
      !parsed ||
      parsed.version !== CACHE_VERSION ||
      typeof parsed.expiry !== 'number' ||
      Date.now() > parsed.expiry
    ) {
      window.localStorage.removeItem(storageKey);
      return null;
    }

    return parsed.value;
  } catch {
    return null;
  }
}

/**
 * Store an AI result in localStorage with a TTL and per-namespace cap.
 */
export function setCachedResult(namespace, key, value, ttlMs = DEFAULT_TTL_MS) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    const prefix = `ai_cache_${namespace}_`;
    const storageKey = getStorageKey(namespace, key);

    // Enforce max entries per namespace
    const existingKeys = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(prefix)) {
        existingKeys.push(k);
      }
    }
    if (existingKeys.length >= MAX_ENTRIES_PER_NAMESPACE && !existingKeys.includes(storageKey)) {
      window.localStorage.removeItem(existingKeys[0]);
    }

    const payload = {
      value,
      expiry: Date.now() + ttlMs,
      version: CACHE_VERSION
    };
    window.localStorage.setItem(storageKey, JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private browsing errors
  }
}
