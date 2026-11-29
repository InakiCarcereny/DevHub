export type PostType = "article" | "question" | "snippet";

export const BOOKMARK_FILTERS = ["all", "snippet", "article", "question"] as const;
export type BookmarkFilter = (typeof BOOKMARK_FILTERS)[number];

export type BookmarkCounts = Record<BookmarkFilter, number>;

export function isBookmarkFilter(value: string): value is BookmarkFilter {
  return (BOOKMARK_FILTERS as readonly string[]).includes(value);
}

export interface BookmarkedPost {
  id: string;
  type: PostType;
  title: string;
  content: string;
  codeFilename: string | null;
  codeLanguage: string | null;
  codeSnippet: string | null;
  imageUrl: string | null;
  createdAt: string;
  bookmarkedAt: string;
  author: { id: string; username: string; avatarUrl: string | null };
  tags: { id: string; label: string }[];
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
}
