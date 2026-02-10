import { createGStore } from "create-gstore";
import { useState } from "react";

export const useTemplatesModal = createGStore(() => {
  const [isOpen, setIsOpen] = useState(false);

  return {
    isOpen,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
  };
});
