import { ArrowLeft } from "lucide-react";
import type { JSX } from "react";
import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CommentsSection } from "@/components/CommentsSection";
import { PostCard } from "@/components/PostCard";
import { getPostById } from "@/services/posts";
import type { Post } from "@/types/post";

export default function PostDetail(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPost = useCallback(async (): Promise<void> => {
    if (!id) {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      setPost(await getPostById(id));
    } catch {
      setError("No se pudo cargar la publicación.");
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void loadPost();
  }, [loadPost]);

  if (loading) {
    return <p className="font-light text-[#7e8287] text-sm">Cargando publicación...</p>;
  }

  if (error) {
    return (
      <section className="space-y-4">
        <p className="text-red-500">{error}</p>

        <button
          className="rounded bg-slate-900 px-4 py-2 font-medium text-white"
          onClick={() => void loadPost()}
          type="button"
        >
          Reintentar
        </button>
      </section>
    );
  }

  if (!post) {
    return <p className="font-light text-[#7e8287] text-sm">Publicación no encontrada.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <Link className="flex items-center gap-2 text-[#7e8287] text-sm hover:text-black" to="/home">
        <ArrowLeft size={16} />
        volver al feed
      </Link>

      <PostCard detail linked={false} post={post} />

      <CommentsSection idPost={post.id} />
    </div>
  );
}
