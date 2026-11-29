import { isAxiosError } from "axios";
import { useCallback, useEffect, useMemo, useState } from "react";
import type { CreateCommentInput } from "@/schemas/comment";
import { commentsService } from "@/services/comments.service";
import type { CommentThread, PostComment } from "@/types/comment";
import { buildCommentThreads, countThreadComments } from "@/utils/comment-threads";

const PAGE_SIZE = 100;
const SUBMIT_ERROR = "No se pudo publicar el comentario";

interface ApiErrorBody {
  message?: string;
  errors?: Record<string, string[]>;
}

export type SubmitCommentResult =
  | { ok: true }
  | { ok: false; message: string; fieldErrors?: Record<string, string[]> };

interface UseCommentsResult {
  threads: CommentThread[];
  total: number;
  isLoading: boolean;
  error: string | null;
  addComment: (input: CreateCommentInput) => Promise<SubmitCommentResult>;
}

export function useComments(idPost: string): UseCommentsResult {
  const [comments, setComments] = useState<PostComment[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    setIsLoading(true);
    setError(null);

    commentsService
      .list({ idPost, limit: PAGE_SIZE, sortBy: "createdAt", order: "asc" })
      .then((response) => {
        if (!cancelled) setComments(response.data);
      })
      .catch(() => {
        if (!cancelled) setError("No se pudieron cargar los comentarios");
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return (): void => {
      cancelled = true;
    };
  }, [idPost]);

  const addComment = useCallback(
    async (input: CreateCommentInput): Promise<SubmitCommentResult> => {
      try {
        const created = await commentsService.create(input);

        setComments((current) => [...current, created]);

        return { ok: true };
      } catch (err) {
        if (isAxiosError<ApiErrorBody>(err)) {
          const body = err.response?.data;

          return { ok: false, message: body?.message ?? SUBMIT_ERROR, fieldErrors: body?.errors };
        }

        return { ok: false, message: SUBMIT_ERROR };
      }
    },
    [],
  );

  const threads = useMemo(() => buildCommentThreads(comments), [comments]);
  const total = useMemo(() => countThreadComments(threads), [threads]);

  return { threads, total, isLoading, error, addComment };
}
