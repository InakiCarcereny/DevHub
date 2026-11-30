export interface MockUserRecord {
  avatarUrl: string | null;
  bio: string | null;
  coverUrl: string | null;
  createdAt: string;
  email: string;
  id: string;
  location: string | null;
  username: string;
  website: string | null;
}

export interface UserProfileDto extends MockUserRecord {
  followersCount: number;
  followingCount: number;
  isFollowing?: boolean;
  postsCount: number;
}

export type UserListItemDto = Pick<MockUserRecord, "id" | "username" | "avatarUrl" | "bio"> & {
  followsViewer: boolean;
  isFollowing: boolean;
};
