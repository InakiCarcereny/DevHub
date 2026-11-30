import axios from "axios";

import api from "@/api/client";
import type { ApiErrorResponse } from "@/types/api";
import type { CreateCommentInput } from "@/schemas/comment";
import type { CommentsPage, PostComment } from "@/types/comment";

export interface ListCommentsParams {
  page?: number;
  limit?: number;
  order?: "asc" | "desc";
  idPost?: string;
  idParent?: string;
  idUser?: string;
}

export interface ActionResult {
  error?: string;
  success?: boolean;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<ApiErrorResponse>(error) && error.response?.data?.error) {
    return error.response.data.error;
  }

  return fallback;
}

export async function listComments(params: ListCommentsParams = {}): Promise<CommentsPage> {
  const response = await api.get<CommentsPage>("/v1/comments", {
    params,
  });

  return response.data;
}

export async function getComment(id: string): Promise<PostComment | null> {
  try {
    const response = await api.get<PostComment>(`/v1/comments/${id}`);

    return response.data;
  } catch {
    return null;
  }
}

export async function createComment(input: CreateCommentInput): Promise<ActionResult> {
  try {
    await api.post("/v1/comments", input);
    return { success: true };
  } catch (error) {
    return {
      error: extractErrorMessage(error, "No se pudo publicar el comentario"),
    };
  }
}

export async function updateComment(id: string, input: { content: string }): Promise<ActionResult> {
  try {
    await api.patch(`/v1/comments/${id}`, input);
    return { success: true };
  } catch (error) {
    return {
      error: extractErrorMessage(error, "No se pudo actualizar el comentario"),
    };
  }
}

export async function deleteComment(id: string): Promise<ActionResult> {
  try {
    await api.delete(`/v1/comments/${id}`);
    return { success: true };
  } catch (error) {
    return {
      error: extractErrorMessage(error, "No se pudo eliminar el comentario"),
    };
  }
}
