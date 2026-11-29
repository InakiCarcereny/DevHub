import type { JSX } from "react";
import { Button } from "@/components/ui/Button";
import { useModalStore } from "@/stores/modal-store";

export function EditProfileButton(): JSX.Element {
  const openModal = useModalStore((s) => s.openModal);

  return (
    <Button
      className="w-32 font-bold text-black"
      onClick={() => openModal("edit-profile")}
      type="button"
      variant="tertiary"
    >
      Editar perfil
    </Button>
  );
}
