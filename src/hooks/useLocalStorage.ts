import { useCallback, useEffect, useState } from 'react';

/**
 * Persists state to localStorage under `key`, syncing on every update.
 * Falls back gracefully (in-memory only) if localStorage is unavailable,
 * e.g. in private-browsing modes that throw on access.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage unavailable (e.g. private mode quota) — fail silently,
      // the session simply won't persist across reloads.
    }
  }, [key, value]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => (typeof next === 'function' ? (next as (prev: T) => T)(prev) : next));
    },
    []
  );

  return [value, update] as const;
}
