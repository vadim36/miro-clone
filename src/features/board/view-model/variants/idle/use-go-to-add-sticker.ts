import type { ViewModelParams } from "../../view-model-params";
import { goToAddSticker } from "../add-sticker";

export function useGoToAddSticker({ setViewState }: ViewModelParams) {
  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "s") {
      setViewState(goToAddSticker());
    }
  }

  function handleActionButtonClick() {
    setViewState(goToAddSticker());
  }

  return {
    handleKeyDown,
    handleActionButtonClick,
  };
}
