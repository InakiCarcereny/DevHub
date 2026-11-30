import type { Post, PostType } from "@/types/post";

export type BookmarkFilter = "all" | PostType;

export type BookmarkCounts = Record<BookmarkFilter, number>;

/** Post guardado, tal como lo devuelve GET /api/v1/bookmarks: un Post más la fecha de guardado. */
export type BookmarkedPost = Post & { bookmarkedAt: string };

export interface BookmarksMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  /** Cantidad por tipo, sin aplicar el filtro: alimenta los contadores de las pestañas. */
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
