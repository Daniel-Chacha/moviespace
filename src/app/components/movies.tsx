'use client'
import { Header } from "./header"
import { Genres } from "./genres"
import { Footer } from "./footer"
import Scroll from "./scroll"
import { useGenreCategories } from "../hooks/useGenreCategories"
import { fetchMediaTypeByGenres, fetchTrendingMediaType } from "../lib/tmdb"
import { TMDB_MOVIE_GENRES } from "../lib/constants"

const MOVIE_CONFIGS = [
  { label: '🔥 Trending',      fetcher: (page: number) => fetchTrendingMediaType('trending/movie/week', page) },
  { label: 'Action',           fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_MOVIE_GENRES.ACTION, 'movie', page) },
  { label: 'Adventure',        fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_MOVIE_GENRES.ADVENTURE, 'movie', page) },
  { label: 'Mystery',          fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_MOVIE_GENRES.MYSTERY, 'movie', page) },
  { label: 'Crime',            fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_MOVIE_GENRES.CRIME, 'movie', page) },
  { label: 'Thriller',         fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_MOVIE_GENRES.THRILLER, 'movie', page) },
  { label: 'Science Fiction',  fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_MOVIE_GENRES.SCIENCE_FICTION, 'movie', page) },
  { label: 'Comedy',           fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_MOVIE_GENRES.COMEDY, 'movie', page) },
  { label: 'War',              fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_MOVIE_GENRES.WAR, 'movie', page) },
  { label: 'Romance',          fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_MOVIE_GENRES.ROMANCE, 'movie', page) },
  { label: 'Drama',            fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_MOVIE_GENRES.DRAMA, 'movie', page) },
  { label: 'History',          fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_MOVIE_GENRES.HISTORY, 'movie', page) },
  { label: 'Documentary',      fetcher: (page: number) => fetchMediaTypeByGenres(TMDB_MOVIE_GENRES.DOCUMENTARY, 'movie', page) },
];

export default function Movies() {
  const { categories, loadMore, error } = useGenreCategories(MOVIE_CONFIGS);

  return (
    <div>
      <Header showNavbar={true} />
      <div className="border-t-[1.5px] border-cyan-300">
        <Genres
          sectionName="Movies"
          categories={categories}
          mediaType="movie"
          onLoadMore={loadMore}
          error={error}
        />
      </div>
      <Scroll />
      <Footer />
    </div>
  );
}
