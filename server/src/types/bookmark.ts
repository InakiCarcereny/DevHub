import type { Post } from "@/types/post";

export const BOOKMARK_FILTERS = ["all", "snippet", "article", "question"] as const;
export type BookmarkFilter = (typeof BOOKMARK_FILTERS)[number];

export type BookmarkCounts = Record<BookmarkFilter, number>;

export function isBookmarkFilter(value: string): value is BookmarkFilter {
  return (BOOKMARK_FILTERS as readonly string[]).includes(value);
}

export type BookmarkedPost = Post & { bookmarkedAt: string };
