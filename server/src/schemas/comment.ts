import { z } from "zod";

const content = z
  .string({ required_error: "El comentario no puede estar vacío" })
  .trim()
  .min(1, "El comentario no puede estar vacío")
  .max(2000, "Máximo 2000 caracteres");

export const createCommentSchema = z.object({
  content,
  idPost: z.string({ required_error: "Post requerido" }).min(1, "Post requerido"),
  idParent: z.string().min(1, "ID de comentario inválido").nullish(),
});

export const updateCommentSchema = z.object({ content });

export type CreateCommentInput = z.infer<typeof createCommentSchema>;
export type UpdateCommentInput = z.infer<typeof updateCommentSchema>;
