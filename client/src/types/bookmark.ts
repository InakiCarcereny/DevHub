import type { Post, PostType } from "@/types/post";

export type BookmarkFilter = "all" | PostType;

export type BookmarkCounts = Record<BookmarkFilter, number>;

export type BookmarkedPost = Post & { bookmarkedAt: string };

export interface BookmarksMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  counts: BookmarkCounts;
}

export interface BookmarksPage {
  data: BookmarkedPost[];
  meta: BookmarksMeta;
}

export interface BookmarkRecord {
  idUser: string;
  idPost: string;
  createdAt: string;
}
