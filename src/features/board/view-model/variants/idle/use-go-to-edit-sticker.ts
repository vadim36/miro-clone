import type { IdleViewState } from ".";
import type { ViewModelParams } from "../../view-model-params";
import { goToEditSticker } from "../edit-sticker";

export function useGoToEditSticker({ setViewState }: ViewModelParams) {
  function handleKeyDown(
    e: React.KeyboardEvent<HTMLDivElement>,
    viewState: IdleViewState,
  ) {
    if (
      !e.altKey &&
      !e.shiftKey &&
      !e.metaKey &&
      !e.ctrlKey &&
      viewState.selectedIds.size === 1
    ) {
      const [id] = viewState.selectedIds.values();
      setViewState(goToEditSticker(id));
      return { preventNext: true };
    }

    return { preventNext: false };
  }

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
    handleKeyDown,
    handleNodeClick,
  };
}
