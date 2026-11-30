import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { BookmarkCard } from "@/components/BookmarkCard";
import type { BookmarkedPost } from "@/types/bookmark";

const post: BookmarkedPost = {
  id: "mock-post-2",
  type: "snippet",
  title: "Sumar con iteradores",
  content: "Snippet rapidito para sumar un vector.",
  codeFilename: "main.rs",
  codeLanguage: "rust",
  codeSnippet: "let sum: i32 = nums.iter().sum();",
  imageUrl: null,
  createdAt: "2026-11-21T09:15:00Z",
  bookmarkedAt: "2026-11-26T18:30:00Z",
  author: { id: "mock-user-3", username: "mica_codes", avatarUrl: null },
  tags: [{ id: "mock-tag-rust", label: "rust" }],
  likesCount: 41,
  commentsCount: 6,
  sharesCount: 3,
};

describe("BookmarkCard", () => {
  it("muestra título, autor, código y tags", () => {
    render(
      <MemoryRouter>
        <BookmarkCard onRemove={vi.fn()} post={post} />
      </MemoryRouter>,
    );

    expect(screen.getByRole("link", { name: "Sumar con iteradores" })).toBeInTheDocument();
    expect(screen.getByText("@mica_codes")).toBeInTheDocument();
    expect(screen.getByText(/nums\.iter\(\)\.sum\(\)/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "#rust" })).toHaveAttribute("href", "/tags/rust");
  });

  it("llama a onRemove con el id del post", async () => {
    const onRemove = vi.fn();
    render(
      <MemoryRouter>
        <BookmarkCard onRemove={onRemove} post={post} />
      </MemoryRouter>,
    );

    await userEvent.click(screen.getByRole("button", { name: "Quitar de guardados" }));

    expect(onRemove).toHaveBeenCalledWith("mock-post-2");
  });
});
