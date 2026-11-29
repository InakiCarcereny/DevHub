import api from "@/api/client";
import type { CreateCommentInput } from "@/schemas/comment";
import type { CommentsPage, PostComment } from "@/types/comment";

export interface ListCommentsParams {
  page?: number;
  limit?: number;
  sortBy?: "createdAt";
  order?: "asc" | "desc";
  idPost?: string;
  /** "null" devuelve solo los comentarios de primer nivel. */
  idParent?: string;
  idUser?: string;
}

const BASE_PATH = "/v1/comments";

export const commentsService = {
  list(params: ListCommentsParams = {}): Promise<CommentsPage> {
    return api.get<CommentsPage>(BASE_PATH, { params }).then((res) => res.data);
  },

  getById(id: string): Promise<PostComment> {
    return api.get<PostComment>(`${BASE_PATH}/${id}`).then((res) => res.data);
  },

  create(input: CreateCommentInput): Promise<PostComment> {
    return api.post<PostComment>(BASE_PATH, input).then((res) => res.data);
  },

  update(id: string, input: { content: string }): Promise<PostComment> {
    return api.patch<PostComment>(`${BASE_PATH}/${id}`, input).then((res) => res.data);
  },

  remove(id: string): Promise<void> {
    return api.delete(`${BASE_PATH}/${id}`).then(() => undefined);
  },
};
