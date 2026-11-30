import axios from "axios";
import api from "@/api/client";
import type { ApiErrorResponse } from "@/types/api";
import type { BookmarkedPost, BookmarkFilter, BookmarksPage } from "@/types/bookmark";

export interface ListBookmarksParams {
  type?: BookmarkFilter;
  page?: number;
  limit?: number;
  sortBy?: "bookmarkedAt" | "createdAt";
  order?: "asc" | "desc";
}

interface ActionResult {
  error?: string;
  success?: boolean;
}

function extractErrorMessage(error: unknown, fallback: string): string {
  if (axios.isAxiosError<ApiErrorResponse>(error) && error.response?.data?.error) {
    return error.response.data.error;
  }
  return fallback;
}

export async function listBookmarks(params: ListBookmarksParams = {}): Promise<BookmarksPage> {
  const { data } = await api.get<BookmarksPage>("/v1/bookmarks", { params });
  return data;
}

export async function getBookmark(idPost: string): Promise<BookmarkedPost | null> {
  try {
    const { data } = await api.get<BookmarkedPost>(`/v1/bookmarks/${idPost}`);
    return data;
  } catch {
    return null;
  }
}

export async function addBookmark(idPost: string): Promise<ActionResult> {
  try {
    await api.post("/v1/bookmarks", { idPost });
    return { success: true };
  } catch (error) {
    return { error: extractErrorMessage(error, "No se pudo guardar el post") };
  }
}

export async function removeBookmark(idPost: string): Promise<ActionResult> {
  try {
    await api.delete(`/v1/bookmarks/${idPost}`);
    return { success: true };
  } catch (error) {
    return {
      error: extractErrorMessage(error, "No se pudo quitar el guardado"),
    };
  }
}
