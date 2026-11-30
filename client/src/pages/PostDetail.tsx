import { ArrowLeft } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import type { JSX } from "react";
import { Link, useParams } from "react-router-dom";

import { getPostById } from "@/api/posts";
import { CommentsSection } from "@/components/CommentsSection";
import { PostCard } from "@/components/PostCard";
import { CardWrapper } from "@/components/ui/CardWrapper";
import type { Post } from "@/types/post";

export default function PostDetail(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPost = useCallback(async (): Promise<void> => {
    if (id === undefined) {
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
    return <p className="font-light text-[#7e8288] text-sm">Cargando publicación…</p>;
  }

  if (error !== null) {
    return (
      <section className="space-y-4">
        <p className="text-red-500">{error}</p>
        <button
          type="button"
          onClick={() => void loadPost()}
          className="rounded bg-slate-900 px-4 py-2 font-medium text-white"
        >
          Reintentar
        </button>
      </section>
    );
  }

  if (post === null) {
    return <p className="font-light text-[#7e8288] text-sm">Publicación no encontrada.</p>;
  }

  return (
    <div className="flex flex-col gap-6">
      <Link className="flex items-center gap-2 text-[#7e8288] text-sm hover:text-black" to="/home">
        <ArrowLeft size={16} />
        volver al feed
      </Link>

      <PostCard detail linked={false} post={post} />

      <CardWrapper as="section" className="flex flex-col gap-4">
        <h2 className="font-bold text-[#171b22] text-lg">
          {post.commentsCount} {post.commentsCount === 1 ? "comentario" : "comentarios"}
        </h2>

        <p className="font-light text-[#7e8288] text-sm">
          <CommentsSection idPost={post.id} />
        </p>
      </CardWrapper>
    </div>
  );
}
