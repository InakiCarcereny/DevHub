import type { Request, Response } from "express";
import { describe, expect, it } from "vitest";
import {
  createComment,
  deleteComment,
  getComment,
  listComments,
  patchComment,
  replaceComment,
} from "../controllers/comments.controller";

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
  data: { idPost: string; idParent: string | null }[];
  meta: { total: number; limit: number; totalPages: number };
}

function list(query: object): ListBody {
  return run(listComments, { query }).body as ListBody;
}

describe("comments controller", () => {
  it("lista paginado y filtra por idPost", () => {
    const res = run(listComments, {
      query: { idPost: "mock-post-1", limit: "3", sortBy: "createdAt", order: "asc" },
    });
    const body = res.body as ListBody;

    expect(res.statusCode).toBe(200);
    expect(body.data).toHaveLength(3);
    expect(body.data.every((comment) => comment.idPost === "mock-post-1")).toBe(true);
    expect(body.meta.limit).toBe(3);
    expect(body.meta.totalPages).toBe(Math.ceil(body.meta.total / 3));
  });

  it("respeta order asc y desc", () => {
    const asc = list({ order: "asc", limit: "100" }).data;
    const desc = list({ order: "desc", limit: "100" }).data;

    expect(asc.length).toBeGreaterThan(0);
    expect([...asc].reverse()).toEqual(desc);
  });

  it("idParent=null devuelve solo comentarios de primer nivel", () => {
    const body = list({ idPost: "mock-post-1", idParent: "null" });

    expect(body.data.length).toBeGreaterThan(0);
    expect(body.data.every((comment) => comment.idParent === null)).toBe(true);
  });

  it("devuelve el detalle o 404", () => {
    expect(run(getComment, { params: { id: "mock-comment-1" } }).statusCode).toBe(200);
    expect(run(getComment, { params: { id: "nope" } }).statusCode).toBe(404);
  });

  it("POST responde 201 con el autor mock y sin persistir", () => {
    const before = list({ limit: "100" }).meta.total;
    const res = run(createComment, {
      body: { content: "  hola  ", idPost: "mock-post-1", idParent: "mock-comment-1" },
    });
    const created = res.body as {
      content: string;
      idParent: string;
      author: { username: string };
    };

    expect(res.statusCode).toBe(201);
    expect(created.content).toBe("hola");
    expect(created.idParent).toBe("mock-comment-1");
    expect(created.author.username).toBe("iñaki");
    expect(list({ limit: "100" }).meta.total).toBe(before);
  });

  it("POST valida el body", () => {
    const res = run(createComment, { body: { content: "   ", idPost: "mock-post-1" } });

    expect(res.statusCode).toBe(400);
    expect(res.body).toMatchObject({
      errors: { content: ["El comentario no puede estar vacío"] },
    });
  });

  it("PUT exige content, PATCH no", () => {
    const params = { id: "mock-comment-1" };

    expect(run(replaceComment, { params, body: {} }).statusCode).toBe(400);
    expect(run(patchComment, { params, body: {} }).statusCode).toBe(200);
    expect(run(patchComment, { params, body: { content: "editado" } }).body).toMatchObject({
      id: "mock-comment-1",
      content: "editado",
    });
  });

  it("DELETE responde 204 o 404", () => {
    expect(run(deleteComment, { params: { id: "mock-comment-1" } }).statusCode).toBe(204);
    expect(run(deleteComment, { params: { id: "nope" } }).statusCode).toBe(404);
  });
});
