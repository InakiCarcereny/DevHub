import type { Request, Response } from "express";
import { describe, expect, it } from "vitest";
import {
  createBookmark,
  deleteBookmark,
  getBookmark,
  listBookmarks,
} from "../controllers/bookmarks.controller";

interface FakeRes {
  statusCode: number;
  body: unknown;
  status: (code: number) => FakeRes;
  json: (payload: unknown) => FakeRes;
  send: () => FakeRes;
}

function run(
  handler: (req: Request, res: Response) => void,
  req: { query?: object; params?: object; body?: unknown },
): FakeRes {
  const res: FakeRes = {
    statusCode: 200,
    body: undefined,
    status(code) {
      res.statusCode = code;
      return res;
    },
    json(payload) {
      res.body = payload;
      return res;
    },
    send() {
      return res;
    },
  };

  handler(
    { query: {}, params: {}, body: {}, ...req } as unknown as Request,
    res as unknown as Response,
  );

  return res;
}

interface ListBody {
  data: { id: string; type: string; bookmarkedAt: string }[];
  meta: {
    total: number;
    totalPages: number;
    counts: { all: number; snippet: number; article: number; question: number };
  };
}

describe("bookmarks controller", () => {
  it("lista los más recientemente guardados primero", () => {
    const body = run(listBookmarks, { query: { limit: "100" } }).body as ListBody;
    const dates = body.data.map((item) => item.bookmarkedAt);

    expect(dates).toEqual([...dates].sort().reverse());
  });

  it("filtra por tipo pero deja los contadores sin filtrar", () => {
    const body = run(listBookmarks, { query: { type: "snippet", limit: "100" } }).body as ListBody;

    expect(body.data.length).toBeGreaterThan(0);
    expect(body.data.every((item) => item.type === "snippet")).toBe(true);
    expect(body.meta.total).toBe(body.meta.counts.snippet);
    expect(body.meta.counts.all).toBe(
      body.meta.counts.snippet + body.meta.counts.article + body.meta.counts.question,
    );
  });

  it("pagina", () => {
    const body = run(listBookmarks, { query: { limit: "4", page: "3" } }).body as ListBody;

    expect(body.data.length).toBeLessThanOrEqual(4);
    expect(body.meta.totalPages).toBe(Math.ceil(body.meta.total / 4));
  });

  it("rechaza un tipo inválido con 400", () => {
    const res = run(listBookmarks, { query: { type: "video" } });

    expect(res.statusCode).toBe(400);
    expect(res.body).toMatchObject({ errors: { type: expect.any(Array) } });
  });

  it("devuelve el detalle o 404", () => {
    expect(run(getBookmark, { params: { idPost: "mock-post-1" } }).statusCode).toBe(200);
    expect(run(getBookmark, { params: { idPost: "nope" } }).statusCode).toBe(404);
  });

  it("POST responde 201 con el usuario mock y valida idPost", () => {
    const created = run(createBookmark, { body: { idPost: "mock-post-9" } });

    expect(created.statusCode).toBe(201);
    expect(created.body).toMatchObject({ idUser: "mock-user-1", idPost: "mock-post-9" });
    expect(run(createBookmark, { body: {} }).statusCode).toBe(400);
  });

  it("DELETE es idempotente", () => {
    expect(run(deleteBookmark, { params: { idPost: "mock-post-1" } }).statusCode).toBe(204);
    expect(run(deleteBookmark, { params: { idPost: "nope" } }).statusCode).toBe(204);
  });
});
