export interface CommentAuthor {
  id: string;
  username: string;
  avatarUrl: string | null;
}

export interface Comment {
  id: string;
  idPost: string;
  idParent: string | null;
  idUser: string | null;
  codeLine: string | null;
  content: string;
  createdAt: string;
  author: CommentAuthor;
}
