import { z } from "zod";

export const createBookmarkSchema = z.object({
  idPost: z.string({ required_error: "Post requerido" }).min(1, "Post requerido"),
});

export type CreateBookmarkInput = z.infer<typeof createBookmarkSchema>;
