import { useCallback, useEffect, useState } from "react";
import type { JSX } from "react";
import { Composer } from "@/components/Composer";
import { getPosts } from "@/api/posts";
import { PostList } from "@/components/PostList";
import type { Post } from "@/types/post";

export default function Home(): JSX.Element {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPosts = useCallback(async () => {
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

  if (loading) {
    return <p className="text-slate-500">Cargando publicaciones…</p>;
  }

  if (error !== null) {
    return (
      <section className="space-y-4">
        <p className="text-red-500">{error}</p>
        <button
          type="button"
          onClick={() => void loadPosts()}
          className="rounded bg-slate-900 px-4 py-2 font-medium text-white"
        >
          Reintentar
        </button>
      </section>
    );
  }

  if (posts.length === 0) {
    return <p className="text-slate-500">Todavía no hay publicaciones.</p>;
  }

  return (
    <section className="space-y-6">
      <Composer onPublished={loadPosts} />

      <PostList emptyMessage="Todavía no hay publicaciones." posts={posts} />
    </section>
  );
}
