'use client'

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'moviespace:stream-source';

// Index of the selected streaming provider, remembered per browser so a viewer
// whose network blocks Server 1 doesn't have to switch on every title.
export const useStreamSource = (count: number) => {
  const [index, setIndex] = useState(0);

  // Read after mount (not in the initial state) so server and client render
  // the same markup and hydration doesn't mismatch.
  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY));
      if (Number.isInteger(saved) && saved > 0 && saved < count) setIndex(saved);
    } catch {
      // Storage unavailable (private mode, blocked site data): use the default.
    }
  }, [count]);

  const select = (next: number) => {
    setIndex(next);
    try {
      localStorage.setItem(STORAGE_KEY, String(next));
    } catch {
      // Not persisted; the choice still applies for this page.
    }
  };

  return [Math.min(index, count - 1), select] as const;
};
