import type { IdleViewState } from ".";
import type { ViewModelParams } from "../../view-model-params";
import { goToEditSticker } from "../edit-sticker";

export function useGoToEditSticker({ setViewState }: ViewModelParams) {
  function handleNodeClick(
    e: React.MouseEvent<HTMLButtonElement>,
    viewState: IdleViewState,
    nodeId: string,
  ) {
    if (
      viewState.selectedIds.size === 1 &&
      viewState.selectedIds.has(nodeId) &&
      !e.ctrlKey &&
      !e.shiftKey
    ) {
      setViewState(goToEditSticker(nodeId));
      return { preventNext: true };
    }

    return {
      preventNext: false,
    };
  }

  return {
    handleNodeClick,
  };
}
