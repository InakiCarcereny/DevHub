import api from "@/api/client";
import type {
  BookmarkedPost,
  BookmarkFilter,
  BookmarkRecord,
  BookmarksPage,
} from "@/types/bookmark";

export interface ListBookmarksParams {
  type?: BookmarkFilter;
  page?: number;
  limit?: number;
  sortBy?: "bookmarkedAt" | "createdAt";
  order?: "asc" | "desc";
}

const BASE_PATH = "/v1/bookmarks";

export const bookmarksService = {
  list(params: ListBookmarksParams = {}): Promise<BookmarksPage> {
    return api.get<BookmarksPage>(BASE_PATH, { params }).then((res) => res.data);
  },

  getById(idPost: string): Promise<BookmarkedPost> {
    return api.get<BookmarkedPost>(`${BASE_PATH}/${idPost}`).then((res) => res.data);
  },

  add(idPost: string): Promise<BookmarkRecord> {
    return api.post<BookmarkRecord>(BASE_PATH, { idPost }).then((res) => res.data);
  },

  remove(idPost: string): Promise<void> {
    return api.delete(`${BASE_PATH}/${idPost}`).then(() => undefined);
  },
};
