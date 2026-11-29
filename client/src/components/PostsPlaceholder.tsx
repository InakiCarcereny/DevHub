import type { JSX } from "react";
import { CardWrapper } from "@/components/ui/CardWrapper";

interface PostsPlaceholderProps {
  message: string;
}

// TODO(posts): reemplazar por <PostList /> cuando se integre la rama de
// posts (feed, detalle de post, tags, likes). Por ahora solo deja el layout
// de la pestaña listo para enchufar el feed real.
export function PostsPlaceholder({ message }: PostsPlaceholderProps): JSX.Element {
  return (
    <CardWrapper as="div" className="py-10 text-center font-light text-[#7e8288] text-sm">
      {message}
    </CardWrapper>
  );
}
