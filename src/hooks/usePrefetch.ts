import { useCallback } from 'react';

const prefetched = new Set<string>();

export function usePrefetch() {
  return useCallback((importFn: () => Promise<unknown>) => {
    const key = importFn.toString();
    if (prefetched.has(key)) return;
    prefetched.add(key);
    void importFn().catch(() => undefined);
  }, []);
}
