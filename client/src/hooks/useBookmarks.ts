import { useCallback, useEffect, useState } from "react";
import { bookmarksService } from "@/services/bookmarks.service";
import type { BookmarkCounts, BookmarkedPost, BookmarkFilter } from "@/types/bookmark";

// Chico a propósito: con pocos mocks se ve el botón "Cargar más". La app original usaba 20.
const PAGE_SIZE = 5;

const EMPTY_COUNTS: BookmarkCounts = { all: 0, snippet: 0, article: 0, question: 0 };

interface UseBookmarksResult {
  items: BookmarkedPost[];
  counts: BookmarkCounts;
  isLoading: boolean;
  isLoadingMore: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => Promise<void>;
  removeBookmark: (idPost: string) => Promise<void>;
}

/**
 * Lista de guardados con filtro por tipo y paginación "Cargar más".
 * La API del prototipo no persiste, así que al quitar un guardado solo se actualiza el estado
 * local.
 */
export function useBookmarks(filter: BookmarkFilter): UseBookmarksResult {
  const [items, setItems] = useState<BookmarkedPost[]>([]);
  const [counts, setCounts] = useState<BookmarkCounts>(EMPTY_COUNTS);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    setIsLoading(true);
    setError(null);

    bookmarksService
      .list({ type: filter, page: 1, limit: PAGE_SIZE })
      .then((response) => {
        if (cancelled) return;

        setItems(response.data);
        setCounts(response.meta.counts);
        setPage(1);
        setTotalPages(response.meta.totalPages);
      })
      .catch(() => {
        if (!cancelled) setError("No se pudieron cargar los guardados");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return (): void => {
      cancelled = true;
    };
  }, [filter]);

  const loadMore = useCallback(async (): Promise<void> => {
    if (isLoadingMore || page >= totalPages) return;

    setIsLoadingMore(true);
    setError(null);

    try {
      const response = await bookmarksService.list({
        type: filter,
        page: page + 1,
        limit: PAGE_SIZE,
      });

      setItems((current) => [...current, ...response.data]);
      setPage(page + 1);
      setTotalPages(response.meta.totalPages);
    } catch {
      setError("No se pudieron cargar más guardados");
    } finally {
      setIsLoadingMore(false);
    }
  }, [filter, isLoadingMore, page, totalPages]);

  const removeBookmark = useCallback(
    async (idPost: string): Promise<void> => {
      const target = items.find((item) => item.id === idPost);
      if (!target) return;

      setError(null);

      try {
        await bookmarksService.remove(idPost);
      } catch {
        setError("No se pudo quitar el guardado");
        return;
      }

      setItems((current) => current.filter((item) => item.id !== idPost));
      setCounts((current) => ({
        ...current,
        all: current.all - 1,
        [target.type]: current[target.type] - 1,
      }));
    },
    [items],
  );

  return {
    items,
    counts,
    isLoading,
    isLoadingMore,
    error,
    hasMore: page < totalPages,
    loadMore,
    removeBookmark,
  };
}
