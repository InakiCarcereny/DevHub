import api from "@/api/client";
import { type ActionResult, extractErrorMessage } from "@/services/api-result";
import type { CreatePostInput, PaginatedPosts, Post, PostType } from "@/types/post";

export type FeedTab = "for-you" | "following";

export interface GetPostsOptions {
  page?: number;
  limit?: number;
  sortBy?: "createdAt" | "likesCount";
  order?: "asc" | "desc";
  tab?: FeedTab;
  query?: string;
  type?: PostType;
}

export async function getPosts(options: GetPostsOptions = {}): Promise<PaginatedPosts> {
  const response = await api.get<PaginatedPosts>("/v1/posts", {
    params: {
      page: options.page,
      limit: options.limit,
      sortBy: options.sortBy,
      order: options.order,
      tab: options.tab,
      q: options.query,
      type: options.type,
    },
  });

  return response.data;
}

export async function getPostById(id: string): Promise<Post> {
  const response = await api.get<Post>(`/v1/posts/${id}`);

  return response.data;
}

export async function getPostsByTag(tag: string): Promise<Post[]> {
  const response = await api.get<{ data: Post[] }>(`/v1/tags/${tag}/posts`);

  return response.data.data;
}

export async function getUserPosts(handle: string): Promise<Post[]> {
  const response = await api.get<{ data: Post[] }>(`/v1/posts/author/${handle}`);

  return response.data.data;
}

export async function getUserReposts(handle: string): Promise<Post[]> {
  const response = await api.get<{ data: Post[] }>(`/v1/posts/author/${handle}/reposts`);

  return response.data.data;
}

export async function createPost(input: CreatePostInput): Promise<ActionResult> {
  try {
    await api.post<Post>("/v1/posts", input);
    return { success: true };
  } catch (error) {
    return { error: extractErrorMessage(error, "No se pudo publicar el post") };
  }
}

export async function updatePost(
  id: string,
  changes: Partial<CreatePostInput>,
): Promise<ActionResult> {
  try {
    await api.put<Post>(`/v1/posts/${id}`, changes);
    return { success: true };
  } catch (error) {
    return {
      error: extractErrorMessage(error, "No se pudo actualizar el post"),
    };
  }
}

export async function deletePost(id: string): Promise<ActionResult> {
  try {
    await api.delete(`/v1/posts/${id}`);
    return { success: true };
  } catch (error) {
    return { error: extractErrorMessage(error, "No se pudo eliminar el post") };
  }
}

export async function likePost(id: string): Promise<ActionResult> {
  try {
    await api.post<Post>(`/v1/posts/${id}/like`);
    return { success: true };
  } catch (error) {
    return { error: extractErrorMessage(error, "No se pudo dar like al post") };
  }
}

export async function unlikePost(id: string): Promise<ActionResult> {
  try {
    await api.delete<Post>(`/v1/posts/${id}/like`);
    return { success: true };
  } catch (error) {
    return { error: extractErrorMessage(error, "No se pudo quitar el like") };
  }
}
