import { describe, expect, it } from "vitest";
import type { PostComment } from "../types/comment";
import { buildCommentThreads, countThreadComments } from "@/utils/comment-threads";

function makeComment(id: string, idParent: string | null = null): PostComment {
  return {
    id,
    idPost: "mock-post-1",
    idParent,
    idUser: "mock-user-1",
    codeLine: null,
    content: `contenido ${id}`,
    createdAt: "2026-11-20T15:00:00Z",
    author: { id: "mock-user-1", username: "iñaki", avatarUrl: null },
  };
}

describe("buildCommentThreads", () => {
  it("anida las respuestas bajo su comentario padre", () => {
    const threads = buildCommentThreads([
      makeComment("1"),
      makeComment("2", "1"),
      makeComment("3", "2"),
      makeComment("4"),
    ]);

    expect(threads.map((thread) => thread.id)).toEqual(["1", "4"]);
    expect(threads[0].replies.map((reply) => reply.id)).toEqual(["2"]);
    expect(threads[0].replies[0].replies.map((reply) => reply.id)).toEqual(["3"]);
  });

  it("muestra como primer nivel una respuesta cuyo padre no está en la lista", () => {
    const threads = buildCommentThreads([makeComment("2", "no-esta")]);

    expect(threads.map((thread) => thread.id)).toEqual(["2"]);
  });

  it("devuelve lista vacía sin comentarios", () => {
    expect(buildCommentThreads([])).toEqual([]);
  });

  it("no modifica los comentarios originales", () => {
    const original = makeComment("1");
    buildCommentThreads([original]);

    expect(original).not.toHaveProperty("replies");
  });
});

describe("countThreadComments", () => {
  it("cuenta comentarios y respuestas de todos los niveles", () => {
    const threads = buildCommentThreads([
      makeComment("1"),
      makeComment("2", "1"),
      makeComment("3", "2"),
      makeComment("4"),
    ]);

    expect(countThreadComments(threads)).toBe(4);
  });
});
