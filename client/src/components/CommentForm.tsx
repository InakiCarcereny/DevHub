import { zodResolver } from "@hookform/resolvers/zod";
import type { JSX } from "react";
import { useState } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";
import { CommentAvatar } from "@/components/CommentAvatar";
import type { SubmitCommentResult } from "@/hooks/useComments";
import { type CreateCommentInput, createCommentSchema } from "@/schemas/comment";

interface CommentFormProps {
  idPost: string;
  idParent?: string;
  onSubmit: (input: CreateCommentInput) => Promise<SubmitCommentResult>;
  onDone?: () => void;
}

export function CommentForm({ idPost, idParent, onSubmit, onDone }: CommentFormProps): JSX.Element {
  const [serverError, setServerError] = useState<string>();

  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
    setError,
  } = useForm<CreateCommentInput>({
    defaultValues: { content: "", idParent, idPost },
    resolver: zodResolver(createCommentSchema),
  });

  const submit: SubmitHandler<CreateCommentInput> = async (data) => {
    setServerError(undefined);

    const result = await onSubmit(data);

    if ("message" in result) {
      const fieldErrors = Object.entries<string[]>(result.fieldErrors ?? {});

      if (fieldErrors.length === 0) {
        setServerError(result.message);
        return;
      }

      for (const [field, messages] of fieldErrors) {
        if (messages.length > 0) {
          setError(field as keyof CreateCommentInput, { message: messages[0] });
        }
      }

      return;
    }

    reset({ content: "", idParent, idPost });
    onDone?.();
  };

  return (
    <form className="flex flex-col gap-2" onSubmit={handleSubmit(submit)}>
      <div className="flex items-start gap-3">
        <CommentAvatar avatarUrl={null} username="user" />

        <textarea
          {...register("content")}
          className="min-h-10 flex-1 resize-none rounded-lg border border-[#d6d7db] bg-white p-3 text-sm font-light text-[#494d56] placeholder:text-[#95989f] focus:outline-none"
          placeholder={idParent ? "Escribí una respuesta..." : "Escribí un comentario"}
          rows={1}
        />

        <button
          className="cursor-pointer rounded-lg bg-[#171b22] px-4 py-2 text-[13px] font-semibold text-white hover:bg-[#303540] disabled:cursor-not-allowed"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? "Enviando..." : "Enviar"}
        </button>
      </div>

      {errors.content && (
        <span className="pl-12 text-sm font-medium text-red-400">{errors.content.message}</span>
      )}

      {serverError && <span className="pl-12 text-sm font-medium text-red-400">{serverError}</span>}

      {idParent && onDone && (
        <div className="pl-12">
          <button
            className="cursor-pointer text-[13px] font-semibold text-[#676b72] hover:text-black"
            onClick={onDone}
            type="button"
          >
            Cancelar respuesta
          </button>
        </div>
      )}
    </form>
  );
}
