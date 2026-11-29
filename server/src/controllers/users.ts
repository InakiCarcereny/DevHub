import type { Request, Response } from "express";
import { CURRENT_USER_ID, mockFollows, mockPostsCountByUser, mockUsers } from "@/data/users";
import { editProfileSchema } from "@/schemas/profile";
import type { MockUserRecord, UserListItemDto, UserProfileDto } from "@/types/user";

const SORTABLE_FIELDS = ["username", "createdAt"] as const;
type SortableField = (typeof SORTABLE_FIELDS)[number];

function isSortableField(value: string): value is SortableField {
  return (SORTABLE_FIELDS as readonly string[]).includes(value);
}

function countFollowers(userId: string): number {
  return mockFollows.filter((f) => f.userId === userId).length;
}

function countFollowing(userId: string): number {
  return mockFollows.filter((f) => f.followerId === userId).length;
}

function isFollowing(followerId: string, userId: string): boolean {
  return mockFollows.some((f) => f.followerId === followerId && f.userId === userId);
}

function toProfileDto(user: MockUserRecord): UserProfileDto {
  return {
    ...user,
    followersCount: countFollowers(user.id),
    followingCount: countFollowing(user.id),
    postsCount: mockPostsCountByUser[user.id] ?? 0,
  };
}

function findUser(idOrUsername: string): MockUserRecord | undefined {
  return mockUsers.find((u) => u.id === idOrUsername || u.username === idOrUsername);
}

export function listUsers(req: Request, res: Response): void {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const requestedSortBy = String(req.query.sortBy ?? "username");

  const sortBy: SortableField = isSortableField(requestedSortBy) ? requestedSortBy : "username";
  const order = (req.query.order as string) === "desc" ? "desc" : "asc";

  const sorted = [...mockUsers].sort((a, b) => {
    const aValue = a[sortBy];
    const bValue = b[sortBy];

    return order === "asc" ? aValue.localeCompare(bValue) : bValue.localeCompare(aValue);
  });

  const start = (page - 1) * limit;
  const paginated = sorted.slice(start, start + limit);

  res.json({
    data: paginated.map(toProfileDto),
    meta: {
      limit,
      page,
      total: mockUsers.length,
      totalPages: Math.ceil(mockUsers.length / limit),
    },
  });
}

export function getMe(_req: Request, res: Response): void {
  const me = findUser(CURRENT_USER_ID);
  if (!me) {
    res.status(404).json({ error: "Usuario no encontrado" });
    return;
  }

  res.json(toProfileDto(me));
}

export function updateMe(req: Request, res: Response): void {
  const parsed = editProfileSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Datos inválidos" });
    return;
  }

  const me = findUser(CURRENT_USER_ID);
  if (!me) {
    res.status(404).json({ error: "Usuario no encontrado" });
    return;
  }

  Object.assign(me, parsed.data);
  res.json(toProfileDto(me));
}

export function getSuggestedUsers(req: Request, res: Response): void {
  const limit = Number(req.query.limit) || 3;

  const followingIds = new Set(
    mockFollows.filter((f) => f.followerId === CURRENT_USER_ID).map((f) => f.userId),
  );

  const suggestions = mockUsers
    .filter((u) => u.id !== CURRENT_USER_ID && !followingIds.has(u.id))
    .slice(0, limit)
    .map(toProfileDto);

  res.json(suggestions);
}

export function searchUsers(req: Request, res: Response): void {
  const query = String(req.query.q ?? "")
    .trim()
    .toLowerCase();
  const limit = Number(req.query.limit) || 4;

  if (!query) {
    res.json([]);
    return;
  }

  const followingIds = new Set(
    mockFollows.filter((f) => f.followerId === CURRENT_USER_ID).map((f) => f.userId),
  );

  const results = mockUsers
    .filter(
      (u) =>
        u.id !== CURRENT_USER_ID &&
        (u.username.toLowerCase().includes(query) || u.bio?.toLowerCase().includes(query)),
    )
    .slice(0, limit)
    .map((u) => ({
      ...toProfileDto(u),
      isFollowing: followingIds.has(u.id),
    }));

  res.json(results);
}

export function getUserById(req: Request, res: Response): void {
  const user = findUser(req.params.id);
  if (!user) {
    res.status(404).json({ error: "Usuario no encontrado" });
    return;
  }

  res.json({
    ...toProfileDto(user),
    isFollowing: isFollowing(CURRENT_USER_ID, user.id),
  });
}

function buildListItem(user: MockUserRecord): UserListItemDto {
  return {
    avatarUrl: user.avatarUrl,
    bio: user.bio,
    followsViewer: isFollowing(user.id, CURRENT_USER_ID),
    id: user.id,
    isFollowing: isFollowing(CURRENT_USER_ID, user.id),
    username: user.username,
  };
}

export function getFollowers(req: Request, res: Response): void {
  const targetId = req.params.id === "me" ? CURRENT_USER_ID : req.params.id;

  const followerIds = mockFollows.filter((f) => f.userId === targetId).map((f) => f.followerId);
  const followers = followerIds
    .map((id) => findUser(id))
    .filter((u): u is MockUserRecord => Boolean(u))
    .map(buildListItem);

  res.json(followers);
}

export function getFollowing(req: Request, res: Response): void {
  const targetId = req.params.id === "me" ? CURRENT_USER_ID : req.params.id;

  const followingIds = mockFollows.filter((f) => f.followerId === targetId).map((f) => f.userId);
  const following = followingIds
    .map((id) => findUser(id))
    .filter((u): u is MockUserRecord => Boolean(u))
    .map(buildListItem);

  res.json(following);
}

export function follow(req: Request, res: Response): void {
  const targetId = req.params.id;

  if (targetId === CURRENT_USER_ID) {
    res.status(400).json({ error: "No podés seguirte a vos mismo" });
    return;
  }

  if (!findUser(targetId)) {
    res.status(404).json({ error: "Usuario no encontrado" });
    return;
  }

  if (!isFollowing(CURRENT_USER_ID, targetId)) {
    mockFollows.push({ followerId: CURRENT_USER_ID, userId: targetId });
  }

  res.status(201).json({ success: true });
}

export function unfollow(req: Request, res: Response): void {
  const targetId = req.params.id;
  const index = mockFollows.findIndex(
    (f) => f.followerId === CURRENT_USER_ID && f.userId === targetId,
  );

  if (index !== -1) mockFollows.splice(index, 1);

  res.status(200).json({ success: true });
}

export function removeFollower(req: Request, res: Response): void {
  const { followerId } = req.params;
  const index = mockFollows.findIndex(
    (f) => f.followerId === followerId && f.userId === CURRENT_USER_ID,
  );

  if (index !== -1) mockFollows.splice(index, 1);

  res.status(200).json({ success: true });
}
