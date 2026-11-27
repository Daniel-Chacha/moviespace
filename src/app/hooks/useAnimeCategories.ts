'use client'
import {
  fetchTrendingAnime,
  fetchPopularAnime,
  fetchUpcomingAnime,
  fetchAnimeByGenre,
} from '../lib/tmdb';
import { ANIME_GENRE_LIST } from '../lib/constants';
import { GenreCategoryConfig, useGenreCategories } from './useGenreCategories';

const ANIME_CONFIGS: GenreCategoryConfig[] = [
  { label: '🔥 Trending', fetcher: fetchTrendingAnime },
  { label: 'Popular', fetcher: fetchPopularAnime },
  { label: 'Top Upcoming', fetcher: fetchUpcomingAnime },
  ...ANIME_GENRE_LIST.map(({ key, label }) => ({
    label,
    fetcher: (page: number) => fetchAnimeByGenre(key, page),
  })),
];

export function useAnimeCategories() {
  // Sequential to avoid rate-limiting the Kitsu API
  return useGenreCategories(ANIME_CONFIGS, { sequential: true });
}
