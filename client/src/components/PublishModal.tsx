import type { JSX } from "react";
import { Composer } from "@/components/Composer";
import { Modal } from "@/components/ui/Modal";
import { useModalStore } from "@/stores/modal-store";

export function PublishModal(): JSX.Element {
  const closeModal = useModalStore((s) => s.closeModal);

  return (
    <Modal title="Publicar">
      <Composer onPublished={closeModal} showCancel={false} />
    </Modal>
  );
}
