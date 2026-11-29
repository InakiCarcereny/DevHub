import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CommentList } from "@/components/CommentList";
import type { CommentThread } from "@/types/comment";

const author = { id: "mock-user-2", username: "ivan.dev", avatarUrl: null };

function makeThread(id: string, content: string, replies: CommentThread[] = []): CommentThread {
  return {
    id,
    idPost: "mock-post-1",
    idParent: null,
    idUser: author.id,
    codeLine: null,
    content,
    createdAt: "2026-11-20T15:00:00Z",
    author,
    replies,
  };
}

describe("CommentList", () => {
  it("muestra el estado vacío", () => {
    render(<CommentList idPost="mock-post-1" onSubmit={vi.fn()} threads={[]} />);

    expect(screen.getByText(/Todavía no hay comentarios/)).toBeInTheDocument();
  });

  it("renderiza comentarios y sus respuestas", () => {
    const threads = [makeThread("1", "Comentario raíz", [makeThread("2", "Respuesta anidada")])];

    render(<CommentList idPost="mock-post-1" onSubmit={vi.fn()} threads={threads} />);

    expect(screen.getByText("Comentario raíz")).toBeInTheDocument();
    expect(screen.getByText("Respuesta anidada")).toBeInTheDocument();
    expect(screen.getAllByRole("button", { name: "Responder" })).toHaveLength(2);
  });
});
