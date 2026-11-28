export interface UserProfile {
  avatarUrl: string | null;
  bio: string | null;
  coverUrl: string | null;
  createdAt: string;
  followersCount: number;
  followingCount: number;
  id: string;
  isFollowing?: boolean;
  location: string | null;
  postsCount: number;
  username: string;
  website: string | null;
}

export type UserCardData = Pick<
  UserProfile,
  "id" | "username" | "avatarUrl" | "postsCount" | "followersCount"
>;

export type UserListItem = Pick<UserProfile, "id" | "username" | "avatarUrl" | "bio"> & {
  followsViewer: boolean;
  isFollowing: boolean;
};
