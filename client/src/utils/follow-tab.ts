import type { FollowListTab } from "@/types/follow";

export const FOLLOW_LIST_TABS: FollowListTab[] = ["followers", "following"];

export function getFollowListTab(slug: string | undefined): FollowListTab | null {
  if (!slug) return null;
  return (FOLLOW_LIST_TABS as string[]).includes(slug) ? (slug as FollowListTab) : null;
}
