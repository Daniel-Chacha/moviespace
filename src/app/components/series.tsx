'use client'
import { Header } from "./header"
import { Genres } from "./genres"
import { Footer } from "./footer"
import Scroll from "./scroll"
import { useGenreCategories } from "../hooks/useGenreCategories"
import { fetchMediaTypeByGenres, fetchTrendingMediaType } from "../lib/tmdb"
import { TMDB_TV_GENRES } from "../lib/constants"

const SERIES_CONFIGS = [
  { label: '🔥 Trending',      fetcher: (page: number) => fetchTrendingMediaType('tv/popular', page) },
  { label: 'Action & Adventure', fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_TV_GENRES.ACTION_ADVENTURE, 'tv', page) },
  { label: 'Mystery',          fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_TV_GENRES.MYSTERY, 'tv', page) },
  { label: 'Crime',            fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_TV_GENRES.CRIME, 'tv', page) },
  { label: 'Reality',          fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_TV_GENRES.REALITY, 'tv', page) },
  { label: 'Science Fiction',  fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_TV_GENRES.SCIENCE_FICTION, 'tv', page) },
  { label: 'Comedy',           fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_TV_GENRES.COMEDY, 'tv', page) },
  { label: 'War',              fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_TV_GENRES.WAR, 'tv', page) },
  { label: 'Romance',          fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_TV_GENRES.ROMANCE, 'tv', page) },
  { label: 'Drama',            fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_TV_GENRES.DRAMA, 'tv', page) },
  { label: 'History',          fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_TV_GENRES.HISTORY, 'tv', page) },
  { label: 'Documentary',      fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_TV_GENRES.DOCUMENTARY, 'tv', page) },
];

export const Series = () => {
  const { categories, loadMore, error } = useGenreCategories(SERIES_CONFIGS);

  return (
    <div className="relative">
      <Header showNavbar={true} />
      <div className="border-t-[1.5px] border-cyan-300">
        <Genres
          sectionName="Series"
          categories={categories}
          mediaType="series"
          onLoadMore={loadMore}
          error={error}
        />
      </div>
      <Scroll />
      <Footer />
    </div>
  );
}
