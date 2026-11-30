import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { BookmarksTabs } from "@/components/BookmarksTabs";

const counts = { all: 11, snippet: 4, article: 4, question: 3 };

describe("BookmarksTabs", () => {
  it("muestra el contador de cada pestaña y marca la activa", () => {
    render(<BookmarksTabs activeFilter="snippet" counts={counts} onChange={vi.fn()} />);

    expect(screen.getByRole("tab", { name: "todos 11" })).toHaveAttribute("aria-selected", "false");
    expect(screen.getByRole("tab", { name: "snippets 4" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getByRole("tab", { name: "preguntas 3" })).toBeInTheDocument();
  });

  it("avisa qué filtro eligió el usuario", async () => {
    const onChange = vi.fn();
    render(<BookmarksTabs activeFilter="all" counts={counts} onChange={onChange} />);

    await userEvent.click(screen.getByRole("tab", { name: "artículos 4" }));

    expect(onChange).toHaveBeenCalledWith("article");
  });
});
