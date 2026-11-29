import { useCallback, useEffect, useState } from "react";
import type { JSX } from "react";
import { useParams } from "react-router-dom";

import { getPostsByTag } from "@/api/posts";
import { getTagByLabel } from "@/api/tags";
import { PostList } from "@/components/PostList";
import { TagHeader } from "@/components/TagHeader";
import type { Post } from "@/types/post";
import type { TagCardData } from "@/types/tag";

export default function TagPage(): JSX.Element {
  const { tag: label } = useParams<{ tag: string }>();
  const [tag, setTag] = useState<TagCardData | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  const loadTag = useCallback(async (): Promise<void> => {
    if (label === undefined) {
      return;
    }

    setLoading(true);

    try {
      const [tagCard, tagPosts] = await Promise.all([getTagByLabel(label), getPostsByTag(label)]);

      setTag(tagCard);
      setPosts(tagPosts);
    } catch {
      setTag(null);
      setPosts([]);
    } finally {
      setLoading(false);
    }
  }, [label]);

  useEffect(() => {
    void loadTag();
  }, [loadTag]);

  if (loading) {
    return <p className="font-light text-[#7e8288] text-sm">Cargando tag…</p>;
  }

  if (!tag) {
    return <p className="font-light text-[#7e8288] text-sm">No existe el tag #{label}.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <TagHeader isFollowing={false} isLoggedIn tag={tag} />

      <PostList emptyMessage="Todavía no hay posts con este tag." posts={posts} />
    </div>
  );
}
