import { User } from "lucide-react";
import type { JSX } from "react";

interface CommentAvatarProps {
  avatarUrl: string | null;
  username: string;
}

export function CommentAvatar({ avatarUrl, username }: CommentAvatarProps): JSX.Element {
  if (avatarUrl) {
    return (
      <img
        alt={`${username} avatar`}
        className="h-9 w-9 shrink-0 rounded-[10px] object-cover"
        src={avatarUrl}
      />
    );
  }

  return (
    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-zinc-200">
      <User color="white" size={20} />
    </span>
  );
}
