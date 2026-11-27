'use client'

import { Genres } from "./genres"
import { fetchAnimationByGenres, fetchTrendingAnimations } from "../lib/tmdb"
import { useGenreCategories } from "../hooks/useGenreCategories"
import { TMDB_TV_GENRES } from "../lib/constants"

const ANIMATION_CONFIGS = [
  { label: '🔥 Trending',      fetcher: fetchTrendingAnimations },
  { label: 'Action & Adventure', fetcher: (page: number) => fetchAnimationByGenres(TMDB_TV_GENRES.ACTION_ADVENTURE, page) },
  { label: 'Mystery',          fetcher: (page: number) => fetchAnimationByGenres(TMDB_TV_GENRES.MYSTERY, page) },
  { label: 'Family',           fetcher: (page: number) => fetchAnimationByGenres(TMDB_TV_GENRES.FAMILY, page) },
  { label: 'Kids',             fetcher: (page: number) => fetchAnimationByGenres(TMDB_TV_GENRES.KIDS, page) },
  { label: 'Science Fiction',  fetcher: (page: number) => fetchAnimationByGenres(TMDB_TV_GENRES.SCIENCE_FICTION, page) },
  { label: 'War',              fetcher: (page: number) => fetchAnimationByGenres(TMDB_TV_GENRES.WAR, page) },
  { label: 'Romance',          fetcher: (page: number) => fetchAnimationByGenres(TMDB_TV_GENRES.ROMANCE, page) },
  { label: 'Drama',            fetcher: (page: number) => fetchAnimationByGenres(TMDB_TV_GENRES.DRAMA, page) },
  { label: 'History',          fetcher: (page: number) => fetchAnimationByGenres(TMDB_TV_GENRES.HISTORY, page) },
  { label: 'Documentary',      fetcher: (page: number) => fetchAnimationByGenres(TMDB_TV_GENRES.DOCUMENTARY, page) },
];

export const LongAnimations = () => {
  const { categories, loadMore, error } = useGenreCategories(ANIMATION_CONFIGS);

  return (
    <Genres
      sectionName="Animation"
      categories={categories}
      mediaType="animation"
      onLoadMore={loadMore}
      error={error}
    />
  );
}
