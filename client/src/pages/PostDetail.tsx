import { useCallback, useEffect, useState } from "react";
import type { JSX } from "react";
import { Link, useParams } from "react-router-dom";

import { getPostById } from "@/api/posts";
import { PostCard } from "@/components/PostCard";
import type { Post } from "@/types/post";

export default function PostDetail(): JSX.Element {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPost = useCallback(async () => {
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
    return <p className="text-slate-500">Cargando publicación…</p>;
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
    return <p className="text-slate-500">Publicación no encontrada.</p>;
  }

  return (
    <section className="space-y-6">
      <Link to="/" className="text-sm font-medium text-slate-500">
        ← Volver al feed
      </Link>
      <PostCard post={post} />
    </section>
  );
}
