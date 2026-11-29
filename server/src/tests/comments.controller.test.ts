import { describe, expect, it } from "vitest";
import {
  createComment,
  deleteComment,
  getComment,
  listComments,
  patchComment,
  replaceComment,
} from "../controllers/comments.controller";
import { callHandler as run } from "../tests/http-helpers";

describe("comments controller", () => {
  it("lista paginado y filtra por idPost", () => {
    const res = run(listComments, {
      query: { idPost: "mock-post-1", limit: "3", sortBy: "createdAt", order: "asc" },
    });
    const body = res.body as {
      data: { idPost: string }[];
      meta: { total: number; limit: number; totalPages: number };
    };

    expect(res.statusCode).toBe(200);
    expect(body.data).toHaveLength(3);
    expect(body.data.every((comment) => comment.idPost === "mock-post-1")).toBe(true);
    expect(body.meta.limit).toBe(3);
    expect(body.meta.totalPages).toBe(Math.ceil(body.meta.total / 3));
  });

  it("idParent=null devuelve solo comentarios de primer nivel", () => {
    const res = run(listComments, { query: { idPost: "mock-post-1", idParent: "null" } });
    const body = res.body as { data: { idParent: string | null }[] };

    expect(body.data.length).toBeGreaterThan(0);
    expect(body.data.every((comment) => comment.idParent === null)).toBe(true);
  });

  it("devuelve el detalle o 404", () => {
    expect(run(getComment, { params: { id: "mock-comment-1" } }).statusCode).toBe(200);
    expect(run(getComment, { params: { id: "nope" } }).statusCode).toBe(404);
  });

  it("POST responde 201 con el autor mock y sin persistir", () => {
    const before = (
      run(listComments, { query: { limit: "100" } }).body as { meta: { total: number } }
    ).meta.total;
    const res = run(createComment, {
      body: { content: "  hola  ", idPost: "mock-post-1", idParent: "mock-comment-1" },
    });
    const created = res.body as { content: string; idParent: string; author: { username: string } };
    const after = (
      run(listComments, { query: { limit: "100" } }).body as { meta: { total: number } }
    ).meta.total;

    expect(res.statusCode).toBe(201);
    expect(created.content).toBe("hola");
    expect(created.idParent).toBe("mock-comment-1");
    expect(created.author.username).toBe("iñaki");
    expect(after).toBe(before);
  });

  it("POST valida el body", () => {
    const res = run(createComment, { body: { content: "   ", idPost: "mock-post-1" } });

    expect(res.statusCode).toBe(400);
    expect(res.body).toMatchObject({ errors: { content: ["El comentario no puede estar vacío"] } });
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
