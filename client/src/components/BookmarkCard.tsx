import { Bookmark, Heart, MessageCircle, Repeat2, User } from "lucide-react";
import type { JSX } from "react";
import { Link } from "react-router-dom";
import type { BookmarkedPost, PostType } from "@/types/bookmark";

interface BookmarkCardProps {
  post: BookmarkedPost;
  onRemove: (idPost: string) => void;
}

const TYPE_LABELS: Record<PostType, string> = {
  snippet: "snippet",
  article: "artículo",
  question: "pregunta",
};

function postPath(idPost: string): string {
  return `/posts/${idPost}/comments`;
}

function formatDate(isoDate: string): string {
  return new Date(isoDate).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export function BookmarkCard({ post, onRemove }: BookmarkCardProps): JSX.Element {
  return (
    <article className="flex flex-col gap-3 rounded-lg border border-[#dfe1e5] bg-white p-4">
      <header className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {post.author.avatarUrl ? (
            <img
              alt={`${post.author.username} avatar`}
              className="h-9 w-9 shrink-0 rounded-[10px] object-cover"
              src={post.author.avatarUrl}
            />
          ) : (
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-zinc-200">
              <User color="white" size={20} />
            </span>
          )}

          <div className="flex min-w-0 flex-col">
            <span className="truncate text-[13px] font-bold text-[#171b22]">
              @{post.author.username}
            </span>

            <span className="truncate text-[12px] font-light text-[#7e8288]">
              {formatDate(post.createdAt)}
            </span>
          </div>
        </div>

        <span className="shrink-0 rounded-md bg-[#f1f2f4] px-2 py-0.5 text-[11px] font-medium text-[#676b72]">
          {TYPE_LABELS[post.type]}
        </span>
      </header>

      <Link className="text-[15px] font-bold text-[#171b22] hover:underline" to={postPath(post.id)}>
        {post.title}
      </Link>

      <p className="line-clamp-3 text-[13px] leading-relaxed text-[#494d56]">{post.content}</p>

      {post.codeSnippet && (
        <pre className="overflow-x-auto rounded-lg bg-[#171b22] p-3 text-[12px] text-[#e6e8ec]">
          <code>{post.codeSnippet}</code>
        </pre>
      )}

      {post.tags.length > 0 && (
        <ul className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <li key={tag.id}>
              <Link
                className="text-[12px] text-[#3b6fd4] hover:underline"
                to={`/tags/${tag.label}`}
              >
                #{tag.label}
              </Link>
            </li>
          ))}
        </ul>
      )}

      <footer className="flex items-center justify-between text-xs text-[#676b72]">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1">
            <MessageCircle size={14} />
            {post.commentsCount}
          </span>

          <span className="flex items-center gap-1">
            <Repeat2 size={14} />
            {post.sharesCount}
          </span>

          <span className="flex items-center gap-1">
            <Heart size={14} />
            {post.likesCount}
          </span>
        </div>

        <button
          aria-label="Quitar de guardados"
          className="cursor-pointer rounded-md bg-[#fdf1df] p-1.5 text-[#b9790a] hover:bg-[#fae4bd]"
          onClick={() => onRemove(post.id)}
          type="button"
        >
          <Bookmark fill="currentColor" size={16} />
        </button>
      </footer>
    </article>
  );
}
