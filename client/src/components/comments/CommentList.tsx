import type { JSX } from "react";
import { CommentItem } from "@/components/comments/CommentItem";
import type { SubmitCommentResult } from "@/hooks/useComments";
import type { CreateCommentInput } from "@/schemas/comment";
import type { CommentThread } from "@/types/comment";

interface CommentListProps {
  idPost: string;
  threads: CommentThread[];
  onSubmit: (input: CreateCommentInput) => Promise<SubmitCommentResult>;
}

export function CommentList({ idPost, threads, onSubmit }: CommentListProps): JSX.Element {
  if (threads.length === 0) {
    return (
      <p className="py-4 text-center font-mono text-sm text-[#878992]">
        Todavía no hay comentarios. ¡Sé el primero!
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {threads.map((thread) => (
        <CommentItem comment={thread} idPost={idPost} key={thread.id} onSubmit={onSubmit} />
      ))}
    </ul>
  );
}
