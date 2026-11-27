'use client'
import { useState, useEffect, useRef, useCallback } from 'react';
import { Movie } from '../components/interfaces';
import { PagedMovies } from '../lib/tmdb';

export interface GenreCategoryConfig {
  label: string;
  fetcher: (page: number) => Promise<PagedMovies>;
}

export interface CategoryRow {
  label: string;
  items: Movie[];
  nextPage: number | null;
  isLoading: boolean;
  isLoadingMore: boolean;
  loadMoreFailed: boolean;
}

interface Options {
  // Fetch rows one after another instead of in parallel (e.g. to avoid Kitsu rate limits).
  sequential?: boolean;
}

function appendUnique(existing: Movie[], incoming: Movie[]): Movie[] {
  // Popularity-sorted pages can shift between requests, so drop repeats to keep React keys unique.
  const seen = new Set(existing.map((m) => m.id));
  return [...existing, ...incoming.filter((m) => !seen.has(m.id))];
}

export function useGenreCategories(configs: GenreCategoryConfig[], { sequential = false }: Options = {}) {
  // Use a ref so the effect runs only once without stale-closure issues
  const configsRef = useRef(configs);

  const [categories, setCategories] = useState<CategoryRow[]>(() =>
    configs.map(({ label }) => ({
      label,
      items: [],
      nextPage: null,
      isLoading: true,
      isLoadingMore: false,
      loadMoreFailed: false,
    }))
  );
  const [error, setError] = useState<string | null>(null);
  const loadingMoreRef = useRef<Set<number>>(new Set());

  const updateRow = useCallback((index: number, patch: Partial<CategoryRow> | ((row: CategoryRow) => Partial<CategoryRow>)) => {
    setCategories((prev) => {
      const next = [...prev];
      const row = prev[index];
      next[index] = { ...row, ...(typeof patch === 'function' ? patch(row) : patch) };
      return next;
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    let failures = 0;
    const configs = configsRef.current;

    async function loadRow(index: number) {
      try {
        const { results, nextPage } = await configs[index].fetcher(1);
        if (!cancelled) updateRow(index, { items: results, nextPage, isLoading: false });
      } catch (err) {
        console.error(`Error loading "${configs[index].label}":`, err);
        failures++;
        if (!cancelled) updateRow(index, { isLoading: false });
      }
    }

    async function loadAll() {
      if (sequential) {
        for (let i = 0; i < configs.length && !cancelled; i++) await loadRow(i);
      } else {
        await Promise.all(configs.map((_, i) => loadRow(i)));
      }
      if (!cancelled && failures === configs.length) {
        setError('Failed to load content. Please try again.');
      }
    }

    loadAll();
    return () => {
      cancelled = true;
    };
  }, [sequential, updateRow]);

  const loadMore = useCallback(async (index: number) => {
    const row = categories[index];
    if (!row || row.nextPage === null || loadingMoreRef.current.has(index)) return;

    loadingMoreRef.current.add(index);
    updateRow(index, { isLoadingMore: true, loadMoreFailed: false });
    try {
      const { results, nextPage } = await configsRef.current[index].fetcher(row.nextPage);
      updateRow(index, (r) => ({ items: appendUnique(r.items, results), nextPage, isLoadingMore: false }));
    } catch (err) {
      console.error(`Error loading more "${row.label}":`, err);
      updateRow(index, { isLoadingMore: false, loadMoreFailed: true });
    } finally {
      loadingMoreRef.current.delete(index);
    }
  }, [categories, updateRow]);

  return { categories, loadMore, error };
}
