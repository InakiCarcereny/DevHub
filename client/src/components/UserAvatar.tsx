import { User } from "lucide-react";
import type { JSX } from "react";
import { cn } from "@/utils/cn";

interface UserAvatarProps {
  avatarUrl: string | null;
  className?: string;
  iconSize?: number;
  username: string;
}

export function UserAvatar({
  avatarUrl,
  className,
  iconSize = 24,
  username,
}: UserAvatarProps): JSX.Element {
  if (avatarUrl) {
    return (
      <img
        alt={`${username} avatar`}
        className={cn("shrink-0 rounded-[10px] object-cover", className)}
        src={avatarUrl}
      />
    );
  }

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-[10px] bg-zinc-200",
        className,
      )}
    >
      <User color="white" size={iconSize} />
    </span>
  );
}
