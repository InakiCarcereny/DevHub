import { randomUUID } from "node:crypto";
import type { Request, Response } from "express";
import type { ZodError, ZodTypeAny } from "zod";
import { CURRENT_USER_ID, mockUsers } from "../data/users";
import { comments } from "../mocks/comments.mock";
import {
  createCommentSchema,
  type UpdateCommentInput,
  updateCommentSchema,
} from "../schemas/comment";
import type { Comment } from "../types/comment";

const SORT_FIELDS = ["createdAt"] as const;
type SortField = (typeof SORT_FIELDS)[number];

function isSortField(value: string): value is SortField {
  return (SORT_FIELDS as readonly string[]).includes(value);
}

function sendNotFound(res: Response): void {
  res.status(404).json({ error: "Comentario no encontrado" });
}

function sendValidationError(res: Response, error: ZodError): void {
  res.status(400).json({ error: error.issues[0]?.message ?? "Datos inválidos" });
}

export function listComments(req: Request, res: Response): void {
  const { idPost, idParent, idUser } = req.query;
  let items: Comment[] = comments;

  if (typeof idPost === "string") {
    items = items.filter((comment) => comment.idPost === idPost);
  }

  if (typeof idUser === "string") {
    items = items.filter((comment) => comment.idUser === idUser);
  }

  if (idParent === "null") {
    items = items.filter((comment) => comment.idParent === null);
  } else if (typeof idParent === "string") {
    items = items.filter((comment) => comment.idParent === idParent);
  }

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const requestedSortBy = String(req.query.sortBy ?? "createdAt");
  const sortBy: SortField = isSortField(requestedSortBy) ? requestedSortBy : "createdAt";
  const order = String(req.query.order ?? "desc") === "desc" ? "desc" : "asc";

  const sorted = [...items].sort((a, b) =>
    order === "asc" ? a[sortBy].localeCompare(b[sortBy]) : b[sortBy].localeCompare(a[sortBy]),
  );

  const start = (page - 1) * limit;
  res.json({
    data: sorted.slice(start, start + limit),
    meta: {
      limit,
      page,
      total: items.length,
      totalPages: Math.ceil(items.length / limit),
    },
  });
}

export function getComment(req: Request, res: Response): void {
  const comment = comments.find((item) => item.id === req.params.id);

  if (!comment) {
    sendNotFound(res);
    return;
  }

  res.json(comment);
}

export function createComment(req: Request, res: Response): void {
  const parsed = createCommentSchema.safeParse(req.body);

  if (!parsed.success) {
    sendValidationError(res, parsed.error);
    return;
  }

  const { content, idPost, idParent } = parsed.data;

  const currentUser = mockUsers.find((user) => user.id === CURRENT_USER_ID);
  if (!currentUser) {
    res.status(404).json({ error: "Usuario no encontrado" });
    return;
  }

  const created: Comment = {
    id: randomUUID(),
    idPost,
    idParent: idParent ?? null,
    idUser: currentUser.id,
    codeLine: null,
    content,
    createdAt: new Date().toISOString(),
    author: {
      id: currentUser.id,
      username: currentUser.username,
      avatarUrl: currentUser.avatarUrl,
    },
  };

  res.status(201).json(created);
}

function applyUpdate(req: Request, res: Response, schema: ZodTypeAny): void {
  const existing = comments.find((item) => item.id === req.params.id);

  if (!existing) {
    sendNotFound(res);
    return;
  }

  const parsed = schema.safeParse(req.body);

  if (!parsed.success) {
    sendValidationError(res, parsed.error);
    return;
  }

  const changes = parsed.data as Partial<UpdateCommentInput>;

  res.json({ ...existing, ...changes });
}

export function replaceComment(req: Request, res: Response): void {
  applyUpdate(req, res, updateCommentSchema);
}

export function patchComment(req: Request, res: Response): void {
  applyUpdate(req, res, updateCommentSchema.partial());
}

export function deleteComment(req: Request, res: Response): void {
  const exists = comments.some((item) => item.id === req.params.id);

  if (!exists) {
    sendNotFound(res);
    return;
  }

  res.status(204).send();
}
