import { randomUUID } from "node:crypto";
import type { Request, Response } from "express";
import type { ZodError, ZodTypeAny } from "zod";

import { CURRENT_USER_ID } from "@/data/users";
import { authorOf, comments } from "@/data/comments";
import {
  createCommentSchema,
  type UpdateCommentInput,
  updateCommentSchema,
} from "@/schemas/comment";
import type { Comment } from "@/types/comment";

const DEFAULT_LIMIT = 10;
const MAX_LIMIT = 100;

function toPositiveInt(value: unknown, fallback: number): number {
  const parsed = typeof value === "string" ? Number.parseInt(value, 10) : Number.NaN;

  return Number.isInteger(parsed) && parsed > 0 ? parsed : fallback;
}

function sendValidationError(res: Response, error: ZodError): void {
  res.status(400).json({ message: "Datos inválidos", errors: error.flatten().fieldErrors });
}

function sendNotFound(res: Response): void {
  res.status(404).json({ message: "Comentario no encontrado" });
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

  const page = toPositiveInt(req.query.page, 1);
  const limit = Math.min(toPositiveInt(req.query.limit, DEFAULT_LIMIT), MAX_LIMIT);
  const direction = req.query.order === "asc" ? 1 : -1;

  const sorted = [...items].sort((a, b) => {
    if (a.createdAt === b.createdAt) return 0;
    return a.createdAt < b.createdAt ? -direction : direction;
  });

  const start = (page - 1) * limit;
  const totalPages = Math.max(1, Math.ceil(sorted.length / limit));

  res.set("Cache-Control", "no-store");

  res.json({
    data: sorted.slice(start, start + limit),
    meta: { page, limit, total: sorted.length, totalPages },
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

  const created: Comment = {
    id: randomUUID(),
    idPost,
    idParent: idParent ?? null,
    idUser: CURRENT_USER_ID,
    codeLine: null,
    content,
    createdAt: new Date().toISOString(),
    author: authorOf(CURRENT_USER_ID),
  };

  comments.push(created);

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
  if (!comments.some((item) => item.id === req.params.id)) {
    sendNotFound(res);
    return;
  }

  res.status(204).send();
}
