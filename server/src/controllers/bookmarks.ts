import type { Request, Response } from "express";
import { bookmarks } from "@/data/bookmarks";
import { CURRENT_USER_ID } from "@/data/users";
import { createBookmarkSchema } from "@/schemas/bookmark";
import { type BookmarkCounts, type BookmarkedPost, isBookmarkFilter } from "@/types/bookmark";

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;
const SORT_FIELDS = ["bookmarkedAt", "createdAt"] as const;

function toPositiveInt(value: unknown, fallback: number): number {
  const parsed = typeof value === "string" ? Number.parseInt(value, 10) : Number.NaN;

  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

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

export function listBookmarks(req: Request, res: Response): void {
  const type = typeof req.query.type === "string" ? req.query.type : "all";

  if (!isBookmarkFilter(type)) {
    res.status(400).json({
      message: "Datos inválidos",
      errors: { type: ["Tipo inválido: usá all, snippet, article o question"] },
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
    res.status(404).json({ message: "Bookmark no encontrado" });
    return;
  }

  res.json(bookmark);
}

export function createBookmark(req: Request, res: Response): void {
  const parsed = createBookmarkSchema.safeParse(req.body);

  if (!parsed.success) {
    res.status(400).json({
      message: "Datos inválidos",
      errors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  res.status(201).json({
    idUser: CURRENT_USER_ID,
    idPost: parsed.data.idPost,
    createdAt: new Date().toISOString(),
  });
}

export function deleteBookmark(_req: Request, res: Response): void {
  res.status(204).send();
}
