import { CURRENT_USER_FOLLOWED_TAG_IDS, mockTags } from "@/data/tags";
import type { TagCardData } from "@/types/tag";

export function getTrendingTags(limit = 5): TagCardData[] {
  return [...mockTags]
    .sort((a, b) => {
      if (b.followersCount !== a.followersCount) {
        return b.followersCount - a.followersCount;
      }

      return b.postsCount - a.postsCount;
    })
    .slice(0, limit);
}

export function searchTags(query: string, limit = 4): TagCardData[] {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [];
  }

  return [...mockTags]
    .filter((tag) => tag.label.toLowerCase().includes(normalizedQuery))
    .sort((a, b) => {
      if (b.postsCount !== a.postsCount) {
        return b.postsCount - a.postsCount;
      }

      return b.followersCount - a.followersCount;
    })
    .slice(0, limit);
}

export function getTagCardByLabel(label: string): TagCardData | undefined {
  return mockTags.find((tag) => tag.label.toLowerCase() === label.toLowerCase());
}

export function getFollowedTags(): TagCardData[] {
  return CURRENT_USER_FOLLOWED_TAG_IDS.map((id) => mockTags.find((tag) => tag.id === id)).filter(
    (tag): tag is TagCardData => tag !== undefined,
  );
}
