import type { JSX } from "react";
import { CommentForm } from "@/components/comments/CommentForm";
import { CommentList } from "@/components/comments/CommentList";
import { useComments } from "@/hooks/useComments";

interface CommentsSectionProps {
  idPost: string;
}

/** Contador + formulario + hilos de comentarios de un post. Se monta en el detalle del post. */
export function CommentsSection({ idPost }: CommentsSectionProps): JSX.Element {
  const { threads, total, isLoading, error, addComment } = useComments(idPost);

  let content: JSX.Element;

  if (isLoading) {
    content = <p className="py-4 text-center font-mono text-sm text-[#878992]">Cargando...</p>;
  } else if (error) {
    content = (
      <p className="py-4 text-center text-sm font-medium text-red-400" role="alert">
        {error}
      </p>
    );
  } else {
    content = <CommentList idPost={idPost} onSubmit={addComment} threads={threads} />;
  }

  return (
    <section className="flex flex-col gap-4 rounded-lg border border-[#dfe1e5] bg-white p-4">
      <h2 className="text-lg font-bold text-[#171b22]">
        {total} {total === 1 ? "comentario" : "comentarios"}
      </h2>

      <CommentForm idPost={idPost} onSubmit={addComment} />

      {content}
    </section>
  );
}
