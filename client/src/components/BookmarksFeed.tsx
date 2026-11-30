import type { JSX } from "react";
import { BookmarkCard } from "@/components/BookmarkCard";
import type { BookmarkedPost } from "@/types/bookmark";

interface BookmarksFeedProps {
  posts: BookmarkedPost[];
  emptyMessage: string;
  error: string | null;
  hasMore: boolean;
  isLoadingMore: boolean;
  onLoadMore: () => void;
  onRemove: (idPost: string) => void;
}

export function BookmarksFeed({
  posts,
  emptyMessage,
  error,
  hasMore,
  isLoadingMore,
  onLoadMore,
  onRemove,
}: BookmarksFeedProps): JSX.Element {
  if (posts.length === 0) {
    return (
      <p className="py-10 text-center font-mono text-sm text-[#878992]">{error ?? emptyMessage}</p>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {posts.map((post) => (
        <BookmarkCard key={post.id} onRemove={onRemove} post={post} />
      ))}

      {error && (
        <span className="text-center text-sm font-medium text-red-400" role="alert">
          {error}
        </span>
      )}

      {hasMore && (
        <div className="flex justify-center">
          <button
            className="cursor-pointer rounded-lg px-4 py-2 text-[13px] font-semibold text-[#676b72] hover:bg-white hover:text-black"
            disabled={isLoadingMore}
            onClick={onLoadMore}
            type="button"
          >
            {isLoadingMore ? "Cargando..." : "Cargar más"}
          </button>
        </div>
      )}
    </div>
  );
}
