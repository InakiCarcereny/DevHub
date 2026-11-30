import { useCallback, useEffect, useState } from "react";
import { bookmarksService } from "@/services/bookmarks.service";

interface UseBookmarkToggleResult {
  bookmarked: boolean;
  isPending: boolean;
  toggle: () => Promise<void>;
}

export function useBookmarkToggle(
  idPost: string,
  initialBookmarked: boolean,
): UseBookmarkToggleResult {
  const [bookmarked, setBookmarked] = useState(initialBookmarked);
  const [isPending, setIsPending] = useState(false);

  useEffect(() => {
    setBookmarked(initialBookmarked);
  }, [initialBookmarked]);

  const toggle = useCallback(async (): Promise<void> => {
    if (isPending) return;

    const previous = bookmarked;

    setBookmarked(!previous);
    setIsPending(true);

    try {
      if (previous) {
        await bookmarksService.remove(idPost);
      } else {
        await bookmarksService.add(idPost);
      }
    } catch {
      setBookmarked(previous);
    } finally {
      setIsPending(false);
    }
  }, [bookmarked, idPost, isPending]);

  return { bookmarked, isPending, toggle };
}
