import type { JSX } from "react";
import { FollowToggleButton } from "@/components/FollowToggleButton";

async function followTag(): Promise<{ success: boolean }> {
  return { success: true };
}

async function unfollowTag(): Promise<{ success: boolean }> {
  return { success: true };
}

interface TagFollowButtonProps {
  className?: string;
  initialIsFollowing?: boolean;
  tagId: string;
}

export function TagFollowButton({
  className,
  initialIsFollowing,
  tagId,
}: TagFollowButtonProps): JSX.Element {
  return (
    <FollowToggleButton
      className={className}
      follow={followTag}
      id={tagId}
      initialIsFollowing={initialIsFollowing}
      unfollow={unfollowTag}
    />
  );
}
