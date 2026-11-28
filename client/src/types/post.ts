export type PostType = "snippet" | "article" | "question";

export interface PostAuthor {
  id: string;
  username: string;
  avatarUrl: string | null;
}

export interface PostTag {
  id: string;
  label: string;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  type: PostType;
  codeSnippet: string | null;
  codeLanguage: string | null;
  codeFilename: string | null;
  imageUrl: string | null;
  createdAt: string;
  updatedAt: string;
  author: PostAuthor;
  tags: PostTag[];
  likesCount: number;
  likedByCurrentUser: boolean;
}

export interface PaginatedPosts {
  data: Post[];
  page: number;
  limit: number;
  total: number;
}

export interface CreatePostInput {
  title: string;
  content: string;
  type?: PostType;
  codeSnippet?: string | null;
  codeLanguage?: string | null;
  codeFilename?: string | null;
  imageUrl?: string | null;
  tags?: PostTag[];
}
