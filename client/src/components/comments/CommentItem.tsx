import type { JSX } from "react";
import { useState } from "react";
import { CommentAvatar } from "@/components/comments/CommentAvatar";
import { CommentForm } from "@/components/comments/CommentForm";
import type { SubmitCommentResult } from "@/hooks/useComments";
import type { CreateCommentInput } from "@/schemas/comment";
import type { CommentThread } from "@/types/comment";

interface CommentItemProps {
  comment: CommentThread;
  idPost: string;
  onSubmit: (input: CreateCommentInput) => Promise<SubmitCommentResult>;
  isReply?: boolean;
}

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function CommentItem({
  comment,
  idPost,
  onSubmit,
  isReply = false,
}: CommentItemProps): JSX.Element {
  const [replying, setReplying] = useState(false);

  return (
    <li
      className={
        isReply
          ? "flex flex-col gap-2 border-l border-[#dfe1e5] pl-4"
          : "flex flex-col gap-3 rounded-lg border border-[#dfe1e5] p-4"
      }
    >
      <div className="flex items-start gap-3">
        <CommentAvatar avatarUrl={comment.author.avatarUrl} username={comment.author.username} />

        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <div className="flex flex-wrap items-center gap-1">
            <span className="text-[13px] font-bold text-[#171b22]">@{comment.author.username}</span>

            <span className="text-[12px] font-light text-[#7e8288]">
              · {formatDate(comment.createdAt)}
            </span>
          </div>

          <p className="font-sans text-[13px] leading-relaxed whitespace-pre-wrap text-[#494d56]">
            {comment.content}
          </p>

          <button
            className="w-fit cursor-pointer text-[12px] font-medium text-[#7e8288] transition-colors hover:text-[#171b22]"
            onClick={() => setReplying((previous) => !previous)}
            type="button"
          >
            Responder
          </button>
        </div>
      </div>

      {replying && (
        <div className="pl-11">
          <CommentForm
            idParent={comment.id}
            idPost={idPost}
            onDone={() => setReplying(false)}
            onSubmit={onSubmit}
          />
        </div>
      )}

      {comment.replies.length > 0 && (
        <ul className="ml-11 flex flex-col gap-3">
          {comment.replies.map((reply) => (
            <CommentItem
              comment={reply}
              idPost={idPost}
              isReply
              key={reply.id}
              onSubmit={onSubmit}
            />
          ))}
        </ul>
      )}
    </li>
  );
}
