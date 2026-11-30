import { z } from "zod";

export const createCommentSchema = z.object({
  content: z
    .string({ required_error: "El comentario no puede estar vacío" })
    .trim()
    .min(1, "El comentario no puede estar vacío")
    .max(2000, "Máximo 2000 caracteres"),
  idParent: z.string().min(1, "ID de comentario inválido").optional(),
  idPost: z.string({ required_error: "Post requerido" }).min(1, "Post requerido"),
});

export type CreateCommentInput = z.infer<typeof createCommentSchema>;
