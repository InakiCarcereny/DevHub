export type PostType = "article" | "question" | "snippet";

export interface PostAuthor {
  avatarUrl: string | null;
  username: string;
}

export interface PostTag {
  id: string;
  label: string;
}

export interface PostViewer {
  bookmarked: boolean;
  liked: boolean;
  reposted: boolean;
}

export interface Post {
  author: PostAuthor;
  codeFilename: string | null;
  codeLanguage: string | null;
  codeSnippet: string | null;
  commentsCount: number;
  content: string;
  createdAt: string;
  id: string;
  imageUrl: string | null;
  isOwnPost: boolean;
  isPinned?: boolean;
  likesCount: number;
  repostedBy?: string;
  sharesCount: number;
  tags: PostTag[];
  title: string;
  type: PostType;
  viewer?: PostViewer;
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
