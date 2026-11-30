import { ArrowLeft } from "lucide-react";
import type { JSX } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { CommentsSection } from "@/components/CommentsSection";

export default function PostComments(): JSX.Element {
  const { id } = useParams<{ id: string }>();

  if (!id) {
    return <Navigate replace to="/" />;
  }

  return (
    <div className="flex flex-col gap-6">
      <Link className="flex items-center gap-2 text-sm text-[#7e8288] hover:text-black" to="/">
        <ArrowLeft size={16} />
        volver al feed
      </Link>

      <CommentsSection idPost={id} />
    </div>
  );
}
