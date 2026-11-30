import type { Post } from "./post";

export const BOOKMARK_FILTERS = ["all", "snippet", "article", "question"] as const;
export type BookmarkFilter = (typeof BOOKMARK_FILTERS)[number];

export type BookmarkCounts = Record<BookmarkFilter, number>;

export function isBookmarkFilter(value: string): value is BookmarkFilter {
  return (BOOKMARK_FILTERS as readonly string[]).includes(value);
}

/**
 * Post guardado por el usuario: el mismo Post de la API de posts más `bookmarkedAt`
 * (columna created_at de la tabla bookmarks).
 */
export type BookmarkedPost = Post & { bookmarkedAt: string };
