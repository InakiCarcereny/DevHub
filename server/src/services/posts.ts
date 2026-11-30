import { mockPosts } from "@/data/posts";
import { CURRENT_USER_ID, mockFollows, mockUsers } from "@/data/users";
import type { PaginatedPosts, Post } from "@/types/post";

type UpdatableFields =
  | "title"
  | "content"
  | "type"
  | "codeSnippet"
  | "codeLanguage"
  | "codeFilename"
  | "imageUrl";

export interface CreatePostInput {
  title: string;
  content: string;
  type?: Post["type"];
  codeSnippet?: string | null;
  codeLanguage?: string | null;
  codeFilename?: string | null;
  imageUrl?: string | null;
  tags?: string[];
}

export type FeedTab = "for-you" | "following";

function getCurrentUser() {
  return mockUsers.find((user) => user.id === CURRENT_USER_ID);
}

function getFollowingPosts(): Post[] {
  const followedIds = new Set(
    mockFollows
      .filter((follow) => follow.followerId === CURRENT_USER_ID)
      .map((follow) => follow.userId),
  );

  const followedUsernames = new Set(
    mockUsers.filter((user) => followedIds.has(user.id)).map((user) => user.username),
  );

  return mockPosts.filter((post) => followedUsernames.has(post.author.username));
}

function filterPosts(posts: Post[], query?: string, type?: Post["type"]): Post[] {
  const normalizedQuery = query?.trim().toLowerCase();

  return posts.filter((post) => {
    const matchesType = type === undefined || post.type === type;

    if (!matchesType) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableContent = [
      post.title,
      post.content,
      post.author.username,
      ...post.tags.map((tag) => tag.label),
    ]
      .join(" ")
      .toLowerCase();

    return searchableContent.includes(normalizedQuery);
  });
}

export function getPosts(options: {
  page?: number;
  limit?: number;
  sortBy?: "createdAt" | "likesCount";
  order?: "asc" | "desc";
  tab?: FeedTab;
  query?: string;
  type?: Post["type"];
}): PaginatedPosts {
  const page = Math.max(1, options.page ?? 1);
  const limit = Math.max(1, options.limit ?? 10);
  const sortBy = options.sortBy ?? "createdAt";
  const order = options.order ?? "desc";

  const source = options.tab === "following" ? getFollowingPosts() : mockPosts;

  const filtered = filterPosts(source, options.query, options.type);

  const sorted = [...filtered].sort((a, b) => {
    const result =
      sortBy === "likesCount"
        ? a.likesCount - b.likesCount
        : Date.parse(a.createdAt) - Date.parse(b.createdAt);

    return order === "desc" ? -result : result;
  });

  const start = (page - 1) * limit;

  return {
    data: sorted.slice(start, start + limit),
    page,
    limit,
    total: filtered.length,
  };
}

export function getPostById(id: string): Post | undefined {
  return mockPosts.find((post) => post.id === id);
}

export function getPostsByTag(label: string): Post[] {
  return mockPosts.filter((post) =>
    post.tags.some((tag) => tag.label.toLowerCase() === label.toLowerCase()),
  );
}

export function getUserPosts(handle: string): Post[] {
  return [...mockPosts]
    .filter((post) => post.author.username.toLowerCase() === handle.toLowerCase())
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export function getUserReposts(handle: string): Post[] {
  return [...mockPosts]
    .filter((post) => post.repostedBy?.toLowerCase() === handle.toLowerCase())
    .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
}

export function createPost(input: CreatePostInput): Post {
  const now = new Date().toISOString();
  const currentUser = getCurrentUser();

  const post: Post = {
    author: {
      avatarUrl: currentUser?.avatarUrl ?? null,
      username: currentUser?.username ?? "user",
    },
    codeFilename: input.codeFilename ?? null,
    codeLanguage: input.codeLanguage ?? null,
    codeSnippet: input.codeSnippet ?? null,
    commentsCount: 0,
    content: input.content,
    createdAt: now,
    id: `post-${Date.now()}`,
    imageUrl: input.imageUrl ?? null,
    isOwnPost: true,
    likesCount: 0,
    sharesCount: 0,
    tags: (input.tags ?? []).map((label) => ({
      id: `tag-${label}`,
      label,
    })),
    title: input.title,
    type: input.type ?? "snippet",
    viewer: {
      bookmarked: false,
      liked: false,
      reposted: false,
    },
  };

  mockPosts.unshift(post);

  return post;
}

export function updatePost(
  id: string,
  changes: Partial<Pick<Post, UpdatableFields>>,
): Post | undefined {
  const post = getPostById(id);

  if (!post) {
    return undefined;
  }

  for (const [key, value] of Object.entries(changes)) {
    if (value !== undefined) {
      // @ts-expect-error Keys are restricted by UpdatableFields.
      post[key] = value;
    }
  }

  return post;
}

export function deletePost(id: string): boolean {
  const index = mockPosts.findIndex((post) => post.id === id);

  if (index === -1) {
    return false;
  }

  mockPosts.splice(index, 1);

  return true;
}

export function addLike(id: string): Post | undefined {
  const post = getPostById(id);

  if (!post || post.viewer?.liked) {
    return post;
  }

  post.likesCount += 1;
  post.viewer = {
    ...post.viewer,
    liked: true,
  } as Post["viewer"];

  return post;
}

export function removeLike(id: string): Post | undefined {
  const post = getPostById(id);

  if (!post || !post.viewer?.liked) {
    return post;
  }

  post.likesCount -= 1;
  post.viewer = {
    ...post.viewer,
    liked: false,
  } as Post["viewer"];

  return post;
}
