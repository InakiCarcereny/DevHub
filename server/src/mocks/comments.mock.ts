import { mockUsers } from "../data/users";
import type { Comment, CommentAuthor } from "../types/comment";

/** Arma el autor de un comentario a partir de los usuarios mock (data/users.ts). */
export function authorOf(userId: string): CommentAuthor {
  const user = mockUsers.find((item) => item.id === userId);

  if (!user) {
    throw new Error(`Usuario mock inexistente: ${userId}`);
  }

  return { id: user.id, username: user.username, avatarUrl: user.avatarUrl };
}

function comment(
  n: number,
  idPost: string,
  idParent: number | null,
  userId: string,
  content: string,
  createdAt: string,
): Comment {
  return {
    id: `comment-${n}`,
    idPost,
    idParent: idParent === null ? null : `comment-${idParent}`,
    idUser: userId,
    codeLine: null,
    content,
    createdAt,
    author: authorOf(userId),
  };
}

/**
 * Los ids de post son los de data/posts.ts y la cantidad de comentarios por post coincide con su
 * commentsCount (post-1: 3, post-2: 1, post-3: 5, post-4: 2, post-5: 0, post-6: 4).
 */
export const comments: Comment[] = [
  comment(
    1,
    "post-1",
    null,
    "u2",
    "Muy buena la separación en clases de error tipadas, la voy a copiar en mi API.",
    "2026-11-20T12:10:00Z",
  ),
  comment(
    2,
    "post-1",
    1,
    "u1",
    "Dale, cualquier cosa te paso el middleware completo.",
    "2026-11-20T12:40:00Z",
  ),
  comment(
    3,
    "post-1",
    null,
    "u4",
    "¿Lo probaron con handlers async? En Express 4 hay que envolverlos.",
    "2026-11-20T15:05:00Z",
  ),
  comment(
    4,
    "post-2",
    null,
    "u3",
    "Simple y claro. Para strings con emojis conviene usar Array.from.",
    "2026-11-21T16:00:00Z",
  ),
  comment(
    5,
    "post-3",
    null,
    "u5",
    "Yo iría por React, el ecosistema es enorme y hay laburo.",
    "2026-11-22T10:00:00Z",
  ),
  comment(
    6,
    "post-3",
    5,
    "u3",
    "Gracias, justo lo estaba mirando. ¿Y Vite o Next para arrancar?",
    "2026-11-22T10:20:00Z",
  ),
  comment(
    7,
    "post-3",
    6,
    "u5",
    "Para un proyecto personal, Vite. Next si necesitás SEO.",
    "2026-11-22T10:45:00Z",
  ),
  comment(
    8,
    "post-3",
    null,
    "u6",
    "Si querés algo más liviano, mirá Svelte.",
    "2026-11-22T11:30:00Z",
  ),
  comment(
    9,
    "post-3",
    null,
    "u7",
    "Depende de qué quieras aprender. React te abre más puertas.",
    "2026-11-22T13:15:00Z",
  ),
  comment(
    10,
    "post-4",
    null,
    "u2",
    "Clarísimo el ejemplo de las dependencias del useEffect.",
    "2026-11-22T12:30:00Z",
  ),
  comment(11, "post-4", 10, "u1", "Gracias. Después subo uno con cleanup.", "2026-11-22T12:50:00Z"),
  comment(
    12,
    "post-6",
    null,
    "u3",
    "Buena pregunta. Yo uso Zod para validar y me resultó muy cómodo.",
    "2026-11-23T15:00:00Z",
  ),
  comment(
    13,
    "post-6",
    12,
    "u6",
    "Coincido, y se integra bien con react-hook-form.",
    "2026-11-23T15:25:00Z",
  ),
  comment(
    14,
    "post-6",
    null,
    "u8",
    "Para algo chico alcanza con validar a mano, no hace falta una librería.",
    "2026-11-23T16:10:00Z",
  ),
  comment(
    15,
    "post-6",
    14,
    "u4",
    "Hasta que el proyecto crece y se vuelve inmanejable.",
    "2026-11-23T16:40:00Z",
  ),
];
