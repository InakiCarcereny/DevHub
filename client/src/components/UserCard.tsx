import type { JSX } from "react";
import { Separator } from "@/components/Separator";
import { UserAvatar } from "@/components/UserAvatar";
import { CardWrapper } from "@/components/ui/CardWrapper";
import { useUserStore } from "@/stores/user-store";
import { formatDisplayName } from "@/utils/format-display-name";

// TODO(posts): Se deja afuera hasta que se integre la
// rama de posts, que es quien define ese modal.
export function UserCard(): JSX.Element | null {
  const user = useUserStore((s) => s.user);
  if (!user) return null;

  return (
    <CardWrapper as="article" className="flex h-44 w-56 flex-col justify-between">
      <div className="flex items-center gap-2">
        <UserAvatar
          avatarUrl={user.avatarUrl}
          className="h-10.5 w-10.5"
          iconSize={42}
          username={user.username}
        />

        <div className="flex min-w-0 flex-col">
          <span className="truncate font-bold text-[14px]">{formatDisplayName(user.username)}</span>

          <small className="truncate text-[#7e8288] text-[12px]">@{user.username}</small>
        </div>
      </div>

      <Separator />

      <div className="flex items-center gap-4">
        <small className="text-[#7e8288] text-[12px]">
          <span className="font-bold text-black">{user.postsCount}</span> posts
        </small>

        <small className="text-[#7e8288] text-[12px]">
          <span className="font-bold text-black">{user.followersCount}</span> seguidores
        </small>
      </div>
    </CardWrapper>
  );
}
