import api from "@/api/client";
import type { TagCardData } from "@/types/tag";

export async function getTrendingTags(limit = 5): Promise<TagCardData[]> {
  const response = await api.get<{ data: TagCardData[] }>("/v1/tags", {
    params: { limit },
  });

  return response.data.data;
}

export async function searchTags(query: string, limit = 4): Promise<TagCardData[]> {
  const response = await api.get<{ data: TagCardData[] }>("/v1/tags", {
    params: {
      q: query,
      limit,
    },
  });

  return response.data.data;
}

export async function getFollowedTags(): Promise<TagCardData[]> {
  const response = await api.get<{ data: TagCardData[] }>("/v1/tags/followed");

  return response.data.data;
}

export async function getTagByLabel(label: string): Promise<TagCardData | null> {
  try {
    const response = await api.get<TagCardData>(`/v1/tags/${label}`);

    return response.data;
  } catch {
    return null;
  }
}
