import type { UserProfile } from "@/types/user";

export type ExploreUserSuggestion = Pick<
  UserProfile,
  "id" | "username" | "avatarUrl" | "bio" | "followersCount"
>;

export type ExploreUserCardData = ExploreUserSuggestion & {
  isFollowing: boolean;
};
