import type { JSX } from "react";
import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Composer } from "@/components/Composer";
import { FeedTabs } from "@/components/FeedTabs";
import { PostList } from "@/components/PostList";
import { Button } from "@/components/ui/Button";
import { type FeedTab, getPosts } from "@/services/posts";
import type { Post } from "@/types/post";

export default function Home(): JSX.Element {
  const [searchParams] = useSearchParams();
  const activeTab: FeedTab = searchParams.get("tab") === "following" ? "following" : "for-you";

  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPosts = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(null);

    try {
      const response = await getPosts({ tab: activeTab });
      setPosts(response.data);
    } catch {
      setError("No se pudieron cargar las publicaciones.");
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    void loadPosts();
  }, [loadPosts]);

  return (
    <section className="space-y-6">
      <Composer onPublished={loadPosts} />

      <div className="flex justify-center">
        <FeedTabs activeTab={activeTab} />
      </div>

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
        <PostList emptyMessage="Todavía no hay posts por acá." posts={posts} />
      )}
    </section>
  );
}
