import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/kit/dialog";
import { useTemplatesModal } from "./use-templates-modal";
import { TemplatesGallery } from "./templates-gallery";

export function TemplatesModal() {
  const { close, isOpen } = useTemplatesModal();

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Выберите шаблон</DialogTitle>
          <DialogDescription>
            Выберите шаблон для создания новой доски
          </DialogDescription>
        </DialogHeader>

        <TemplatesGallery className="grid grid-cols-2" />
      </DialogContent>
    </Dialog>
  );
}
