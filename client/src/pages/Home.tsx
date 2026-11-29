import { useCallback, useEffect, useState } from "react";
import type { JSX } from "react";

import { getPosts } from "@/api/posts";
import { Composer } from "@/components/Composer";
import { PostList } from "@/components/PostList";
import { Button } from "@/components/ui/Button";
import type { Post } from "@/types/post";

export default function Home(): JSX.Element {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPosts = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      const response = await getPosts();
      setPosts(response.data);
    } catch {
      setError("No se pudieron cargar las publicaciones.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPosts();
  }, [loadPosts]);

  return (
    <section className="space-y-6">
      <Composer onPublished={loadPosts} />

      {loading && (
        <p className="text-center font-light text-[#7e8288] text-sm">Cargando publicaciones…</p>
      )}

      {error !== null && (
        <section className="space-y-4">
          <p className="text-red-500">{error}</p>
          <Button onClick={() => void loadPosts()} type="button" variant="secondary">
            Reintentar
          </Button>
        </section>
      )}

      {!loading && error === null && (
        <PostList emptyMessage="Todavía no hay publicaciones." posts={posts} />
      )}
    </section>
  );
}
