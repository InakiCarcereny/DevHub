export interface CommentAuthor {
  id: string;
  username: string;
  avatarUrl: string | null;
}

export interface PostComment {
  id: string;
  idPost: string;
  idParent: string | null;
  idUser: string | null;
  codeLine: string | null;
  content: string;
  createdAt: string;
  author: CommentAuthor;
}

export interface CommentThread extends PostComment {
  replies: CommentThread[];
}

export interface CommentsPage {
  data: PostComment[];
  meta: { page: number; limit: number; total: number; totalPages: number };
}
