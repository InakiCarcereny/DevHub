import { mockPosts } from "../data/posts";
import type { BookmarkedPost } from "../types/bookmark";

// Fecha en que el usuario mock guardó cada post.
const BOOKMARKED_AT: Record<string, string> = {
  "post-2": "2026-11-27T10:00:00.000Z",
  "post-3": "2026-11-26T18:30:00.000Z",
  "post-5": "2026-11-25T09:20:00.000Z",
  "post-6": "2026-11-24T20:10:00.000Z",
};

/**
 * Posts que guardó el usuario mock: son los posts de data/posts.ts que no son propios
 * (el botón de guardar no se muestra en los posts propios).
 */
export const bookmarks: BookmarkedPost[] = mockPosts
  .filter((post) => !post.isOwnPost)
  .map((post) => ({
    ...post,
    viewer: {
      liked: post.viewer?.liked ?? false,
      reposted: post.viewer?.reposted ?? false,
      bookmarked: true,
    },
    bookmarkedAt: BOOKMARKED_AT[post.id] ?? post.createdAt,
  }));
