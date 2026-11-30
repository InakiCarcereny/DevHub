import type { CommentThread, PostComment } from "@/types/comment";

export function buildCommentThreads(comments: PostComment[]): CommentThread[] {
  const byId = new Map<string, CommentThread>();

  for (const comment of comments) {
    byId.set(comment.id, { ...comment, replies: [] });
  }

  const threads: CommentThread[] = [];

  for (const comment of comments) {
    const node = byId.get(comment.id);
    if (!node) continue;

    const parent = comment.idParent ? byId.get(comment.idParent) : undefined;

    if (parent) {
      parent.replies.push(node);
    } else {
      threads.push(node);
    }
  }

  return threads;
}

export function countThreadComments(threads: CommentThread[]): number {
  return threads.reduce((total, thread) => total + 1 + countThreadComments(thread.replies), 0);
}
