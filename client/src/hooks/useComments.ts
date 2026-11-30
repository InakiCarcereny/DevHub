import { useCallback, useEffect, useMemo, useState } from "react";
import type { CreateCommentInput } from "@/schemas/comment";
import type { ActionResult } from "@/services/api-result";
import { createComment, listComments } from "@/services/comments";
import type { CommentThread, PostComment } from "@/types/comment";
import { buildCommentThreads, countThreadComments } from "@/utils/comment-threads";

const PAGE_SIZE = 100;

const LOAD_ERROR = "No se pudieron cargar los comentarios";

interface UseCommentsResult {
  threads: CommentThread[];
  total: number;
  isLoading: boolean;
  error: string | null;
  addComment: (input: CreateCommentInput) => Promise<ActionResult>;
}

export function useComments(idPost: string): UseCommentsResult {
  const [comments, setComments] = useState<PostComment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadComments = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await listComments({
        idPost,
        limit: PAGE_SIZE,
        order: "asc",
      });

      setComments(response.data);
    } catch {
      setError(LOAD_ERROR);
    } finally {
      setIsLoading(false);
    }
  }, [idPost]);

  useEffect(() => {
    void loadComments();
  }, [loadComments]);

  const addComment = useCallback(
    async (input: CreateCommentInput): Promise<ActionResult> => {
      const result = await createComment(input);

      if (result.error) {
        return result;
      }

      try {
        const response = await listComments({
          idPost,
          limit: PAGE_SIZE,
          order: "asc",
        });

        setComments(response.data);
      } catch {
        return { error: LOAD_ERROR };
      }

      return { success: true };
    },
    [idPost],
  );

  const threads = useMemo(() => buildCommentThreads(comments), [comments]);

  const total = useMemo(() => countThreadComments(threads), [threads]);

  return {
    threads,
    total,
    isLoading,
    error,
    addComment,
  };
}
