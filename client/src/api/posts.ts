import api from "@/api/client";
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

export async function createPost(input: CreatePostInput): Promise<Post> {
  const response = await api.post<Post>("/v1/posts", input);

  return response.data;
}

export async function updatePost(id: string, changes: Partial<CreatePostInput>): Promise<Post> {
  const response = await api.put<Post>(`/v1/posts/${id}`, changes);

  return response.data;
}

export async function deletePost(id: string): Promise<void> {
  await api.delete(`/v1/posts/${id}`);
}

export async function likePost(id: string): Promise<Post> {
  const response = await api.post<Post>(`/v1/posts/${id}/like`);

  return response.data;
}

export async function unlikePost(id: string): Promise<Post> {
  const response = await api.delete<Post>(`/v1/posts/${id}/like`);

  return response.data;
}
