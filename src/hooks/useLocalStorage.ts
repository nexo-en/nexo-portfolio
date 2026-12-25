import { useState, useEffect, useCallback } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // Storage quota or restricted browsing mode
    }
  }, [key, storedValue]);

  const reset = useCallback(() => {
    setStoredValue(initialValue);
  }, [initialValue]);

  return [storedValue, setStoredValue, reset] as const;
}
