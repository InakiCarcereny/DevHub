import { mockPosts } from "@/data/posts";
import type { TagCardData } from "@/types/tag";

const TAG_META: Record<string, { description: string | null; followers: number }> = {
  express: {
    description: "Publicaciones sobre Express y APIs en Node.",
    followers: 12,
  },
  typescript: {
    description: "Tips y dudas de TypeScript.",
    followers: 9,
  },
  javascript: {
    description: "Todo lo relacionado con JavaScript.",
    followers: 15,
  },
  frontend: {
    description: "Discusiones sobre desarrollo frontend.",
    followers: 6,
  },
  react: {
    description: "Componentes, hooks y ecosistema React.",
    followers: 20,
  },
  hooks: {
    description: "Custom hooks y patrones de React.",
    followers: 4,
  },
  nodejs: {
    description: "Backend con Node.js.",
    followers: 11,
  },
  postgresql: {
    description: "Base de datos PostgreSQL.",
    followers: 7,
  },
  monorepo: {
    description: "Estructuras de monorepo y tooling.",
    followers: 3,
  },
};

const seen = new Map<string, TagCardData>();

for (const post of mockPosts) {
  for (const tag of post.tags) {
    const current = seen.get(tag.id);

    seen.set(
      tag.id,
      current
        ? { ...current, postsCount: current.postsCount + 1 }
        : {
            description: TAG_META[tag.label]?.description ?? null,
            followersCount: TAG_META[tag.label]?.followers ?? 0,
            id: tag.id,
            label: tag.label,
            postsCount: 1,
          },
    );
  }
}

// Tags que sigue el usuario logueado del prototipo (inaki.carcereny).
export const CURRENT_USER_FOLLOWED_TAG_IDS: string[] = ["tag-5", "tag-1", "tag-2"];

export const mockTags: TagCardData[] = [...seen.values()];
