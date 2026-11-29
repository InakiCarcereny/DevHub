import { randomUUID } from "node:crypto";
import type { Request, Response } from "express";
import type { ZodError, ZodTypeAny } from "zod";
import { comments } from "../mocks/comments.mock";
import {
  createCommentSchema,
  type UpdateCommentInput,
  updateCommentSchema,
} from "../schemas/comment";
import type { Comment } from "../types/comment";

// El login del prototipo es simulado: las mutaciones actúan siempre como este usuario.
const MOCK_CURRENT_USER = { id: "mock-user-1", username: "iñaki", avatarUrl: null };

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

/**
 * GET /api/v1/comments?idPost=&idParent=&idUser=&page=&limit=&sortBy=&order=
 * Solo se puede ordenar por createdAt. idParent=null devuelve los comentarios de primer nivel.
 */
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

  res.json({
    data: sorted.slice(start, start + limit),
    meta: { page, limit, total: sorted.length, totalPages },
  });
}

/** GET /api/v1/comments/:id */
export function getComment(req: Request, res: Response): void {
  const comment = comments.find((item) => item.id === req.params.id);

  if (!comment) {
    sendNotFound(res);
    return;
  }

  res.json(comment);
}

/** POST /api/v1/comments: responde 201 con el comentario nuevo, sin guardarlo. */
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
    idUser: MOCK_CURRENT_USER.id,
    codeLine: null,
    content,
    createdAt: new Date().toISOString(),
    author: { ...MOCK_CURRENT_USER },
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

/** PUT /api/v1/comments/:id: reemplazo completo (content obligatorio), sin guardar. */
export function replaceComment(req: Request, res: Response): void {
  applyUpdate(req, res, updateCommentSchema);
}

/** PATCH /api/v1/comments/:id: actualización parcial, sin guardar. */
export function patchComment(req: Request, res: Response): void {
  applyUpdate(req, res, updateCommentSchema.partial());
}

/** DELETE /api/v1/comments/:id: responde 204 sin borrar nada. */
export function deleteComment(req: Request, res: Response): void {
  if (!comments.some((item) => item.id === req.params.id)) {
    sendNotFound(res);
    return;
  }

  res.status(204).send();
}
