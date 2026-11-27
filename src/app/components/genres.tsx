'use client'

import { Category } from "./category"
import { MediaType } from "../lib/constants";
import { CategoryRow } from "../hooks/useGenreCategories";

interface GenreProps {
  sectionName: string;
  categories: CategoryRow[];
  mediaType: MediaType;
  onLoadMore?: (index: number) => void;
  error?: string | null;
}

export const Genres = ({
  sectionName,
  categories,
  mediaType,
  onLoadMore,
  error = null,
}: GenreProps) => {
  if (error) {
    return (
      <div className="flex items-center justify-center p-10 text-red-400">
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div>
      {categories.map((row, index) => (
        <div key={index}>
          <Category
            category_name={`${row.label} ${sectionName}`}
            content={row.items}
            mediaType={mediaType}
            isLoading={row.isLoading}
            hasMore={row.nextPage !== null}
            isLoadingMore={row.isLoadingMore}
            loadMoreFailed={row.loadMoreFailed}
            onLoadMore={onLoadMore ? () => onLoadMore(index) : undefined}
          />
        </div>
      ))}
    </div>
  );
}
