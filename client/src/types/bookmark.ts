// TODO(posts): reutilizar PostType y el tipo Post compartido cuando exista types/post.ts.
export type PostType = "article" | "question" | "snippet";

export type BookmarkFilter = "all" | PostType;

export type BookmarkCounts = Record<BookmarkFilter, number>;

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

export interface BookmarksMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  /** Cantidad por tipo, sin aplicar el filtro: alimenta los contadores de las pestañas. */
  counts: BookmarkCounts;
}

export interface BookmarkRecord {
  idUser: string;
  idPost: string;
  createdAt: string;
}

export interface BookmarksPage {
  data: BookmarkedPost[];
  meta: BookmarksMeta;
}
