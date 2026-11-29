import type { JSX } from "react";
import { FollowToggleButton } from "@/components/FollowToggleButton";
import { followUser, unfollowUser } from "@/services/users";

interface FollowButtonProps {
  className?: string;
  initialIsFollowing?: boolean;
  userId: string;
}

export function FollowButton({
  className,
  initialIsFollowing,
  userId,
}: FollowButtonProps): JSX.Element {
  return (
    <FollowToggleButton
      className={className}
      follow={followUser}
      id={userId}
      initialIsFollowing={initialIsFollowing}
      unfollow={unfollowUser}
    />
  );
}
