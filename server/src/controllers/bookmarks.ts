import type { Request, Response } from "express";
import { bookmarks } from "@/data/bookmarks";
import { mockPosts } from "@/data/posts";
import { createBookmarkSchema } from "@/schemas/bookmark";
import { type BookmarkCounts, type BookmarkedPost, isBookmarkFilter } from "@/types/bookmark";
import { DEFAULT_LIMIT, MAX_LIMIT, toPositiveInt } from "@/utils/pagination";

const SORT_FIELDS = ["bookmarkedAt", "createdAt"] as const;

function countByType(items: BookmarkedPost[]): BookmarkCounts {
  const counts: BookmarkCounts = {
    all: items.length,
    snippet: 0,
    article: 0,
    question: 0,
  };

  for (const item of items) {
    counts[item.type] += 1;
  }

  return counts;
}

function setPostBookmarked(idPost: string, bookmarked: boolean): void {
  const post = mockPosts.find((item) => item.id === idPost);

  if (!post) return;

  post.viewer = {
    liked: post.viewer?.liked ?? false,
    reposted: post.viewer?.reposted ?? false,
    bookmarked,
  };
}

export function listBookmarks(req: Request, res: Response): void {
  const type = typeof req.query.type === "string" ? req.query.type : "all";

  if (!isBookmarkFilter(type)) {
    res.status(400).json({
      error: "Tipo inválido: usá all, snippet, article o question",
    });
    return;
  }

  const filtered = type === "all" ? bookmarks : bookmarks.filter((item) => item.type === type);

  const page = toPositiveInt(req.query.page, 1);
  const limit = Math.min(toPositiveInt(req.query.limit, DEFAULT_LIMIT), MAX_LIMIT);
  const sortBy = SORT_FIELDS.find((field) => field === req.query.sortBy) ?? "bookmarkedAt";
  const direction = req.query.order === "asc" ? 1 : -1;

  const sorted = [...filtered].sort((a, b) => {
    if (a[sortBy] === b[sortBy]) return 0;
    return a[sortBy] < b[sortBy] ? -direction : direction;
  });

  const start = (page - 1) * limit;

  res.json({
    data: sorted.slice(start, start + limit),
    meta: {
      page,
      limit,
      total: sorted.length,
      totalPages: Math.max(1, Math.ceil(sorted.length / limit)),
      counts: countByType(bookmarks),
    },
  });
}

export function getBookmark(req: Request, res: Response): void {
  const bookmark = bookmarks.find((item) => item.id === req.params.idPost);

  if (!bookmark) {
    res.status(404).json({ error: "Bookmark no encontrado" });
    return;
  }

  res.json(bookmark);
}

export function createBookmark(req: Request, res: Response): void {
  const parsed = createBookmarkSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Datos inválidos" });
    return;
  }

  const { idPost } = parsed.data;

  const existing = bookmarks.find((item) => item.id === idPost);

  if (existing) {
    res.status(201).json(existing);
    return;
  }

  const post = mockPosts.find((item) => item.id === idPost);

  if (!post) {
    res.status(404).json({ error: "Post no encontrado" });
    return;
  }

  setPostBookmarked(idPost, true);

  const bookmarked: BookmarkedPost = {
    ...post,
    viewer: {
      liked: post.viewer?.liked ?? false,
      reposted: post.viewer?.reposted ?? false,
      bookmarked: true,
    },
    bookmarkedAt: new Date().toISOString(),
  };

  bookmarks.unshift(bookmarked);

  res.status(201).json(bookmarked);
}

export function deleteBookmark(req: Request, res: Response): void {
  const index = bookmarks.findIndex((item) => item.id === req.params.idPost);

  if (index === -1) {
    res.status(404).json({ error: "Bookmark no encontrado" });
    return;
  }

  bookmarks.splice(index, 1);
  setPostBookmarked(req.params.idPost, false);

  res.status(204).send();
}
