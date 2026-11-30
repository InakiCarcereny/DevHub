import type { JSX } from "react";
import { useState } from "react";
import { BookmarksFeed } from "@/components/BookmarksFeed";
import { BookmarksTabs } from "@/components/BookmarksTabs";
import { useBookmarks } from "@/hooks/useBookmarks";
import type { BookmarkFilter } from "@/types/bookmark";

const EMPTY_MESSAGES: Record<BookmarkFilter, string> = {
  all: "Todavía no guardaste nada.",
  snippet: "Todavía no guardaste snippets.",
  article: "Todavía no guardaste artículos.",
  question: "Todavía no guardaste preguntas.",
};

export default function Bookmarks(): JSX.Element {
  const [filter, setFilter] = useState<BookmarkFilter>("all");
  const { items, counts, isLoading, isLoadingMore, error, hasMore, loadMore, removeBookmark } =
    useBookmarks(filter);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[#171b22]">Guardados</h1>

        <span className="text-[13px] font-light text-[#7e8288]">
          {counts.all} {counts.all === 1 ? "elemento" : "elementos"}
        </span>
      </div>

      <BookmarksTabs activeFilter={filter} counts={counts} onChange={setFilter} />

      {isLoading ? (
        <p className="py-10 text-center font-mono text-sm text-[#878992]">Cargando...</p>
      ) : (
        <BookmarksFeed
          emptyMessage={EMPTY_MESSAGES[filter]}
          error={error}
          hasMore={hasMore}
          isLoadingMore={isLoadingMore}
          onLoadMore={loadMore}
          onRemove={removeBookmark}
          posts={items}
        />
      )}
    </div>
  );
}
