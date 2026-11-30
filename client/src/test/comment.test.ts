import { describe, expect, it } from "vitest";
import { createCommentSchema } from "../schemas/comment";

describe("createCommentSchema", () => {
  it("acepta un comentario válido y recorta los espacios", () => {
    const result = createCommentSchema.safeParse({ content: "  hola  ", idPost: "mock-post-1" });

    expect(result.success).toBe(true);
    expect(result.success && result.data.content).toBe("hola");
  });

  it("rechaza un comentario vacío", () => {
    const result = createCommentSchema.safeParse({ content: "   ", idPost: "mock-post-1" });

    expect(result.success).toBe(false);
    expect(!result.success && result.error.flatten().fieldErrors.content).toEqual([
      "El comentario no puede estar vacío",
    ]);
  });

  it("rechaza más de 2000 caracteres", () => {
    const result = createCommentSchema.safeParse({
      content: "a".repeat(2001),
      idPost: "mock-post-1",
    });

    expect(result.success).toBe(false);
  });

  it("exige idPost", () => {
    expect(createCommentSchema.safeParse({ content: "hola" }).success).toBe(false);
  });
});
