import { z } from "zod";

export const createPostSchema = z
  .object({
    codeFilename: z
      .string({ message: "Nombre de archivo requerido" })
      .trim()
      .max(100, "Máximo 100 caracteres")
      .optional(),
    codeLanguage: z
      .string({ message: "Lenguaje requerido" })
      .trim()
      .max(40, "Máximo 40 caracteres")
      .optional(),
    codeSnippet: z
      .string({ message: "Código requerido" })
      .trim()
      .max(10000, "Máximo 10000 caracteres")
      .optional(),
    content: z
      .string({ message: "El post no puede estar vacío" })
      .trim()
      .min(1, "El post no puede estar vacío")
      .max(5000, "Máximo 5000 caracteres"),
    imageUrl: z
      .string({ message: "Imagen requerida" })
      .trim()
      .url("URL de imagen inválida")
      .optional(),
    tags: z
      .array(z.string({ message: "Tag inválido" }).trim().min(1).max(30, "Máximo 30 caracteres"))
      .max(5, "Máximo 5 tags")
      .optional(),
    title: z
      .string({ message: "Título requerido" })
      .trim()
      .min(1, "El título no puede estar vacío")
      .max(200, "Máximo 200 caracteres"),
    type: z.enum(["snippet", "article", "question"], {
      message: "Tipo de post inválido",
    }),
  })
  .superRefine((data, ctx) => {
    if (data.type !== "snippet") return;

    if (!data.codeSnippet) {
      ctx.addIssue({
        code: "custom",
        message: "Un snippet necesita código",
        path: ["codeSnippet"],
      });
    }

    if (!data.codeLanguage) {
      ctx.addIssue({
        code: "custom",
        message: "Un snippet necesita lenguaje",
        path: ["codeLanguage"],
      });
    }
  });

export const postInteractionSchema = z.object({
  idPost: z.string({ message: "Post requerido" }).uuid("ID de post inválido"),
});

export type CreatePostInput = z.infer<typeof createPostSchema>;
export type PostInteractionInput = z.infer<typeof postInteractionSchema>;
