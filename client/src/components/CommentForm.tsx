import { zodResolver } from "@hookform/resolvers/zod";
import type { JSX } from "react";
import { useState } from "react";
import { type SubmitHandler, useForm } from "react-hook-form";

import { PostCardAvatar } from "@/components/PostCardAvatar";
import { Textarea } from "@/components/ui/Textarea";
import { type CreateCommentInput, createCommentSchema } from "@/schemas/comment";
import type { ActionResult } from "@/services/api-result";
import { useUserStore } from "@/stores/user-store";

interface CommentFormProps {
  idPost: string;
  idParent?: string;
  onSubmit: (input: CreateCommentInput) => Promise<ActionResult>;
  onDone?: () => void;
}

export function CommentForm({ idPost, idParent, onSubmit, onDone }: CommentFormProps): JSX.Element {
  const [serverError, setServerError] = useState<string>();
  const user = useUserStore((state) => state.user);

  const {
    control,
    formState: { errors, isSubmitting },
    handleSubmit,
    reset,
  } = useForm<CreateCommentInput>({
    defaultValues: {
      content: "",
      idParent,
      idPost,
    },
    resolver: zodResolver(createCommentSchema),
  });

  const submit: SubmitHandler<CreateCommentInput> = async (data): Promise<void> => {
    setServerError(undefined);

    const result = await onSubmit(data);

    if (result.error) {
      setServerError(result.error);
      return;
    }

    reset({
      content: "",
      idParent,
      idPost,
    });

    onDone?.();
  };

  return (
    <form className="flex flex-col gap-2" onSubmit={handleSubmit(submit)}>
      <div className="flex items-start gap-3">
        <PostCardAvatar avatarUrl={user?.avatarUrl ?? null} username={user?.username ?? "user"} />

        <Textarea
          className="min-h-10 flex-1 text-[#494d56] text-sm"
          control={control}
          error={errors.content}
          name="content"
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

      {serverError && <span className="pl-12 font-medium text-red-400 text-sm">{serverError}</span>}

      {idParent && onDone && (
        <div className="pl-12">
          <button
            className="cursor-pointer text-[#676b72] text-[13px] font-semibold hover:text-black"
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
